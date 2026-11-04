import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import { ALLE_BEGRIPPEN, ALLE_PAGINAS, ALLE_PROBLEMEN, ALLE_SOPS, voorRoute } from "./content";
import type { Rol, Sop } from "./schema";
import type { ZoekDocument } from "./zoeken";

/** The search documents for one role (or for everyone with `alle`). */
export function zoekDocumenten(rol: Rol, alle = false): ZoekDocument[] {
  const docs: ZoekDocument[] = [];
  const hoort = (rollen: Rol[]) => alle || rollen.includes(rol);
  for (const s of ALLE_SOPS) {
    if (!hoort(s.rollen)) continue;
    docs.push({
      id: `sop:${s.id}`,
      type: "sop",
      doelId: s.id,
      titel: s.titel,
      tekst: `${s.watEnWaarom} ${s.resultaat}`,
      bedoelingen: s.bedoelingen.join(". "),
      rollen: s.rollen,
      sectie: s.sectie,
    });
    s.stappen.forEach((st, i) => {
      docs.push({
        id: `stap:${s.id}:${i + 1}`,
        type: "stap",
        doelId: s.id,
        titel: s.titel,
        tekst: st.tekst,
        bedoelingen: "",
        rollen: st.alleenVoor ?? s.rollen,
        sectie: s.sectie,
        stap: i + 1,
      });
    });
  }
  for (const p of ALLE_PAGINAS) {
    if (!hoort(p.rollen)) continue;
    docs.push({
      id: `pagina:${p.id}`,
      type: "pagina",
      doelId: p.id,
      titel: p.titel,
      tekst: `${p.watIsHet} ${p.waaromBestaatHet} ${p.naslag.map((n) => `${n.naam}: ${n.uitleg}`).join(". ")}`,
      bedoelingen: p.bedoelingen.join(". "),
      rollen: p.rollen,
    });
  }
  for (const b of ALLE_BEGRIPPEN) {
    if (!hoort(b.rollen)) continue;
    docs.push({ id: `begrip:${b.id}`, type: "begrip", doelId: b.id, titel: b.term, tekst: b.uitleg, bedoelingen: b.bedoelingen.join(". "), rollen: b.rollen });
  }
  for (const p of ALLE_PROBLEMEN) {
    if (!hoort(p.rollen)) continue;
    docs.push({
      id: `probleem:${p.id}`,
      type: "probleem",
      doelId: p.id,
      titel: p.vraag,
      tekst: `${p.oorzaak} ${p.oplossing.join(" ")}`,
      bedoelingen: p.bedoelingen.join(". "),
      rollen: p.rollen,
    });
  }
  return docs;
}

export type Manifest = {
  gemaaktOp: string | null;
  commit: string | null;
  opnames: Record<
    string,
    { bestand: string; breedte: number; hoogte: number; markering: { x: number; y: number; w: number; h: number } | null }
  >;
};

let cache: { at: number; data: Manifest } | null = null;

/** The screenshot manifest written by scripts/handleiding/opnames.mjs (empty when none yet). */
export function leesManifest(): Manifest {
  if (cache && Date.now() - cache.at < 60000) return cache.data;
  let data: Manifest = { gemaaktOp: null, commit: null, opnames: {} };
  try {
    data = JSON.parse(readFileSync(path.join(process.cwd(), "public", "handleiding", "manifest.json"), "utf8"));
  } catch {
    /* nog geen opnames gemaakt */
  }
  cache = { at: Date.now(), data };
  return data;
}

/** What the "?" panel shows for a route. */
export function paneelVoor(pad: string, rol: Rol) {
  const { pagina, sops } = voorRoute(pad, rol);
  return {
    pagina: pagina
      ? { id: pagina.id, titel: pagina.titel, watIsHet: pagina.watIsHet, waaromBestaatHet: pagina.waaromBestaatHet }
      : null,
    sops: sops.map((s) => ({ id: s.id, titel: s.titel, recht: s.recht ?? null })),
  };
}

/** The steps the reader sees: only those for their role. */
export function stappenVoor(sop: Sop, rol: Rol) {
  return sop.stappen.filter((s) => !s.alleenVoor || s.alleenVoor.includes(rol));
}
