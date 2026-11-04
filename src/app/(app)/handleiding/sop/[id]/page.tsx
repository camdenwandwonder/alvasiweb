import { notFound } from "next/navigation";
import { vindSop } from "@/handleiding/content";
import { SopPagina } from "@/components/handleiding/sop-pagina";
import { appCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";

export default async function SopPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { ctx } = await appCtx();
  const sop = vindSop(id);
  if (!sop) notFound();
  return <SopPagina ctx={ctx} sop={sop} />;
}
