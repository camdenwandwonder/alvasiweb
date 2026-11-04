import { Begrippen } from "@/components/handleiding/begrippen";
import { appCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";

export default async function BegrippenPage() {
  const { ctx } = await appCtx();
  return <Begrippen ctx={ctx} />;
}
