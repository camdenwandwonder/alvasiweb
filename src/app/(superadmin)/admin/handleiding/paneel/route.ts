import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/user";
import { paneelVoor } from "@/handleiding/documenten";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user?.isSuperadmin) return new NextResponse("Geen toegang", { status: 401 });
  const pad = new URL(request.url).searchParams.get("pad") ?? "/admin";
  const p = paneelVoor(pad, "superadmin");
  return NextResponse.json({ ...p, sops: p.sops.map((s) => ({ ...s, geblokkeerd: false })) });
}
