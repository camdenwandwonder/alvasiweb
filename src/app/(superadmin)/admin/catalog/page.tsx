import Link from "next/link";
import { Package, Plus } from "lucide-react";
import { createAdminClient } from "@/lib/supabase/server";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader, EmptyState } from "@/components/primitives";
import { CatalogGrid, type CatalogProduct } from "./catalog-grid";

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const admin = createAdminClient();
  const { data } = await admin
    .from("products")
    .select(
      "id, name, status, base_price, company:companies(name), category:categories(name), images:product_images(url, is_primary)",
    )
    .order("created_at", { ascending: false });

  const products = (data ?? []) as unknown as CatalogProduct[];

  return (
    <div>
      <PageHeader
        title="Catalogus"
        description="Alle producten van alle bedrijven."
        action={
          <Link href="/admin/catalog/new" className={buttonVariants()} data-help-id="catalogus-nieuw">
            <Plus className="h-4 w-4" /> Nieuw product
          </Link>
        }
      />

      {products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="Nog geen producten"
          description="Maak je eerste product aan."
          action={
            <Link href="/admin/catalog/new" className={buttonVariants()}>
              <Plus className="h-4 w-4" /> Nieuw product
            </Link>
          }
        />
      ) : (
        <CatalogGrid products={products} />
      )}
    </div>
  );
}
