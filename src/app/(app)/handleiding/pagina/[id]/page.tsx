import { notFound } from "next/navigation";
import { vindPagina } from "@/handleiding/content";
import { PaginaUitleg } from "@/components/handleiding/pagina-uitleg";
import { appCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";

export default async function PaginaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { ctx } = await appCtx();
  const pagina = vindPagina(id);
  if (!pagina) notFound();
  return <PaginaUitleg ctx={ctx} pagina={pagina} />;
}
