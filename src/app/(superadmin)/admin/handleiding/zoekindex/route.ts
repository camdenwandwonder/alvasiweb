import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/user";
import { zoekDocumenten } from "@/handleiding/documenten";
import { rolUitQuery } from "@/components/handleiding/server";

export const dynamic = "force-dynamic";

/** Search documents for Alvasi, for the role in ?rol= (default Alvasi). */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user?.isSuperadmin) return new NextResponse("Geen toegang", { status: 401 });
  const alle = new URL(request.url).searchParams.get("alle") === "1";
  return NextResponse.json(zoekDocumenten(rolUitQuery(request.url), alle));
}
