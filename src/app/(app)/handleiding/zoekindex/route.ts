import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/user";
import { zoekDocumenten } from "@/handleiding/documenten";
import { rolVoor } from "@/handleiding/rol";

export const dynamic = "force-dynamic";

/** Search documents for the reader's role (plus every role with ?alle=1). */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) return new NextResponse("Geen toegang", { status: 401 });
  const alle = new URL(request.url).searchParams.get("alle") === "1";
  return NextResponse.json(zoekDocumenten(rolVoor(user), alle));
}
