import { notFound } from "next/navigation";
import { OPNAME_VIEWS } from "@/handleiding/opname";
import { OpnameFrame } from "@/handleiding/opname/frame";

export const dynamic = "force-dynamic";

/**
 * Capture mode for the manual: real components with example data, only in
 * development. The capture script screenshots these views.
 */
export default async function OpnamePage({ params }: { params: Promise<{ view: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { view } = await params;
  const v = OPNAME_VIEWS[view];
  if (!v) notFound();
  return (
    <OpnameFrame shell={v.shell ?? "app"} rol={v.rol ?? "medewerker"} pad={v.pad}>
      {v.render()}
    </OpnameFrame>
  );
}
