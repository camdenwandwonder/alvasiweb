import { notFound } from "next/navigation";
import { ALLE_PROBLEMEN } from "@/handleiding/content";
import { ProbleemPagina } from "@/components/handleiding/begrippen";
import { adminCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminProbleemPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: SP }) {
  const { id } = await params;
  const { ctx } = await adminCtx(searchParams);
  const probleem = ALLE_PROBLEMEN.find((p) => p.id === id);
  if (!probleem) notFound();
  return <ProbleemPagina ctx={ctx} probleem={probleem} />;
}
