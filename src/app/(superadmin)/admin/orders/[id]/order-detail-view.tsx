import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/primitives";
import { SubmitButton } from "@/components/submit-button";
import { ImageUploader } from "@/components/image-uploader";
import { formatDate, formatPrice, ORDER_STATUS } from "@/lib/format";
import { retryOrderSync } from "@/lib/jamespro/actions";
import { advanceOrderStatus, addProof } from "../actions";

const PROOF_STATUS: Record<string, { label: string; tone: "neutral" | "green" | "amber" | "red" }> = {
  pending: { label: "In afwachting", tone: "amber" },
  approved: { label: "Goedgekeurd", tone: "green" },
  changes_requested: { label: "Wijziging gevraagd", tone: "red" },
};

function nextActions(status: string): { label: string; to: string }[] {
  switch (status) {
    case "pending_approval":
      return [
        { label: "Goedkeuren", to: "in_production" },
        { label: "Afwijzen", to: "rejected" },
      ];
    case "in_production":
      return [{ label: "Markeer als verzonden", to: "shipped" }];
    case "shipped":
      return [{ label: "Markeer als geleverd", to: "delivered" }];
    default:
      return [];
  }
}

export type DetailOrder = {
  id: string;
  order_number: string | null;
  status: string;
  created_at: string;
  total: number;
  company_id: string;
  companyName: string | null;
  ship_to_name: string | null;
  ship_to_address: string | null;
  ship_to_postal: string | null;
  ship_to_city: string | null;
  items: { product_name: string; variant_label: string | null; quantity: number; unit_price: number; line_total: number }[];
};
export type DetailProof = { id: string; version: number; file_url: string; status: string; created_at: string };
export type DetailEvent = { id: string; status: string | null; note: string | null; created_at: string };
export type DetailSync = {
  status: string;
  jamespro_project_id: number | null;
  jamespro_task_id: number | null;
  last_error: string | null;
} | null;

/** One production order with its actions; used by the page and by the manual's capture mode. */
export function AdminOrderDetailView({
  order,
  proofs,
  events,
  sync,
  integrationEnabled,
}: {
  order: DetailOrder;
  proofs: DetailProof[];
  events: DetailEvent[];
  sync: DetailSync;
  integrationEnabled: boolean;
}) {
  const id = order.id;
  const status = ORDER_STATUS[order.status] ?? { label: order.status, tone: "neutral" as const };
  const actions = nextActions(order.status);

  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/orders"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Productie
      </Link>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{order.order_number ?? "Bestelling"}</h1>
          <p className="text-sm text-muted-foreground">
            {order.companyName} · {formatDate(order.created_at)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2" data-help-id="productie-acties">
          <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
          {actions.map((a) => {
            const form = { action: advanceOrderStatus.bind(null, id, a.to), label: a.label, destructive: a.to === "rejected" };
            // Literal help-ids so the manual check can find them in the source.
            if (a.to === "rejected") return <StatusActionForm key={a.to} {...form} helpId="productie-afwijzen" />;
            if (a.to === "in_production") return <StatusActionForm key={a.to} {...form} helpId="productie-goedkeuren" />;
            return <StatusActionForm key={a.to} {...form} helpId="productie-status-volgende" />;
          })}
          <a
            href={`/print/pakbon?ids=${id}`}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "outline", size: "sm" })}
            data-help-id="productie-pakbon"
          >
            <Printer className="h-3.5 w-3.5" /> Pakbon
          </a>
        </div>
      </div>

      <Card className="mb-6" data-help-id="productie-artikelen">
        <CardHeader>
          <CardTitle className="text-base">Artikelen</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {order.items.map((i, idx) => (
              <li key={idx} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="text-sm font-medium">{i.product_name}</p>
                  {i.variant_label ? <p className="text-xs text-muted-foreground">{i.variant_label}</p> : null}
                </div>
                <div className="text-right text-sm">
                  <p>
                    {i.quantity} × {formatPrice(i.unit_price)}
                  </p>
                  <p className="font-medium">{formatPrice(i.line_total)}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t pt-3">
            <span className="font-medium">Totaal</span>
            <span className="text-lg font-semibold">{formatPrice(order.total)}</span>
          </div>
          {order.ship_to_name || order.ship_to_address ? (
            <div className="mt-4 border-t pt-3 text-sm text-muted-foreground">
              <p className="mb-1 font-medium text-foreground">Leveradres</p>
              {order.ship_to_name ? <p>{order.ship_to_name}</p> : null}
              {order.ship_to_address ? <p>{order.ship_to_address}</p> : null}
              <p>{[order.ship_to_postal, order.ship_to_city].filter(Boolean).join(" ")}</p>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {integrationEnabled ? (
        <Card className="mb-6" data-help-id="productie-jamespro">
          <CardHeader>
            <CardTitle className="text-base">JamesPRO</CardTitle>
          </CardHeader>
          <CardContent>
            {sync?.status === "success" ? (
              <p className="text-sm text-emerald-700">
                Project #{sync.jamespro_project_id} en taak #{sync.jamespro_task_id} aangemaakt in JamesPRO.
              </p>
            ) : sync?.status === "error" ? (
              <div className="space-y-3">
                <p className="text-sm text-destructive">Synchronisatie mislukt: {sync.last_error}</p>
                <form action={retryOrderSync.bind(null, id)} data-help-id="integraties-opnieuw">
                  <SubmitButton size="sm" variant="outline">
                    Opnieuw proberen
                  </SubmitButton>
                </form>
              </div>
            ) : sync ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">In wachtrij voor synchronisatie…</p>
                <form action={retryOrderSync.bind(null, id)} data-help-id="integraties-wachtrij">
                  <SubmitButton size="sm" variant="outline">
                    Nu synchroniseren
                  </SubmitButton>
                </form>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Wordt gesynchroniseerd zodra de bestelling is goedgekeurd.
              </p>
            )}
          </CardContent>
        </Card>
      ) : null}

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Proeven</CardTitle>
        </CardHeader>
        <CardContent>
          {proofs.length > 0 ? (
            <ul className="mb-4 space-y-2" data-help-id="productie-proef-status">
              {proofs.map((p) => {
                const ps = PROOF_STATUS[p.status] ?? { label: p.status, tone: "neutral" as const };
                return (
                  <li key={p.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.file_url} alt="" className="h-12 w-12 rounded object-cover" />
                      <div>
                        <p className="text-sm font-medium">Versie {p.version}</p>
                        <a
                          href={p.file_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-[var(--brand-2)] hover:underline"
                        >
                          Bekijken
                        </a>
                      </div>
                    </div>
                    <StatusBadge tone={ps.tone}>{ps.label}</StatusBadge>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mb-4 text-sm text-muted-foreground">Nog geen proeven geüpload.</p>
          )}
          <form action={addProof.bind(null, id, order.company_id)} className="space-y-3" data-help-id="productie-proef-toevoegen">
            <ImageUploader name="file_url" bucket="proofs" />
            <SubmitButton variant="outline" size="sm">
              Proef toevoegen
            </SubmitButton>
          </form>
        </CardContent>
      </Card>

      <Card data-help-id="productie-tijdlijn">
        <CardHeader>
          <CardTitle className="text-base">Tijdlijn</CardTitle>
        </CardHeader>
        <CardContent>
          {events.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nog geen gebeurtenissen.</p>
          ) : (
            <ul className="space-y-3">
              {events.map((e) => (
                <li key={e.id} className="flex gap-3 text-sm">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--brand)]" />
                  <div>
                    <p>{e.status ? (ORDER_STATUS[e.status]?.label ?? e.status) : e.note}</p>
                    <time className="text-xs text-muted-foreground">{formatDate(e.created_at)}</time>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatusActionForm({
  action,
  label,
  destructive,
  helpId,
}: {
  action: () => Promise<void>;
  label: string;
  destructive: boolean;
  helpId: string;
}) {
  return (
    <form action={action} data-help-id={helpId}>
      <SubmitButton size="sm" variant={destructive ? "destructive" : "default"}>
        {label}
      </SubmitButton>
    </form>
  );
}
