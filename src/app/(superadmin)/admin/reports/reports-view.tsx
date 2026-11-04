import Link from "next/link";
import { BarChart3, ClipboardList, Euro, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader, StatCard, EmptyState } from "@/components/primitives";
import { formatPrice } from "@/lib/format";

/** Revenue and volume per company; the page and the manual's capture mode both use it. */
export function ReportsView({
  revenue,
  billableCount,
  pending,
  rows,
}: {
  revenue: number;
  billableCount: number;
  pending: number;
  rows: [string, { count: number; total: number }][];
}) {
  return (
    <div>
      <PageHeader
        title="Rapportages"
        description="Omzet en bestelvolume over alle bedrijven."
        action={
          <a href="/admin/reports/export" className={buttonVariants({ variant: "outline" })} data-help-id="rapportages-export">
            <Download className="h-4 w-4" /> Exporteer CSV
          </a>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-3" data-help-id="rapportages-kaarten">
        <StatCard label="Omzet" value={formatPrice(revenue)} icon={Euro} accent />
        <StatCard label="Bestellingen" value={billableCount} icon={ClipboardList} />
        <StatCard label="Wacht op goedkeuring" value={pending} icon={BarChart3} />
      </div>

      <Card data-help-id="rapportages-per-bedrijf">
        <CardHeader>
          <CardTitle className="text-base">Per bedrijf</CardTitle>
        </CardHeader>
        <CardContent>
          {rows.length === 0 ? (
            <EmptyState icon={BarChart3} title="Nog geen bestellingen" />
          ) : (
            <ul className="divide-y">
              {rows.map(([name, v]) => (
                <li key={name} className="flex items-center justify-between py-2.5">
                  <span className="text-sm font-medium">{name}</span>
                  <span className="text-sm text-muted-foreground">
                    {v.count} bestelling{v.count === 1 ? "" : "en"} ·{" "}
                    <span className="font-medium text-foreground">{formatPrice(v.total)}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <p className="mt-4 text-xs text-muted-foreground">
        <Link href="/admin/bestellingen" className="hover:underline">
          Zoek en filter alle bestellingen →
        </Link>
        <span className="mx-2">·</span>
        <Link href="/admin/orders" className="hover:underline">
          Bekijk de productie →
        </Link>
      </p>
    </div>
  );
}
