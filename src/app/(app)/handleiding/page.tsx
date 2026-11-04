import { HandleidingOverzicht } from "@/components/handleiding/overzicht";
import { appCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";

export default async function HandleidingPage() {
  const { ctx } = await appCtx();
  return <HandleidingOverzicht ctx={ctx} />;
}
