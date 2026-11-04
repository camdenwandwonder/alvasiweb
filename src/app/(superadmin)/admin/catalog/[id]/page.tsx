import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/server";
import type { SizeChartInput } from "@/lib/size-chart-actions";
import { ProductDetailView, type EditorAxis } from "./product-detail-view";

export const dynamic = "force-dynamic";

export default async function ProductEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const admin = createAdminClient();

  const { data: product } = await admin
    .from("products")
    .select("*, company:companies(name)")
    .eq("id", id)
    .maybeSingle();
  if (!product) notFound();
  const companyId = product.company_id as string;

  const [
    { data: categories },
    { data: axesData },
    { data: options },
    { data: images },
    { data: chart },
  ] =
    await Promise.all([
      admin.from("categories").select("id, name").eq("active", true).order("sort_order"),
      admin
        .from("category_option_sets")
        .select(
          "sort_order, option_set:option_sets(id, name, kind, values:option_values(id, value, label, swatch, sort_order))",
        )
        .eq("category_id", product.category_id ?? "")
        .order("sort_order"),
      admin
        .from("product_options")
        .select("option_set_id, selected_value_ids")
        .eq("product_id", id),
      admin
        .from("product_images")
        .select("id, url, is_primary, sort_order")
        .eq("product_id", id)
        .order("sort_order"),
      admin
        .from("size_charts")
        .select("columns, rows, note")
        .eq("product_id", id)
        .maybeSingle(),
    ]);

  const axes = (axesData ?? [])
    .map((a) => {
      const s = a.option_set as unknown as {
        id: string;
        name: string;
        kind: string;
        values: {
          id: string;
          value: string;
          label: string | null;
          swatch: string | null;
          sort_order: number;
        }[];
      } | null;
      if (!s) return null;
      return {
        setId: s.id,
        name: s.name,
        kind: s.kind,
        values: [...s.values].sort((x, y) => x.sort_order - y.sort_order),
      };
    })
    .filter(Boolean) as EditorAxis[];

  const selections: Record<string, string[]> = {};
  for (const o of options ?? [])
    selections[o.option_set_id] = (o.selected_value_ids ?? []) as string[];

  // Sizes of this product (selected values of its size axis) for the size chart.
  const sizeAxis = axes.find((a) => a.kind === "size");
  const productSizes = sizeAxis
    ? sizeAxis.values
        .filter((v) => (selections[sizeAxis.setId] ?? []).includes(v.id))
        .map((v) => v.label ?? v.value)
    : [];
  const ownChart: SizeChartInput | null = chart
    ? {
        columns: (chart.columns as string[]) ?? [],
        rows: (chart.rows as SizeChartInput["rows"]) ?? [],
        note: (chart.note as string | null) ?? null,
      }
    : null;

  return (
    <ProductDetailView
      product={{
        id: product.id,
        company_id: companyId,
        name: product.name,
        category_id: product.category_id,
        status: product.status,
        description: product.description,
        base_price: product.base_price,
        credit_cost: product.credit_cost,
        max_quantity_per_order: product.max_quantity_per_order,
        lead_time_days: product.lead_time_days,
        requires_proof: !!product.requires_proof,
        requires_approval_override: product.requires_approval_override,
      }}
      companyName={(product.company as unknown as { name: string } | null)?.name ?? null}
      categories={categories ?? []}
      axes={axes}
      selections={selections}
      images={images ?? []}
      productSizes={productSizes}
      ownChart={ownChart}
      hasSizeAxis={!!sizeAxis}
    />
  );
}
