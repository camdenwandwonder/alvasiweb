import type { Begrip, PaginaUitleg, Probleem, Rol, RolInhoud, Sop } from "@/handleiding/schema";
import { inhoud as medewerker } from "./medewerker";
import { inhoud as beheerder } from "./beheerder";
import { inhoud as superadmin } from "./superadmin";

const BRONNEN: RolInhoud[] = [medewerker, beheerder, superadmin];

function uniek<T extends { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((i) => (seen.has(i.id) ? false : (seen.add(i.id), true)));
}

/** All content, de-duplicated by id (a SOP may be listed by more than one role file). */
export const ALLE_SOPS: Sop[] = uniek(BRONNEN.flatMap((b) => b.sops));
export const ALLE_PAGINAS: PaginaUitleg[] = uniek(BRONNEN.flatMap((b) => b.paginas));
export const ALLE_BEGRIPPEN: Begrip[] = uniek(BRONNEN.flatMap((b) => b.begrippen));
export const ALLE_PROBLEMEN: Probleem[] = uniek(BRONNEN.flatMap((b) => b.problemen));

export function voorRol(rol: Rol): RolInhoud {
  return {
    sops: ALLE_SOPS.filter((s) => s.rollen.includes(rol)),
    paginas: ALLE_PAGINAS.filter((p) => p.rollen.includes(rol)),
    begrippen: ALLE_BEGRIPPEN.filter((b) => b.rollen.includes(rol)),
    problemen: ALLE_PROBLEMEN.filter((p) => p.rollen.includes(rol)),
  };
}

export function vindSop(id: string): Sop | undefined {
  return ALLE_SOPS.find((s) => s.id === id);
}
export function vindPagina(id: string): PaginaUitleg | undefined {
  return ALLE_PAGINAS.find((p) => p.id === id);
}

/** SOPs and page explanations that belong to a route (for the "?" panel). */
export function voorRoute(pathname: string, rol: Rol): { pagina?: PaginaUitleg; sops: Sop[] } {
  const clean = pathname.replace(/\/$/, "") || "/";
  const paginas = ALLE_PAGINAS.filter((p) => p.rollen.includes(rol));
  const pagina =
    paginas.find((p) => p.route.split("?")[0] === clean) ??
    [...paginas]
      .sort((a, b) => b.route.length - a.route.length)
      .find((p) => clean.startsWith(p.route.split("?")[0]!) && p.route.split("?")[0] !== "/");
  const sops = pagina
    ? ALLE_SOPS.filter((s) => s.rollen.includes(rol) && s.pagina === pagina.id)
    : [];
  return { pagina, sops };
}
