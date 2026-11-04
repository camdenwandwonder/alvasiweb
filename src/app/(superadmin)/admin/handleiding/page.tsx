import { HandleidingOverzicht } from "@/components/handleiding/overzicht";
import { adminCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminHandleidingPage({ searchParams }: { searchParams: SP }) {
  const { ctx } = await adminCtx(searchParams);
  return <HandleidingOverzicht ctx={ctx} rolkiezer />;
}
