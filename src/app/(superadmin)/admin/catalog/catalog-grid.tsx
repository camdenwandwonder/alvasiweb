import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductThumb } from "@/components/product-thumb";
import { formatPrice } from "@/lib/format";

export type CatalogProduct = {
  id: string;
  name: string;
  status: string;
  base_price: number | null;
  company: { name: string } | null;
  category: { name: string } | null;
  images: { url: string; is_primary: boolean }[];
};

const STATUS: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
  active: { label: "Actief", variant: "default" },
  draft: { label: "Concept", variant: "secondary" },
  archived: { label: "Gearchiveerd", variant: "outline" },
};

/** Product cards of the catalogue; the page and the manual's capture mode both use it. */
export function CatalogGrid({ products }: { products: CatalogProduct[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => {
        const status = STATUS[p.status] ?? STATUS.active;
        return (
          <Link key={p.id} href={`/admin/catalog/${p.id}`} className="group" data-help-id="catalogus-rij">
            <Card className="overflow-hidden p-0 transition hover:border-foreground/20 hover:shadow-md">
              <ProductThumb images={p.images ?? []} alt={p.name} className="aspect-square w-full" />
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium leading-tight">{p.name}</p>
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {p.company?.name ?? "—"}
                  {p.category ? ` · ${p.category.name}` : ""}
                </p>
                <p className="mt-2 text-sm font-medium">{formatPrice(p.base_price)}</p>
              </div>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
