import "server-only";
import { can, type CurrentUser } from "@/lib/auth/user";
import type { Rol, Sop } from "./schema";

const BEHEER_RECHTEN = ["users.view", "roles.manage", "settings.manage", "orders.approve", "orders.view_all"];

/** Which version of the manual someone reads: Alvasi, a company manager, or an employee. */
export function rolVoor(user: CurrentUser | null): Rol {
  if (!user) return "medewerker";
  if (user.isSuperadmin) return "superadmin";
  return BEHEER_RECHTEN.some((r) => user.permissions.includes(r)) ? "beheerder" : "medewerker";
}

/** True when the reader has the right a SOP needs (greyed out otherwise). */
export function magSop(user: CurrentUser | null, sop: Sop): boolean {
  if (!sop.recht) return true;
  return can(user, sop.recht);
}

/** Ids of the SOPs the reader may not do, for client components. */
export function geblokkeerdeSops(user: CurrentUser | null, sops: Sop[]): string[] {
  return sops.filter((s) => !magSop(user, s)).map((s) => s.id);
}
