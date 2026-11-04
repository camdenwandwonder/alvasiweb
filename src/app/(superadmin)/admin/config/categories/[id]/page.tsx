import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/server";
import type { SizeChartInput } from "@/lib/size-chart-actions";
import { CategoryDetailView, type CategoryAxis, type CategoryDetail } from "./category-detail-view";

export const dynamic = "force-dynamic";

export default async function CategoryEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const admin = createAdminClient();

  const [{ data: category }, { data: axesData }] = await Promise.all([
    admin.from("categories").select("*").eq("id", id).maybeSingle(),
    admin
      .from("category_option_sets")
      .select(
        "axis_role, sort_order, option_set:option_sets(id, name, kind, values:option_values(id, value, label, swatch, sort_order))",
      )
      .eq("category_id", id)
      .order("sort_order"),
  ]);
  if (!category) notFound();
  const axes = (axesData ?? []) as unknown as CategoryAxis[];
  const sizeSetIds = axes
    .map((a) => a.option_set)
    .filter((s) => s?.kind === "size")
    .map((s) => s!.id);
  const { data: chartRows } = sizeSetIds.length
    ? await admin
        .from("size_charts")
        .select("option_set_id, columns, rows, note")
        .in("option_set_id", sizeSetIds)
    : { data: [] };
  const charts = new Map(
    (chartRows ?? []).map((c) => [
      c.option_set_id as string,
      {
        columns: (c.columns as string[]) ?? [],
        rows: (c.rows as SizeChartInput["rows"]) ?? [],
        note: (c.note as string | null) ?? null,
      } satisfies SizeChartInput,
    ]),
  );

  return <CategoryDetailView category={category as CategoryDetail} axes={axes} charts={charts} />;
}
