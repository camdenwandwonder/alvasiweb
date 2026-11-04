import Link from "next/link";
import { CheckSquare, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import { EmptyState, StatusBadge } from "@/components/primitives";
import { SubmitButton } from "@/components/submit-button";
import { formatDate } from "@/lib/format";
import { formatAmount, formatValue, type Display } from "@/lib/ordering";
import { approveOrder, rejectOrder } from "../orders/actions";
import { BudgetRequestButtons } from "./budget-request-buttons";

export type ApprovalOrder = {
  id: string;
  order_number: string | null;
  name: string;
  total: number;
  credit_total: number;
  created_at: string;
  is_request: boolean;
  request_reason: string | null;
  items: { quantity: number; product_name: string; variant_label: string | null }[];
};

export type ApprovalRequest = {
  id: string;
  name: string;
  amount: number;
  unit: "euro" | "credits";
  reason: string | null;
  created_at: string;
  /** The signed-in approver's own request: someone else must decide. */
  own: boolean;
};

/** The approvals page body; also rendered with example data by the manual. */
export function ApprovalsList({
  orders,
  requests,
  display,
}: {
  orders: ApprovalOrder[];
  requests: ApprovalRequest[];
  display: Display;
}) {
  return (
    <>
      {requests.length > 0 ? (
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Budgetaanvragen
          </h2>
          <ul className="space-y-3">
            {requests.map((r) => (
              <Card key={r.id} className="p-4" data-help-id="goedkeuringen-budgetaanvraag">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand)]" />
                    <div>
                      <p className="font-medium">
                        {r.name} vraagt {formatAmount(r.amount, r.unit)} extra budget
                      </p>
                      <p className="text-sm text-muted-foreground">{formatDate(r.created_at)}</p>
                      {r.reason ? (
                        <p className="mt-1 rounded-md bg-muted px-2 py-1 text-sm">Reden: {r.reason}</p>
                      ) : null}
                    </div>
                  </div>
                  {r.own ? (
                    <span className="text-sm text-muted-foreground">
                      Je eigen aanvraag; een andere goedkeurder beslist.
                    </span>
                  ) : (
                    <BudgetRequestButtons id={r.id} />
                  )}
                </div>
              </Card>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        {requests.length > 0 ? (
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Bestellingen
          </h2>
        ) : null}
        {orders.length === 0 ? (
          <EmptyState
            icon={CheckSquare}
            title="Geen bestellingen te beoordelen"
            description="Er staan geen bestellingen open voor goedkeuring."
          />
        ) : (
          <ul className="space-y-3">
            {orders.map((o) => {
              const qty = o.items.reduce((s, i) => s + i.quantity, 0);
              return (
                <Card key={o.id} className="p-4" data-help-id="goedkeuringen-bestelling">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Link href={`/orders/${o.id}`} className="font-medium hover:underline">
                          {o.order_number ?? "Bestelling"}
                        </Link>
                        {o.is_request ? <StatusBadge tone="amber">Aanvraag</StatusBadge> : null}
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {o.name} · {qty} artikel{qty === 1 ? "" : "en"} · {formatDate(o.created_at)}
                      </p>
                      <p className="mt-1 text-sm">
                        {o.items
                          .map((i) => `${i.product_name}${i.variant_label ? ` (${i.variant_label})` : ""} ×${i.quantity}`)
                          .join(", ")}
                      </p>
                      {o.is_request && o.request_reason ? (
                        <p className="mt-1 rounded-md bg-amber-50 px-2 py-1 text-sm text-amber-800">
                          Reden: {o.request_reason}
                        </p>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{formatValue(o.total, o.credit_total, display)}</span>
                      <form action={approveOrder.bind(null, o.id)}>
                        <SubmitButton size="sm">Goedkeuren</SubmitButton>
                      </form>
                      <form action={rejectOrder.bind(null, o.id)}>
                        <SubmitButton size="sm" variant="destructive">
                          Afwijzen
                        </SubmitButton>
                      </form>
                    </div>
                  </div>
                </Card>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
