import Link from "next/link";
import { ArrowLeft, Copy, Archive } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubmitButton } from "@/components/submit-button";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { SizeChartEditor } from "@/components/size-chart-editor";
import type { SizeChartInput } from "@/lib/size-chart-actions";
import { ProductEditor } from "../product-editor";
import { ProductImages } from "../product-images";
import { duplicateProduct, setProductStatus, deleteProduct } from "../actions";

export type EditorProduct = Parameters<typeof ProductEditor>[0]["product"];
export type EditorAxis = Parameters<typeof ProductEditor>[0]["axes"][number];

/** The product page (editor, photos, size chart); the page and the manual's capture mode both use it. */
export function ProductDetailView({
  product,
  companyName,
  categories,
  axes,
  selections,
  images,
  productSizes,
  ownChart,
  hasSizeAxis,
}: {
  product: EditorProduct;
  companyName: string | null;
  categories: { id: string; name: string }[];
  axes: EditorAxis[];
  selections: Record<string, string[]>;
  images: { id: string; url: string; is_primary: boolean }[];
  productSizes: string[];
  ownChart: SizeChartInput | null;
  hasSizeAxis: boolean;
}) {
  const id = product.id;
  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/catalog"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Catalogus
      </Link>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{product.name}</h1>
          <p className="text-sm text-muted-foreground">{companyName}</p>
        </div>
        <div className="flex gap-2">
          <form action={duplicateProduct.bind(null, id)} data-help-id="product-dupliceren">
            <SubmitButton variant="outline" size="sm">
              <Copy className="h-4 w-4" /> Dupliceren
            </SubmitButton>
          </form>
          {product.status !== "archived" ? (
            <form action={setProductStatus.bind(null, id, "archived")} data-help-id="product-archiveren">
              <SubmitButton variant="outline" size="sm">
                <Archive className="h-4 w-4" /> Archiveren
              </SubmitButton>
            </form>
          ) : (
            <form action={setProductStatus.bind(null, id, "active")} data-help-id="product-archiveren">
              <SubmitButton variant="outline" size="sm">
                Activeren
              </SubmitButton>
            </form>
          )}
          <span data-help-id="product-verwijderen">
            <ConfirmDialog
              action={deleteProduct.bind(null, id)}
              triggerLabel="Verwijderen"
              title={`${product.name} verwijderen?`}
              description="Dit verwijdert het product en al zijn varianten en afbeeldingen."
              confirmLabel="Definitief verwijderen"
            />
          </span>
        </div>
      </div>

      <ProductEditor product={product} categories={categories} axes={axes} selections={selections} />

      <Card className="mt-6" data-help-id="product-fotos">
        <CardHeader>
          <CardTitle className="text-base">Afbeeldingen</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-3 text-xs text-muted-foreground">
            Tip: 3 foto&apos;s of meer, lichte egale achtergrond, product gecentreerd. De winkel toont
            foto&apos;s in staande verhouding 4:5 zonder bij te snijden.
          </p>
          <ProductImages productId={id} companyId={product.company_id} images={images} />
        </CardContent>
      </Card>

      {hasSizeAxis ? (
        <Card className="mt-6" data-help-id="product-maattabel">
          <CardHeader>
            <CardTitle className="text-base">Eigen maattabel</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-3 text-xs text-muted-foreground">
              Optioneel. Gaat voor de maattabel van het maatsysteem, bijvoorbeeld als dit model
              kleiner of groter valt.
            </p>
            <SizeChartEditor
              target={{ productId: id }}
              sizes={productSizes}
              initial={ownChart}
              emptyText="Dit product gebruikt de maattabel van het maatsysteem."
            />
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
