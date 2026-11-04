import { Afdrukbundel } from "@/components/handleiding/afdrukken";
import { adminCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminAfdrukkenPage({ searchParams }: { searchParams: SP }) {
  const { ctx } = await adminCtx(searchParams);
  return <Afdrukbundel ctx={ctx} />;
}
