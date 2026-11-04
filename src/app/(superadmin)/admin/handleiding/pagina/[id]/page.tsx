import { notFound } from "next/navigation";
import { vindPagina } from "@/handleiding/content";
import { PaginaUitleg } from "@/components/handleiding/pagina-uitleg";
import { adminCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminPaginaPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: SP }) {
  const { id } = await params;
  const { ctx } = await adminCtx(searchParams);
  const pagina = vindPagina(id);
  if (!pagina) notFound();
  return <PaginaUitleg ctx={ctx} pagina={pagina} />;
}
