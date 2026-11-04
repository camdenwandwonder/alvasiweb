import { notFound } from "next/navigation";
import { SECTIES, type Sectie } from "@/handleiding/schema";
import { SectieLijst } from "@/components/handleiding/pagina-uitleg";
import { adminCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminSectiePage({ params, searchParams }: { params: Promise<{ key: string }>; searchParams: SP }) {
  const { key } = await params;
  const { ctx } = await adminCtx(searchParams);
  if (!SECTIES.some((s) => s.key === key)) notFound();
  return <SectieLijst ctx={ctx} sectie={key as Sectie} />;
}
