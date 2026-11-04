/**
 * The fictitious company every screenshot shows. All capture views build
 * their fixtures from these names and ids, so the manual tells one story.
 * No real customer data ever appears in the manual.
 */

const ID = (n: number, kind: string) =>
  `0000000${kind}-0000-4000-8000-${String(n).padStart(12, "0")}`;

export const BEDRIJF = {
  id: ID(1, "1"),
  name: "Voorbeeldbedrijf",
  slug: "voorbeeld",
  short_name: "Voorbeeld",
  logo_url: "/handleiding/voorbeeld/logo.png",
  logo_icon_url: "/handleiding/voorbeeld/icoon.png",
  primary_color: "#1F2A44",
  secondary_color: "#C2185B",
};

export const FUNCTIES = {
  monteur: { id: ID(1, "2"), name: "Monteur" },
  receptie: { id: ID(2, "2"), name: "Receptie" },
  leidinggevende: { id: ID(3, "2"), name: "Leidinggevende" },
  beheerder: { id: ID(4, "2"), name: "Beheerder" },
};

export const MENSEN = {
  jan: { id: ID(1, "3"), full_name: "Jan de Vries", email: "jan@voorbeeldbedrijf.nl", functie: FUNCTIES.monteur },
  fatima: { id: ID(2, "3"), full_name: "Fatima El Amrani", email: "fatima@voorbeeldbedrijf.nl", functie: FUNCTIES.monteur },
  pieter: { id: ID(3, "3"), full_name: "Pieter Bakker", email: "pieter@voorbeeldbedrijf.nl", functie: FUNCTIES.receptie },
  sanne: { id: ID(4, "3"), full_name: "Sanne Visser", email: "sanne@voorbeeldbedrijf.nl", functie: FUNCTIES.leidinggevende },
  mark: { id: ID(5, "3"), full_name: "Mark Jansen", email: "mark@voorbeeldbedrijf.nl", functie: FUNCTIES.beheerder },
  lotte: { id: ID(6, "3"), full_name: "Lotte de Jong", email: "lotte@voorbeeldbedrijf.nl", functie: FUNCTIES.monteur },
};

export const CATEGORIEEN = {
  kleding: { id: ID(1, "4"), name: "Kleding" },
  reclame: { id: ID(2, "4"), name: "Reclame" },
  veiligheid: { id: ID(3, "4"), name: "Veiligheid" },
};

export const MATEN = ["S", "M", "L", "XL", "XXL"];
export const BROEKMATEN = ["46", "48", "50", "52", "54", "56"];
export const SCHOENMATEN = ["40", "41", "42", "43", "44", "45", "46"];

/** Placeholder product photos (plain drawings, no brand). */
export const FOTO = {
  jas: "/handleiding/voorbeeld/jas.png",
  polo: "/handleiding/voorbeeld/polo.png",
  broek: "/handleiding/voorbeeld/broek.png",
  vlag: "/handleiding/voorbeeld/vlag.png",
  geurhanger: "/handleiding/voorbeeld/geurhanger.png",
  schoen: "/handleiding/voorbeeld/schoen.png",
};

export type VoorbeeldProduct = {
  id: string;
  name: string;
  categorie: { id: string; name: string };
  euro: number;
  foto: string;
  maten: string[] | null;
  kleur: string | null;
  beschrijving: string;
  levertijd: number | null;
};

export const PRODUCTEN: Record<string, VoorbeeldProduct> = {
  jas: {
    id: ID(1, "5"),
    name: "Softshell jas",
    categorie: CATEGORIEEN.kleding,
    euro: 99,
    foto: FOTO.jas,
    maten: MATEN,
    kleur: "Navy",
    beschrijving: "Winddichte softshell jas met het bedrijfslogo op de borst.",
    levertijd: 10,
  },
  polo: {
    id: ID(2, "5"),
    name: "Polo",
    categorie: CATEGORIEEN.kleding,
    euro: 35,
    foto: FOTO.polo,
    maten: MATEN,
    kleur: "Navy",
    beschrijving: "Katoenen polo met geborduurd logo.",
    levertijd: 7,
  },
  broek: {
    id: ID(3, "5"),
    name: "Werkbroek",
    categorie: CATEGORIEEN.kleding,
    euro: 59,
    foto: FOTO.broek,
    maten: BROEKMATEN,
    kleur: "Antraciet",
    beschrijving: "Stevige werkbroek met kniezakken.",
    levertijd: 7,
  },
  schoen: {
    id: ID(4, "5"),
    name: "Veiligheidsschoenen",
    categorie: CATEGORIEEN.veiligheid,
    euro: 89,
    foto: FOTO.schoen,
    maten: SCHOENMATEN,
    kleur: null,
    beschrijving: "S3-veiligheidsschoenen met stalen neus.",
    levertijd: 5,
  },
  vlag: {
    id: ID(5, "5"),
    name: "Bannervlag",
    categorie: CATEGORIEEN.reclame,
    euro: 200,
    foto: FOTO.vlag,
    maten: ["80 × 200 cm"],
    kleur: null,
    beschrijving: "Bannervlag met mast, bedrukt in de huisstijl.",
    levertijd: 15,
  },
  geurhanger: {
    id: ID(6, "5"),
    name: "Geurhanger",
    categorie: CATEGORIEEN.reclame,
    euro: 2.5,
    foto: FOTO.geurhanger,
    maten: null,
    kleur: null,
    beschrijving: "Geurhanger voor in de auto, met logo.",
    levertijd: 10,
  },
};

/** Variant id for a product + size, stable across views. */
export function variantId(productKey: string, maat: string): string {
  const p = PRODUCTEN[productKey];
  const idx = (p?.maten ?? []).indexOf(maat);
  return ID(Number(p?.id.slice(-2) ?? 0) * 100 + Math.max(0, idx) + 1, "6");
}

export const ADRESSEN = [
  {
    id: ID(1, "7"),
    label: "Hoofdkantoor Zwolle",
    recipient: "Voorbeeldbedrijf",
    street: "Stationsweg 12",
    postal_code: "8011 CZ",
    city: "Zwolle",
    country: "Nederland",
    is_default: true,
    contact_name: "Mark Jansen",
    phone: "038 123 45 67",
    instructions: null as string | null,
    archived_at: null as string | null,
  },
  {
    id: ID(2, "7"),
    label: "Werkplaats Meppel",
    recipient: "Voorbeeldbedrijf Werkplaats",
    street: "Industrieweg 4",
    postal_code: "7944 HT",
    city: "Meppel",
    country: "Nederland",
    is_default: false,
    contact_name: "Sanne Visser",
    phone: "0522 12 34 56",
    instructions: "Achterom, bij de werkplaats aanbellen." as string | null,
    archived_at: null as string | null,
  },
];

/** Fixed "today" for screenshots so dates never shift between captures. */
export const VANDAAG = "2026-11-04T10:00:00.000Z";
export const ORDERNUMMER = (n: number) => `VB-2026-${String(n).padStart(5, "0")}`;
