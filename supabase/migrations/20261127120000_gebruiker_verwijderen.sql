-- Gebruikers met bestellingen kunnen verwijderd worden.
-- De bestelling blijft bestaan; ordered_by wordt leeg en de naam en functie
-- staan al vast in ordered_by_name en role_name (set_order_snapshot).

alter table public.orders alter column ordered_by drop not null;

alter table public.orders drop constraint if exists orders_ordered_by_fkey;
alter table public.orders
  add constraint orders_ordered_by_fkey
  foreign key (ordered_by) references auth.users (id) on delete set null;

-- Melding: val terug op de vastgelegde naam als de besteller niet meer bestaat.
create or replace function public.handle_order_notifications()
 returns trigger
 language plpgsql
 security definer
 set search_path to 'public', 'pg_temp'
as $function$
declare
  v_company_name text;
  v_orderer      text;
begin
  select name into v_company_name from public.companies where id = NEW.company_id;
  select coalesce(full_name, email) into v_orderer
    from public.profiles where id = NEW.ordered_by;
  v_orderer := coalesce(nullif(trim(v_orderer), ''), nullif(trim(NEW.ordered_by_name), ''), 'Een teamlid');

  if (TG_OP = 'INSERT' and NEW.status = 'pending_approval')
     or (TG_OP = 'UPDATE' and NEW.status = 'pending_approval'
         and OLD.status is distinct from 'pending_approval') then
    insert into public.notifications (scope, company_id, type, title, body, order_id)
    values ('company_managers', NEW.company_id, 'order.approval_requested',
            'Bestelling wacht op goedkeuring',
            v_orderer || ' heeft een bestelling geplaatst die goedkeuring nodig heeft.',
            NEW.id);
  end if;

  if (TG_OP = 'INSERT' and NEW.status = 'in_production')
     or (TG_OP = 'UPDATE' and NEW.status = 'in_production'
         and OLD.status = 'pending_approval') then
    insert into public.notifications (scope, company_id, type, title, body, order_id)
    values ('superadmin', NEW.company_id, 'order.placed',
            'Nieuwe bestelling bij ' || coalesce(v_company_name, 'een bedrijf'),
            v_orderer || ' heeft een bestelling geplaatst.', NEW.id);
  end if;

  return NEW;
end;
$function$;

-- Per medewerker: verwijderde mensen niet op één hoop, maar per vastgelegde naam.
create or replace function public.order_by_person(f jsonb)
 returns table(user_id uuid, name text, role_name text, company_id uuid, orders bigint, items bigint, value numeric, credits numeric, last_at timestamp with time zone, lines jsonb)
 language sql
 stable
 set search_path to 'public', 'pg_temp'
as $function$
  with sel as (
         select s.*,
                case when s.ordered_by is null then coalesce(s.ordered_by_name, '') end as gone_name
         from public.order_search(f) s
       ),
       per_line as (
         select s.ordered_by, s.gone_name, i.product_name, i.variant_label, sum(i.quantity) as qty
         from sel s join public.order_items i on i.order_id = s.id
         where public.order_is_active(s.status)
         group by 1, 2, 3, 4
       )
  select s.ordered_by,
         max(s.ordered_by_name),
         (array_agg(s.role_name order by s.created_at desc))[1],
         max(s.company_id::text)::uuid,
         count(*) filter (where public.order_is_active(s.status)),
         coalesce((select sum(l.qty) from per_line l
                   where l.ordered_by is not distinct from s.ordered_by
                     and l.gone_name is not distinct from s.gone_name), 0)::bigint,
         coalesce(sum(s.total) filter (where public.order_is_active(s.status)), 0),
         coalesce(sum(s.credit_total) filter (where public.order_is_active(s.status)), 0),
         max(s.created_at),
         coalesce((
           select jsonb_agg(jsonb_build_object('product', l.product_name, 'variant', l.variant_label, 'qty', l.qty)
                            order by l.qty desc, l.product_name)
           from per_line l
           where l.ordered_by is not distinct from s.ordered_by
             and l.gone_name is not distinct from s.gone_name), '[]'::jsonb)
  from sel s
  group by s.ordered_by, s.gone_name;
$function$;

-- Per product: kopers die verwijderd zijn ook per vastgelegde naam.
create or replace function public.order_by_product(f jsonb)
 returns table(product_id uuid, product_name text, variant_label text, quantity bigint, value numeric, credits numeric, buyers jsonb)
 language sql
 stable
 set search_path to 'public', 'pg_temp'
as $function$
  with lines as (
         select i.product_id, i.product_name, i.variant_label, i.quantity,
                coalesce(i.line_total, 0) as value,
                coalesce(i.credit_cost, 0) * i.quantity as credits,
                s.ordered_by, s.ordered_by_name,
                case when s.ordered_by is null then coalesce(s.ordered_by_name, '') end as gone_name
         from public.order_search(f) s
         join public.order_items i on i.order_id = s.id
         where public.order_is_active(s.status)
       ),
       per_buyer as (
         select product_id, product_name, variant_label, ordered_by, gone_name,
                max(ordered_by_name) as name, sum(quantity) as qty
         from lines group by 1, 2, 3, 4, 5
       )
  select l.product_id, l.product_name, l.variant_label,
         sum(l.quantity)::bigint, sum(l.value), sum(l.credits),
         (select jsonb_agg(jsonb_build_object('user_id', b.ordered_by, 'name', b.name, 'qty', b.qty)
                           order by b.qty desc, b.name)
          from per_buyer b
          where b.product_id is not distinct from l.product_id
            and b.product_name = l.product_name
            and b.variant_label is not distinct from l.variant_label)
  from lines l
  group by l.product_id, l.product_name, l.variant_label;
$function$;
