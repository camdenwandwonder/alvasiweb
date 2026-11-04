/**
 * Search on intent, in the browser. The index is built from documents the
 * server produces (see documenten.ts): one per SOP, per step, per page, per
 * term and per problem. Queries are widened with the synonym groups so
 * "rol", "tegoed" or "punten" still find "functie", "budget" and "credits".
 */
import MiniSearch, { type SearchResult } from "minisearch";
import { SYNONIEMEN } from "./synoniemen";
import type { Rol, Sectie } from "./schema";

export type DocType = "sop" | "stap" | "pagina" | "begrip" | "probleem";

export type ZoekDocument = {
  /** Unique per document; "sop:x", "stap:x:2", "pagina:x", ... */
  id: string;
  type: DocType;
  /** Id of the SOP, page, term or problem this document belongs to. */
  doelId: string;
  titel: string;
  tekst: string;
  bedoelingen: string;
  rollen: Rol[];
  sectie?: Sectie;
  /** Only for steps: 1-based step number and its text. */
  stap?: number;
};

export type ZoekResultaat = {
  type: Exclude<DocType, "stap">;
  doelId: string;
  titel: string;
  score: number;
  rollen: Rol[];
  /** Best matching step, when a step scored highest. */
  stap?: { nummer: number; tekst: string };
  /** Short text to show under the title. */
  fragment: string;
  /** Terms that matched, for highlighting. */
  termen: string[];
};

const STOPWOORDEN = new Set(
  "de het een en van in op is ik wil dat mijn je jij we wij te om er hoe kan moet maar al nog ook als bij voor met naar niet niets zijn ze zij hij haar hem wat waar wie dit die deze daar dan toch even graag".split(" "),
);

const SYNONIEM_INDEX = new Map<string, string[]>();
for (const groep of SYNONIEMEN) for (const w of groep) SYNONIEM_INDEX.set(w.toLowerCase(), groep);

export function tokens(q: string): string[] {
  return q
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/** Query terms without stopwords (unless nothing would be left), widened with synonyms. */
export function verbreed(q: string): { kern: string[]; alle: string[] } {
  const woorden = tokens(q);
  const kern = woorden.filter((w) => !STOPWOORDEN.has(w));
  const basis = kern.length ? kern : woorden;
  const alle = new Set<string>(basis);
  for (const w of basis) {
    const groep = SYNONIEM_INDEX.get(w);
    if (groep) for (const s of groep) for (const t of tokens(s)) alle.add(t);
    // "jassen" → group of "jas": try a few Dutch plural/verb endings.
    for (const uitgang of ["en", "s", "n", "'s", "e"]) {
      if (w.endsWith(uitgang) && w.length > uitgang.length + 2) {
        const stam = w.slice(0, -uitgang.length);
        const g = SYNONIEM_INDEX.get(stam);
        if (g) for (const s of g) for (const t of tokens(s)) alle.add(t);
      }
    }
  }
  return { kern: basis, alle: [...alle] };
}

export function maakIndex(docs: ZoekDocument[]): MiniSearch<ZoekDocument> {
  const index = new MiniSearch<ZoekDocument>({
    fields: ["titel", "bedoelingen", "tekst"],
    storeFields: ["type", "doelId", "titel", "rollen", "sectie", "stap", "tekst"],
    tokenize: tokens,
    processTerm: (t) => (STOPWOORDEN.has(t) ? null : t),
    searchOptions: { prefix: true, fuzzy: 0.2, combineWith: "OR", boost: { titel: 3, bedoelingen: 2.5, tekst: 1 } },
  });
  index.addAll(docs);
  return index;
}

type Hit = SearchResult & { type: DocType; doelId: string; titel: string; rollen: Rol[]; stap?: number; tekst: string };

/**
 * Searches, groups step hits under their SOP and returns the best targets.
 * `rol` keeps results for that role; `alleRollen` shows everything.
 */
export function zoek(
  index: MiniSearch<ZoekDocument>,
  docs: ZoekDocument[],
  q: string,
  opties: { rol: Rol; alleRollen?: boolean; max?: number },
): ZoekResultaat[] {
  const { kern, alle } = verbreed(q);
  if (!kern.length) return [];
  const hits = index.search(alle.join(" ")) as Hit[];
  const byDoel = new Map<string, ZoekResultaat>();
  const titelVan = new Map<string, string>();
  for (const d of docs) if (d.type !== "stap") titelVan.set(`${d.type}:${d.doelId}`, d.titel);

  for (const h of hits) {
    if (!opties.alleRollen && !h.rollen.includes(opties.rol)) continue;
    const type = h.type === "stap" ? "sop" : h.type;
    const key = `${type}:${h.doelId}`;
    // Exact title words count extra so "maat" prefers the SOP titled "Mijn maten".
    // Tasks and problems answer "how do I"; pages and terms are background.
    const typeGewicht = type === "sop" || type === "probleem" ? 1 : type === "pagina" ? 0.8 : 0.7;
    const score = h.score * typeGewicht * (kern.some((k) => h.titel.toLowerCase().includes(k)) ? 1.5 : 1);
    const bestaand = byDoel.get(key);
    const termen = (h.terms ?? []).filter((t) => alle.includes(t) || kern.some((k) => t.startsWith(k)));
    if (!bestaand) {
      byDoel.set(key, {
        type,
        doelId: h.doelId,
        titel: titelVan.get(key) ?? h.titel,
        score,
        rollen: h.rollen,
        stap: h.type === "stap" && h.stap ? { nummer: h.stap, tekst: h.tekst } : undefined,
        fragment: h.type === "stap" ? h.tekst : h.tekst.slice(0, 160),
        termen,
      });
    } else {
      bestaand.score = Math.max(bestaand.score, score);
      if (h.type === "stap" && h.stap && score >= bestaand.score && !bestaand.stap)
        bestaand.stap = { nummer: h.stap, tekst: h.tekst };
      for (const t of termen) if (!bestaand.termen.includes(t)) bestaand.termen.push(t);
    }
  }
  return [...byDoel.values()].sort((a, b) => b.score - a.score).slice(0, opties.max ?? 12);
}

/** Up to three titles that nearly match, for "Bedoelde je…". */
export function bedoeldeJe(index: MiniSearch<ZoekDocument>, q: string, rol: Rol): string[] {
  const { alle } = verbreed(q);
  if (!alle.length) return [];
  const hits = index.search(alle.join(" "), { fuzzy: 0.35, prefix: true, fields: ["titel"] }) as Hit[];
  const uniek: string[] = [];
  for (const h of hits) {
    if (h.type === "stap" || !h.rollen.includes(rol)) continue;
    if (!uniek.includes(h.titel)) uniek.push(h.titel);
    if (uniek.length === 3) break;
  }
  return uniek;
}

/** Where a result lives in the manual. */
export function hrefVoor(basePath: string, r: { type: Exclude<DocType, "stap">; doelId: string; stap?: { nummer: number } }, rolParam?: string): string {
  const q = rolParam ? `?rol=${rolParam}` : "";
  switch (r.type) {
    case "sop":
      return `${basePath}/sop/${r.doelId}${q}${r.stap ? `#stap-${r.stap.nummer}` : ""}`;
    case "pagina":
      return `${basePath}/pagina/${r.doelId}${q}`;
    case "begrip":
      return `${basePath}/begrippen${q}#${r.doelId}`;
    case "probleem":
      return `${basePath}/problemen/${r.doelId}${q}`;
  }
}

export const TYPE_LABEL: Record<Exclude<DocType, "stap">, string> = {
  sop: "Hoe doe ik",
  pagina: "Pagina",
  begrip: "Begrip",
  probleem: "Probleem",
};
