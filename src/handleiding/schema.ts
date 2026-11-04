/**
 * The manual lives in the code: one object per SOP, per page explanation,
 * per term and per known problem. Everything the help pages, the "?" panel,
 * the search, the print bundle and the screenshot capture use comes from
 * these types. Keep texts in B1 Dutch, "je", short sentences.
 */

export type Rol = "medewerker" | "beheerder" | "superadmin";

export const ROLLEN: Rol[] = ["medewerker", "beheerder", "superadmin"];

export const ROL_LABEL: Record<Rol, string> = {
  medewerker: "Medewerker",
  beheerder: "Beheerder",
  superadmin: "Alvasi",
};

/** Sections of the manual; each role shows the ones that apply to it. */
export type Sectie =
  | "beginnen"
  | "winkel"
  | "winkelwagen"
  | "bestellingen"
  | "profiel"
  | "goedkeuringen"
  | "personeel"
  | "bestelregels"
  | "namens"
  | "instellingen"
  | "overzicht"
  | "productie"
  | "bedrijven"
  | "catalogus"
  | "configuratie"
  | "systeem";

export const SECTIES: { key: Sectie; label: string; rollen: Rol[] }[] = [
  { key: "beginnen", label: "Beginnen", rollen: ["medewerker", "beheerder", "superadmin"] },
  { key: "winkel", label: "Winkel", rollen: ["medewerker", "beheerder"] },
  { key: "winkelwagen", label: "Winkelwagen en afronden", rollen: ["medewerker", "beheerder"] },
  { key: "bestellingen", label: "Bestellingen", rollen: ["medewerker", "beheerder", "superadmin"] },
  { key: "profiel", label: "Mijn profiel", rollen: ["medewerker", "beheerder"] },
  { key: "goedkeuringen", label: "Goedkeuringen", rollen: ["beheerder"] },
  { key: "personeel", label: "Personeel en functies", rollen: ["beheerder", "superadmin"] },
  { key: "bestelregels", label: "Bestelregels en budget", rollen: ["beheerder", "superadmin"] },
  { key: "namens", label: "Bestellen namens een medewerker", rollen: ["beheerder"] },
  { key: "instellingen", label: "Instellingen", rollen: ["beheerder", "superadmin"] },
  { key: "overzicht", label: "Overzicht", rollen: ["superadmin"] },
  { key: "productie", label: "Productie", rollen: ["superadmin"] },
  { key: "bedrijven", label: "Bedrijven", rollen: ["superadmin"] },
  { key: "catalogus", label: "Catalogus", rollen: ["superadmin"] },
  { key: "configuratie", label: "Configuratie", rollen: ["superadmin"] },
  { key: "systeem", label: "Rapportages, integraties en account", rollen: ["superadmin"] },
];

/**
 * A screenshot taken in capture mode (see src/handleiding/opname). `view` is
 * the name of a registered capture view; `helpId` crops to that element and
 * puts a numbered marker on it. `alt` is read by screen readers (≤155 chars).
 */
export type Opname = {
  view: string;
  helpId?: string;
  alt: string;
};

export type Stap = {
  /** One action, location first, buttons in **bold**, result in the same step. */
  tekst: string;
  opname?: Opname;
  /** Shown only to these roles (default: everyone the SOP is for). */
  alleenVoor?: Rol[];
  /** "Toon mij": open the real page and spotlight this element. */
  toonMij?: { route: string; helpId: string };
};

export type Sop = {
  /** Stable, kebab-case; used in links and the search index. */
  id: string;
  rollen: Rol[];
  /** The permission key from src/lib/permissions.ts, when one is needed. */
  recht?: string;
  sectie: Sectie;
  /** Page key of the PaginaUitleg this task belongs to. */
  pagina?: string;
  /** Route of the real page, with query where useful. */
  route?: string;
  /** The task, as people say it: "Een maximum per product instellen". */
  titel: string;
  watEnWaarom: string;
  voorafNodig?: string[];
  stappen: Stap[];
  resultaat: string;
  alsHetMisgaat?: { probleem: string; oplossing: string }[];
  /** Ids of related SOPs, terms or problems. */
  gerelateerd?: string[];
  /** 5–15 "dat wil ik"-sentences in everyday words, for the search. */
  bedoelingen: string[];
  /** ISO date; flagged internally after 90 days. */
  laatstGecontroleerd: string;
  /** Shown under "Meest gelezen" on the overview. */
  populair?: boolean;
};

export type PaginaUitleg = {
  /** Page key, e.g. "winkel", "personeel", "admin-productie". */
  id: string;
  rollen: Rol[];
  titel: string;
  route: string;
  watIsHet: string;
  waaromBestaatHet: string;
  /** Ids of the SOPs you can do here, in a sensible order. */
  watKunJe: string[];
  /** Every field, filter, label or status on this page, in one line each. */
  naslag: { naam: string; uitleg: string }[];
  overzichtOpname?: Opname;
  bedoelingen: string[];
  laatstGecontroleerd: string;
};

export type Begrip = {
  id: string;
  term: string;
  rollen: Rol[];
  uitleg: string;
  gerelateerd?: string[];
  bedoelingen: string[];
};

export type Probleem = {
  id: string;
  rollen: Rol[];
  vraag: string;
  oorzaak: string;
  oplossing: string[];
  gerelateerd?: string[];
  bedoelingen: string[];
  laatstGecontroleerd: string;
};

/** Everything one role contributes to the manual. */
export type RolInhoud = {
  sops: Sop[];
  paginas: PaginaUitleg[];
  begrippen: Begrip[];
  problemen: Probleem[];
};

export const VERSHEID_DAGEN = 90;

export function isVerouderd(iso: string, now = new Date()): boolean {
  const d = new Date(iso).getTime();
  return !Number.isFinite(d) || now.getTime() - d > VERSHEID_DAGEN * 86400000;
}
