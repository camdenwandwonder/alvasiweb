import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser, can } from "@/lib/auth/user";
import { PageHeader } from "@/components/primitives";
import { displayFor, readOrderingSettings } from "@/lib/ordering";
import { ApprovalsList, type ApprovalOrder, type ApprovalRequest } from "./approvals-list";

export const dynamic = "force-dynamic";

type OrderRow = {
  id: string;
  order_number: string | null;
  total: number;
  credit_total: number | null;
  created_at: string;
  ordered_by: string | null;
  ordered_by_name: string | null;
  is_request: boolean;
  request_reason: string | null;
  items: { quantity: number; product_name: string; variant_label: string | null }[];
};

export default async function ApprovalsPage() {
  const user = await getCurrentUser();
  if (!user?.companyId || !can(user, "orders.approve")) redirect("/dashboard");
  const supabase = await createClient();

  const [{ data }, { data: requests }, { data: company }] = await Promise.all([
    supabase
      .from("orders")
      .select(
        "id, order_number, total, credit_total, created_at, ordered_by, ordered_by_name, is_request, request_reason, items:order_items(quantity, product_name, variant_label)",
      )
      .eq("company_id", user.companyId)
      .eq("status", "pending_approval")
      .order("created_at", { ascending: true }),
    supabase
      .from("budget_requests")
      .select("id, user_id, unit, amount, reason, created_at")
      .eq("company_id", user.companyId)
      .eq("status", "pending")
      .order("created_at", { ascending: true }),
    supabase.from("companies").select("settings").eq("id", user.companyId).maybeSingle(),
  ]);

  const orders = (data ?? []) as unknown as OrderRow[];
  const pendingRequests = requests ?? [];
  const display = displayFor(
    readOrderingSettings(company?.settings as Record<string, unknown> | null),
    "manager",
  );

  const names = new Map<string, string>();
  const ids = [
    ...new Set([
      ...orders.flatMap((o) => (o.ordered_by ? [o.ordered_by] : [])),
      ...pendingRequests.map((r) => r.user_id as string),
    ]),
  ];
  if (ids.length) {
    const { data: profiles } = await supabase
      .from("profiles")
      .select("id, full_name, email")
      .in("id", ids);
    for (const p of profiles ?? [])
      names.set(p.id, p.full_name ?? p.email ?? "Teamlid");
  }

  const orderRows: ApprovalOrder[] = orders.map((o) => ({
    id: o.id,
    order_number: o.order_number,
    name: (o.ordered_by ? names.get(o.ordered_by) : null) ?? o.ordered_by_name ?? "Teamlid",
    total: Number(o.total),
    credit_total: Number(o.credit_total ?? 0),
    created_at: o.created_at,
    is_request: o.is_request,
    request_reason: o.request_reason,
    items: o.items,
  }));
  const requestRows: ApprovalRequest[] = pendingRequests.map((r) => ({
    id: r.id as string,
    name: names.get(r.user_id as string) ?? "Teamlid",
    amount: Number(r.amount),
    unit: r.unit === "credits" ? "credits" : "euro",
    reason: (r.reason as string | null) ?? null,
    created_at: r.created_at as string,
    own: r.user_id === user.id,
  }));

  return (
    <div className="space-y-8">
      <PageHeader
        title="Goedkeuringen"
        description="Bestellingen en budgetaanvragen die op jouw besluit wachten."
      />
      <ApprovalsList orders={orderRows} requests={requestRows} display={display} />
    </div>
  );
}
