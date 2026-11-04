import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/server";
import { getIntegration } from "@/lib/jamespro/sync";
import {
  AdminOrderDetailView,
  type DetailEvent,
  type DetailOrder,
  type DetailProof,
  type DetailSync,
} from "./order-detail-view";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const admin = createAdminClient();

  const { data: order } = await admin
    .from("orders")
    .select(
      "id, order_number, status, created_at, total, company_id, ship_to_name, ship_to_address, ship_to_postal, ship_to_city, company:companies(name), items:order_items(product_name, variant_label, quantity, unit_price, line_total)",
    )
    .eq("id", id)
    .maybeSingle();
  if (!order) notFound();

  const [{ data: proofs }, { data: events }, { data: sync }, integration] =
    await Promise.all([
      admin
        .from("proofs")
        .select("id, version, file_url, status, created_at")
        .eq("order_id", id)
        .order("version", { ascending: false }),
      admin
        .from("order_events")
        .select("id, status, note, created_at")
        .eq("order_id", id)
        .order("created_at", { ascending: false }),
      admin
        .from("jamespro_sync")
        .select("status, jamespro_project_id, jamespro_task_id, last_error")
        .eq("order_id", id)
        .maybeSingle(),
      getIntegration(),
    ]);

  const detail: DetailOrder = {
    id: order.id,
    order_number: order.order_number,
    status: order.status,
    created_at: order.created_at,
    total: Number(order.total ?? 0),
    company_id: order.company_id,
    companyName: (order.company as unknown as { name: string } | null)?.name ?? null,
    ship_to_name: order.ship_to_name,
    ship_to_address: order.ship_to_address,
    ship_to_postal: order.ship_to_postal,
    ship_to_city: order.ship_to_city,
    items: (order.items ?? []) as unknown as DetailOrder["items"],
  };

  return (
    <AdminOrderDetailView
      order={detail}
      proofs={(proofs ?? []) as DetailProof[]}
      events={(events ?? []) as DetailEvent[]}
      sync={(sync ?? null) as DetailSync}
      integrationEnabled={!!integration?.enabled}
    />
  );
}
