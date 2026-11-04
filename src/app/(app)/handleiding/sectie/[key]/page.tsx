import { notFound } from "next/navigation";
import { SECTIES, type Sectie } from "@/handleiding/schema";
import { SectieLijst } from "@/components/handleiding/pagina-uitleg";
import { appCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";

export default async function SectiePage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const { ctx } = await appCtx();
  if (!SECTIES.some((s) => s.key === key)) notFound();
  return <SectieLijst ctx={ctx} sectie={key as Sectie} />;
}
