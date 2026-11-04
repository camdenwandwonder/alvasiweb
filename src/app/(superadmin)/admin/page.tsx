import { createClient } from "@/lib/supabase/server";
import { AdminOverviewView, type OverviewNotif, type OverviewOrder } from "./overview-view";

export const dynamic = "force-dynamic";

export default async function AdminOverview() {
  const supabase = await createClient();

  const [{ count: companyCount }, { data: orders }, { data: notifs }] =
    await Promise.all([
      supabase.from("companies").select("*", { count: "exact", head: true }),
      supabase
        .from("orders")
        .select(
          "id, status, created_at, company:companies(name), items:order_items(quantity, product_name, variant_label)",
        )
        .order("created_at", { ascending: false })
        .limit(10),
      supabase
        .from("notifications")
        .select("id, title, body, type, created_at")
        .eq("scope", "superadmin")
        .order("created_at", { ascending: false })
        .limit(20),
    ]);

  return (
    <AdminOverviewView
      companyCount={companyCount ?? 0}
      orders={(orders ?? []) as unknown as OverviewOrder[]}
      notifs={(notifs ?? []) as OverviewNotif[]}
    />
  );
}
