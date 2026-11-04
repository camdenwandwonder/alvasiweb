import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/user";
import { vindSop } from "@/handleiding/content";

export const dynamic = "force-dynamic";

/** One SOP as JSON, for "Toon mij". */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return new NextResponse("Geen toegang", { status: 401 });
  const { id } = await params;
  const sop = vindSop(id);
  if (!sop) return new NextResponse("Niet gevonden", { status: 404 });
  return NextResponse.json({ sop });
}
