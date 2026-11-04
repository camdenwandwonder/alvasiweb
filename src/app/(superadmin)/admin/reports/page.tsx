import { createAdminClient } from "@/lib/supabase/server";
import { ReportsView } from "./reports-view";

export const dynamic = "force-dynamic";

type Order = {
  status: string;
  total: number;
  company: { name: string } | null;
};

const COUNTS = ["approved", "in_production", "shipped", "delivered", "fulfilled"];

export default async function ReportsPage() {
  const admin = createAdminClient();
  const { data } = await admin
    .from("orders")
    .select("status, total, company:companies(name)");

  const orders = (data ?? []) as unknown as Order[];
  const billable = orders.filter((o) => COUNTS.includes(o.status));
  const revenue = billable.reduce((s, o) => s + Number(o.total ?? 0), 0);
  const pending = orders.filter((o) => o.status === "pending_approval").length;

  const byCompany = new Map<string, { count: number; total: number }>();
  for (const o of billable) {
    const name = o.company?.name ?? "Onbekend";
    const cur = byCompany.get(name) ?? { count: 0, total: 0 };
    cur.count += 1;
    cur.total += Number(o.total ?? 0);
    byCompany.set(name, cur);
  }
  const rows = [...byCompany.entries()].sort((a, b) => b[1].total - a[1].total);

  return <ReportsView revenue={revenue} billableCount={billable.length} pending={pending} rows={rows} />;
}
