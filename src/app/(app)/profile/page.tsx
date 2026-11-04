import Link from "next/link";
import { redirect } from "next/navigation";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { getCurrentUser, can, isMember } from "@/lib/auth/user";
import { getAllowanceFor } from "@/lib/allowance";
import { approverNames } from "@/lib/cart/evaluate";
import { displayFor } from "@/lib/ordering";
import { PERMISSION_GROUPS, summarizePermissions } from "@/lib/permissions";
import { LogoutButton } from "@/components/logout-button";
import {
  BudgetBlock,
  Block,
  PasswordButton,
  PersonalRow,
  RequestBudgetButton,
  SignOutEverywhereButton,
  SizesBlock,
  type ProfileSizeSet,
} from "./profile-blocks";

export const dynamic = "force-dynamic";

const SECTIONS = [
  { id: "maten", label: "Mijn maten" },
  { id: "budget", label: "Budget en rechten" },
  { id: "gegevens", label: "Persoonlijke gegevens" },
  { id: "beveiliging", label: "Beveiliging" },
];

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const supabase = await createClient();
  const admin = createAdminClient();

  const [{ data: profile }, { data: sizeSets }, { data: charts }, allowanceData, approvers] =
    await Promise.all([
      supabase.from("profiles").select("full_name, phone, sizes").eq("id", user.id).maybeSingle(),
      supabase
        .from("option_sets")
        .select("id, name, values:option_values(value, label, sort_order)")
        .eq("kind", "size")
        .order("name"),
      supabase.from("size_charts").select("option_set_id, columns, rows, note").not("option_set_id", "is", null),
      user.companyId ? getAllowanceFor(user.companyId, user.id) : Promise.resolve(null),
      user.companyId ? approverNames(user.companyId, user.id) : Promise.resolve([] as string[]),
    ]);

  const chartBySet = new Map(
    (charts ?? []).map((c) => [
      c.option_set_id as string,
      {
        columns: (c.columns as string[] | null) ?? [],
        rows: Array.isArray(c.rows) ? (c.rows as { size: string; values: string[] }[]) : [],
        note: (c.note as string | null) ?? null,
      },
    ]),
  );
  const sets: ProfileSizeSet[] = (
    (sizeSets ?? []) as { id: string; name: string; values: { value: string; label: string | null; sort_order: number }[] }[]
  ).map((s) => ({
    id: s.id,
    name: s.name,
    values: [...(s.values ?? [])]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((v) => ({ value: v.value, label: v.label ?? v.value })),
    chart: chartBySet.get(s.id) ?? null,
  }));

  const settings = allowanceData?.settings ?? null;
  const allowance = allowanceData?.allowance ?? null;
  const display = settings ? displayFor(settings, isMember(user) ? "member" : "manager") : "euro";
  const capIds = Object.keys(allowance?.caps ?? {});
  const { data: capProducts } = capIds.length
    ? await admin.from("products").select("id, name").in("id", capIds)
    : { data: [] as { id: string; name: string }[] };
  const productName = new Map((capProducts ?? []).map((p) => [p.id as string, p.name as string]));

  const name: string = (profile?.full_name as string | null) || user.fullName || user.email || "Jij";
  const initials = name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]!.toUpperCase())
    .join("");
  const granted = PERMISSION_GROUPS.flatMap((g) => g.items).filter((i) =>
    user.isSuperadmin ? true : user.permissions.includes(i.key),
  );
  const budget = allowance?.budget ?? null;

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center gap-4 rounded-xl border bg-card p-5">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-lg font-semibold text-[var(--brand-foreground)]">
          {initials}
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold tracking-tight">{name}</h1>
          <p className="truncate text-sm text-muted-foreground">
            {[user.roleName, user.company?.name, user.email].filter(Boolean).join(" · ")}
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[180px_minmax(0,1fr)]">
        <nav aria-label="Onderdelen van je profiel" className="hidden lg:block">
          <ul className="sticky top-20 space-y-1 text-sm">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block rounded-md px-3 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6">
          <Block id="maten" helpId="profiel-maten" title="Mijn maten" description="Je maat staat in de winkel vooraf klaar. Een klik slaat direct op.">
            <SizesBlock sets={sets} initial={(profile?.sizes as Record<string, string> | null) ?? {}} />
          </Block>

          {allowance && settings ? (
            <BudgetBlock
              settings={settings}
              allowance={allowance}
              display={display}
              approvers={approvers}
              roleName={user.roleName}
              summary={summarizePermissions(user.permissions)}
              granted={granted.map((g) => ({ key: g.key, label: g.label }))}
              productNames={Object.fromEntries(productName)}
              canRequest={!!budget && can(user, "orders.create")}
              canOrderForOthers={can(user, "orders.order_for_others")}
            />
          ) : null}

          <Block id="gegevens" helpId="profiel-gegevens" title="Persoonlijke gegevens">
            <dl className="divide-y">
              <PersonalRow label="Naam" field="full_name" value={profile?.full_name ?? null} placeholder="Voor- en achternaam" />
              <PersonalRow label="Telefoon" field="phone" value={profile?.phone ?? null} placeholder="06 12345678" inputMode="tel" />
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start">
                <dt className="w-40 shrink-0 text-sm text-muted-foreground">E-mail</dt>
                <dd className="flex-1 text-sm">
                  {user.email}
                  <span className="block text-xs text-muted-foreground">
                    Je e-mailadres is ook je inlognaam; wijzigen gaat via je beheerder.
                  </span>
                </dd>
              </div>
            </dl>
          </Block>

          <Block id="beveiliging" helpId="profiel-beveiliging" title="Beveiliging" description="Wijzig je wachtwoord of log uit op al je apparaten.">
            <div className="flex flex-wrap gap-2">
              <PasswordButton />
              <SignOutEverywhereButton />
              <LogoutButton />
            </div>
          </Block>
        </div>
      </div>
    </div>
  );
}
