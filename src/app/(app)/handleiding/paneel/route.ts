import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/user";
import { ALLE_SOPS } from "@/handleiding/content";
import { paneelVoor } from "@/handleiding/documenten";
import { magSop, rolVoor } from "@/handleiding/rol";

export const dynamic = "force-dynamic";

/** What the "?" panel shows for the page at ?pad=. */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) return new NextResponse("Geen toegang", { status: 401 });
  const pad = new URL(request.url).searchParams.get("pad") ?? "/";
  const p = paneelVoor(pad, rolVoor(user));
  return NextResponse.json({
    ...p,
    sops: p.sops.map((s) => {
      const sop = ALLE_SOPS.find((x) => x.id === s.id)!;
      return { ...s, geblokkeerd: !magSop(user, sop) };
    }),
  });
}
