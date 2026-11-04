import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createAdminClient } from "@/lib/supabase/server";
import { NewProductForm } from "./new-product-form";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const admin = createAdminClient();
  const [{ data: companies }, { data: categories }] = await Promise.all([
    admin.from("companies").select("id, name").order("name"),
    admin.from("categories").select("id, name").eq("active", true).order("sort_order"),
  ]);

  return (
    <div className="max-w-xl">
      <Link
        href="/admin/catalog"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Catalogus
      </Link>
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">
        Nieuw product
      </h1>

      <NewProductForm companies={companies ?? []} categories={categories ?? []} />
    </div>
  );
}
