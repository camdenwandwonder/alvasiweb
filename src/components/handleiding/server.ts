import "server-only";
import { redirect } from "next/navigation";
import { getCurrentUser, type CurrentUser } from "@/lib/auth/user";
import { ALLE_SOPS } from "@/handleiding/content";
import { geblokkeerdeSops, rolVoor } from "@/handleiding/rol";
import { ROLLEN, type Rol } from "@/handleiding/schema";
import type { HandleidingCtx } from "./ctx";

/** Context for the company portal: the reader's own role. */
export async function appCtx(): Promise<{ user: CurrentUser; ctx: HandleidingCtx }> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const rol = rolVoor(user);
  return {
    user,
    ctx: { rol, basePath: "/handleiding", geblokkeerd: geblokkeerdeSops(user, ALLE_SOPS.filter((s) => s.rollen.includes(rol))) },
  };
}

/** Context for Alvasi: any role via ?rol=, nothing blocked. */
export async function adminCtx(searchParams?: Promise<Record<string, string | string[] | undefined>>): Promise<{ user: CurrentUser; ctx: HandleidingCtx }> {
  const user = await getCurrentUser();
  if (!user?.isSuperadmin) redirect("/dashboard");
  const sp = searchParams ? await searchParams : {};
  const raw = typeof sp.rol === "string" ? sp.rol : undefined;
  const rol: Rol = ROLLEN.includes(raw as Rol) ? (raw as Rol) : "superadmin";
  return { user, ctx: { rol, basePath: "/admin/handleiding", rolParam: rol === "superadmin" ? undefined : rol, geblokkeerd: [] } };
}

export function rolUitQuery(url: string): Rol {
  const raw = new URL(url).searchParams.get("rol");
  return ROLLEN.includes(raw as Rol) ? (raw as Rol) : "superadmin";
}
