import { NextResponse } from "next/server";
import { ALLE_PAGINAS, ALLE_SOPS } from "@/handleiding/content";
import { OPNAME_VIEWS } from "@/handleiding/opname";

export const dynamic = "force-dynamic";

/** Everything the capture script needs: the views and every screenshot the content asks for. */
export async function GET() {
  if (process.env.NODE_ENV !== "development") return new NextResponse("Niet beschikbaar", { status: 404 });
  const opnames = new Map<string, { view: string; helpId: string | null }>();
  for (const s of ALLE_SOPS)
    for (const st of s.stappen)
      if (st.opname) opnames.set(`${st.opname.view}#${st.opname.helpId ?? ""}`, { view: st.opname.view, helpId: st.opname.helpId ?? null });
  for (const p of ALLE_PAGINAS)
    if (p.overzichtOpname)
      opnames.set(`${p.overzichtOpname.view}#${p.overzichtOpname.helpId ?? ""}`, { view: p.overzichtOpname.view, helpId: p.overzichtOpname.helpId ?? null });
  return NextResponse.json({
    views: Object.fromEntries(
      Object.entries(OPNAME_VIEWS).map(([name, v]) => [name, { breedte: v.breedte ?? 1280, localStorage: v.localStorage ?? {}, omschrijving: v.omschrijving }]),
    ),
    opnames: [...opnames.values()],
  });
}
