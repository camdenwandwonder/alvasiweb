import { Afdrukbundel } from "@/components/handleiding/afdrukken";
import { appCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";

export default async function AfdrukkenPage() {
  const { ctx } = await appCtx();
  return <Afdrukbundel ctx={ctx} />;
}
