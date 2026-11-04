import { notFound } from "next/navigation";
import { ALLE_PROBLEMEN } from "@/handleiding/content";
import { ProbleemPagina } from "@/components/handleiding/begrippen";
import { appCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";

export default async function ProbleemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { ctx } = await appCtx();
  const probleem = ALLE_PROBLEMEN.find((p) => p.id === id);
  if (!probleem) notFound();
  return <ProbleemPagina ctx={ctx} probleem={probleem} />;
}
