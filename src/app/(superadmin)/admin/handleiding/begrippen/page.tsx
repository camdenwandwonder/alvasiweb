import { Begrippen } from "@/components/handleiding/begrippen";
import { adminCtx } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminBegrippenPage({ searchParams }: { searchParams: SP }) {
  const { ctx } = await adminCtx(searchParams);
  return <Begrippen ctx={ctx} />;
}
