import { notFound } from "next/navigation";
import { vindSop } from "@/handleiding/content";
import { SopPagina } from "@/components/handleiding/sop-pagina";
import { adminCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminSopPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: SP }) {
  const { id } = await params;
  const { ctx } = await adminCtx(searchParams);
  const sop = vindSop(id);
  if (!sop) notFound();
  return <SopPagina ctx={ctx} sop={sop} />;
}
