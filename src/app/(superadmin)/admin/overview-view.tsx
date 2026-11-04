import { Building2, ClipboardList, Clock } from "lucide-react";
import { PageHeader, StatCard, EmptyState, StatusBadge } from "@/components/primitives";
import { formatDate, ORDER_STATUS } from "@/lib/format";
import { NotificationsFeed } from "./notifications-feed";

export type OverviewOrder = {
  id: string;
  status: string;
  created_at: string;
  company: { name: string } | null;
  items: { quantity: number; product_name: string; variant_label: string | null }[];
};

export type OverviewNotif = {
  id: string;
  title: string;
  body: string | null;
  type: string;
  created_at: string;
};

/** The admin overview, as data in; the page and the manual's capture mode both use it. */
export function AdminOverviewView({
  companyCount,
  orders,
  notifs,
  live = true,
}: {
  companyCount: number;
  orders: OverviewOrder[];
  notifs: OverviewNotif[];
  live?: boolean;
}) {
  const pending = orders.filter((o) => o.status === "pending_approval").length;

  return (
    <div>
      <PageHeader title="Overzicht" description="Activiteit van al je klantbedrijven." />

      <div className="mb-8 grid gap-4 sm:grid-cols-3" data-help-id="admin-overzicht-kaarten">
        <StatCard label="Bedrijven" value={companyCount} icon={Building2} accent hint="Actieve klanten" />
        <StatCard label="Recente bestellingen" value={orders.length} icon={ClipboardList} />
        <StatCard label="Wacht op goedkeuring" value={pending} icon={Clock} />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <NotificationsFeed initial={notifs} subscribe={live} />

        <div data-help-id="admin-overzicht-recent">
          <h2 className="mb-3 text-lg font-semibold">Recente bestellingen</h2>
          {orders.length === 0 ? (
            <EmptyState icon={ClipboardList} title="Nog geen bestellingen" />
          ) : (
            <ul className="space-y-2">
              {orders.map((o) => {
                const status = ORDER_STATUS[o.status] ?? { label: o.status, tone: "neutral" as const };
                const totalQty = o.items.reduce((s, i) => s + i.quantity, 0);
                return (
                  <li key={o.id} className="rounded-xl border bg-card p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium">{o.company?.name ?? "Onbekend bedrijf"}</p>
                      <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {totalQty} artikel{totalQty === 1 ? "" : "en"} ·{" "}
                      {o.items
                        .map((i) => `${i.product_name}${i.variant_label ? ` (${i.variant_label})` : ""} ×${i.quantity}`)
                        .join(", ")}
                    </p>
                    <time className="mt-1 block text-xs text-muted-foreground">{formatDate(o.created_at)}</time>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
