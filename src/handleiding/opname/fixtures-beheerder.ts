/**
 * Example data for the manager screenshots, all drawn from voorbeeldbedrijf.ts.
 * The story: Voorbeeldbedrijf pays in euro, Monteurs have € 500 per year and
 * a maximum of 1 Softshell jas and 3 Polo's per year; Jan already ordered a
 * jas, Lotte is new and has no sizes yet, one order and one budget request
 * wait for approval.
 */
import type { PersoneelData, PPerson, PRole } from "@/lib/personeel/data";
import type { PersonAllowance } from "@/lib/allowance";
import type { OrderingSettings } from "@/lib/ordering";
import type { OverviewData, OrderRow } from "@/lib/orders/overview";
import { EMPTY_QUERY, type OrderQuery } from "@/lib/orders/filters";
import type { ApprovalOrder, ApprovalRequest } from "@/app/(app)/approvals/approvals-list";
import type { CompanyAddress } from "@/lib/address-actions";
import type { CompanyGeneral } from "@/components/settings/general-settings";
import type { BrandingValues } from "@/components/settings/branding-editor";
import type { StartPageValues } from "@/components/settings/start-page-editor";
import type { SettingsHistoryEntry } from "@/lib/settings/actions";
import type { OrderPrefs } from "@/lib/company-prefs";
import type { Perms } from "@/components/personeel/helpers";
import {
  ADRESSEN,
  BEDRIJF,
  CATEGORIEEN,
  FUNCTIES,
  MENSEN,
  ORDERNUMMER,
  PRODUCTEN,
  VANDAAG,
  variantId,
} from "./voorbeeldbedrijf";

export const PERMS_ALLES: Perms = { view: true, invite: true, update: true, remove: true, roles: true, settings: true };

export const SETTINGS_EURO: OrderingSettings = {
  payment: "euro",
  creditRate: 1,
  capsEnabled: true,
  uncapped: "free",
  showPriceWithCaps: true,
  approvalOver: 250,
};

const MAAT_SET = "00000008-0000-4000-8000-000000000001";
const SCHOEN_SET = "00000008-0000-4000-8000-000000000002";

const MEDEWERKER_RECHTEN = ["products.view", "orders.create", "orders.view_own", "orders.cancel"];
const LEIDING_RECHTEN = [...MEDEWERKER_RECHTEN, "orders.view_all", "orders.approve", "users.view"];
const ALLE_RECHTEN = [
  ...LEIDING_RECHTEN,
  "orders.order_for_others",
  "users.invite",
  "users.update",
  "users.remove",
  "roles.manage",
  "settings.manage",
];

export const ROLLEN: PRole[] = [
  {
    id: FUNCTIES.monteur.id,
    name: "Monteur",
    description: "Werkplaats; bestelt zelf werkkleding.",
    is_system: false,
    requires_order_approval: false,
    welcome_amount: 150,
    permissions: MEDEWERKER_RECHTEN,
  },
  {
    id: FUNCTIES.receptie.id,
    name: "Receptie",
    description: "Balie en showroom.",
    is_system: false,
    requires_order_approval: true,
    welcome_amount: null,
    permissions: MEDEWERKER_RECHTEN,
  },
  {
    id: FUNCTIES.leidinggevende.id,
    name: "Leidinggevende",
    description: "Keurt bestellingen van het team goed.",
    is_system: false,
    requires_order_approval: false,
    welcome_amount: null,
    permissions: LEIDING_RECHTEN,
  },
  {
    id: FUNCTIES.beheerder.id,
    name: "Beheerder",
    description: "Beheert personeel, functies en instellingen.",
    is_system: true,
    requires_order_approval: false,
    welcome_amount: null,
    permissions: ALLE_RECHTEN,
  },
];

const persoon = (
  m: { id: string; full_name: string; email: string; functie: { id: string } },
  extra: Partial<PPerson> = {},
): PPerson => ({
  id: m.id,
  full_name: m.full_name,
  email: m.email,
  status: "active",
  role_id: m.functie.id,
  sizes: { [MAAT_SET]: "L", [SCHOEN_SET]: "43" },
  created_at: "2026-02-10T09:00:00.000Z",
  last_order_at: null,
  order_count: 0,
  ...extra,
});

export const MENSEN_LIJST: PPerson[] = [
  persoon(MENSEN.jan, { last_order_at: "2026-10-27T10:12:00.000Z", order_count: 3 }),
  persoon(MENSEN.fatima, { sizes: { [MAAT_SET]: "M", [SCHOEN_SET]: "39" }, last_order_at: "2026-09-14T08:40:00.000Z", order_count: 2 }),
  persoon(MENSEN.pieter, { sizes: { [MAAT_SET]: "XL" }, last_order_at: "2026-06-02T13:05:00.000Z", order_count: 1 }),
  persoon(MENSEN.sanne, { last_order_at: "2026-10-20T15:30:00.000Z", order_count: 4 }),
  persoon(MENSEN.mark, { sizes: { [MAAT_SET]: "L" }, last_order_at: "2026-03-18T09:00:00.000Z", order_count: 1 }),
  persoon(MENSEN.lotte, { sizes: null, created_at: "2026-11-02T08:00:00.000Z" }),
];

function toelage(used: number, jasUsed: number, poloUsed: number, roleId: string): PersonAllowance {
  const budget = roleId === FUNCTIES.monteur.id || roleId === FUNCTIES.receptie.id ? 500 : 750;
  const caps: PersonAllowance["caps"] =
    roleId === FUNCTIES.monteur.id
      ? {
          [PRODUCTEN.jas!.id]: { max: 1, used: jasUsed, remaining: 1 - jasUsed, period: "yearly", source: "role" },
          [PRODUCTEN.polo!.id]: { max: 3, used: poloUsed, remaining: 3 - poloUsed, period: "yearly", source: "role" },
        }
      : {};
  return {
    payment: "euro",
    budget: {
      base: budget,
      extra: 0,
      total: budget,
      used,
      remaining: budget - used,
      period: "yearly",
      source: "role",
      resetsAt: "2027-01-01T00:00:00.000Z",
    },
    capsEnabled: true,
    uncapped: "free",
    caps,
  };
}

export const PERSONEEL: PersoneelData = {
  companyId: BEDRIJF.id,
  companyName: BEDRIJF.name,
  settings: SETTINGS_EURO,
  roles: ROLLEN,
  people: MENSEN_LIJST,
  sizeSets: [
    {
      id: MAAT_SET,
      name: "Kledingmaat",
      values: ["S", "M", "L", "XL", "XXL"].map((v, i) => ({ id: `${MAAT_SET}-${i}`, value: v, label: null, sort_order: i })),
    },
    {
      id: SCHOEN_SET,
      name: "Schoenmaat",
      values: ["39", "40", "41", "42", "43", "44", "45", "46"].map((v, i) => ({ id: `${SCHOEN_SET}-${i}`, value: v, label: null, sort_order: i })),
    },
  ],
  budgets: [
    { id: "b1", scope: "role", target_id: FUNCTIES.monteur.id, amount: 500, period: "yearly", kind: "euro" },
    { id: "b2", scope: "role", target_id: FUNCTIES.receptie.id, amount: 500, period: "yearly", kind: "euro" },
    { id: "b3", scope: "role", target_id: FUNCTIES.leidinggevende.id, amount: 750, period: "yearly", kind: "euro" },
    { id: "b4", scope: "role", target_id: FUNCTIES.beheerder.id, amount: 750, period: "yearly", kind: "euro" },
  ],
  allotments: [
    { id: "a1", scope: "role", target_id: FUNCTIES.monteur.id, product_id: PRODUCTEN.jas!.id, max_quantity: 1, period: "yearly" },
    { id: "a2", scope: "role", target_id: FUNCTIES.monteur.id, product_id: PRODUCTEN.polo!.id, max_quantity: 3, period: "yearly" },
  ],
  products: Object.values(PRODUCTEN).map((p) => ({
    id: p.id,
    name: p.name,
    status: "active",
    base_price: p.euro,
    credit_cost: null,
    credit_cost_manual: false,
    category_id: p.categorie.id,
    variants: (p.maten ?? []).map((m) => ({
      id: variantId(Object.keys(PRODUCTEN).find((k) => PRODUCTEN[k] === p)!, m),
      label: p.kleur ? `Maat: ${m}, Kleur: ${p.kleur}` : `Maat: ${m}`,
      price_override: null,
      credit_cost: null,
    })),
  })),
  categories: Object.values(CATEGORIEEN),
  visibility: { [CATEGORIEEN.reclame.id]: [FUNCTIES.leidinggevende.id, FUNCTIES.beheerder.id] },
  allowances: {
    [MENSEN.jan.id]: toelage(99, 1, 0, FUNCTIES.monteur.id),
    [MENSEN.fatima.id]: toelage(134, 1, 1, FUNCTIES.monteur.id),
    [MENSEN.pieter.id]: toelage(35, 0, 0, FUNCTIES.receptie.id),
    [MENSEN.sanne.id]: toelage(420, 0, 0, FUNCTIES.leidinggevende.id),
    [MENSEN.mark.id]: toelage(59, 0, 0, FUNCTIES.beheerder.id),
    [MENSEN.lotte.id]: toelage(0, 0, 0, FUNCTIES.monteur.id),
  },
  pendingRequests: 1,
  roleProducts: [
    { role_id: FUNCTIES.monteur.id, product_id: PRODUCTEN.jas!.id, kind: "starterspakket", quantity: 1, sort_order: 0 },
    { role_id: FUNCTIES.monteur.id, product_id: PRODUCTEN.polo!.id, kind: "starterspakket", quantity: 3, sort_order: 1 },
    { role_id: FUNCTIES.monteur.id, product_id: PRODUCTEN.broek!.id, kind: "starterspakket", quantity: 2, sort_order: 2 },
    { role_id: FUNCTIES.monteur.id, product_id: PRODUCTEN.schoen!.id, kind: "aanbevolen", quantity: 1, sort_order: 3 },
  ],
};

/** The same company paying in credits (for the credit screenshots). */
export const PERSONEEL_CREDITS: PersoneelData = {
  ...PERSONEEL,
  settings: { ...SETTINGS_EURO, payment: "credits", creditRate: 5, approvalOver: 50 },
  budgets: PERSONEEL.budgets.map((b) => ({ ...b, amount: b.amount / 5, kind: "credits" })),
  products: PERSONEEL.products.map((p) => ({ ...p, credit_cost: Math.ceil((p.base_price ?? 0) / 5) })),
};

// ---------------------------------------------------------------------------
// Orders overview

const regel = (key: string, qty: number, maat?: string) => {
  const p = PRODUCTEN[key]!;
  return {
    product_name: p.name,
    variant_label: maat ? (p.kleur ? `Maat: ${maat}, Kleur: ${p.kleur}` : `Maat: ${maat}`) : null,
    quantity: qty,
  };
};

function order(
  n: number,
  wie: { id: string; full_name: string; functie: { name: string } },
  status: string,
  created: string,
  items: { product_name: string; variant_label: string | null; quantity: number }[],
  total: number,
  extra: Partial<OrderRow> = {},
): OrderRow {
  return {
    id: `0000000a-0000-4000-8000-${String(n).padStart(12, "0")}`,
    order_number: ORDERNUMMER(n),
    status,
    total,
    credit_total: 0,
    created_at: created,
    ordered_by: wie.id,
    name: wie.full_name,
    role_name: wie.functie.name,
    company: null,
    address: `${ADRESSEN[0]!.street}, ${ADRESSEN[0]!.city}`,
    custom_address: false,
    is_request: false,
    has_note: false,
    reference: null,
    cost_center: null,
    items,
    quantity: items.reduce((s, i) => s + i.quantity, 0),
    ...extra,
  };
}

export const BESTELLINGEN: OrderRow[] = [
  order(128, MENSEN.fatima, "pending_approval", "2026-11-03T14:12:00.000Z", [regel("polo", 2, "M"), regel("jas", 1, "M")], 169, {
    is_request: true,
    has_note: true,
  }),
  order(127, MENSEN.jan, "in_production", "2026-10-27T10:12:00.000Z", [regel("jas", 1, "L")], 99),
  order(126, MENSEN.sanne, "in_production", "2026-10-20T15:30:00.000Z", [regel("vlag", 2, "80 × 200 cm")], 400, {
    address: `${ADRESSEN[1]!.street}, ${ADRESSEN[1]!.city}`,
    reference: "PO-2026-0412",
  }),
  order(125, MENSEN.pieter, "shipped", "2026-10-14T09:02:00.000Z", [regel("polo", 1, "XL")], 35),
  order(124, MENSEN.fatima, "delivered", "2026-09-14T08:40:00.000Z", [regel("broek", 1, "48"), regel("polo", 1, "M")], 94),
  order(123, MENSEN.jan, "delivered", "2026-08-05T11:20:00.000Z", [regel("schoen", 1, "43")], 89),
  order(122, MENSEN.sanne, "delivered", "2026-07-22T13:45:00.000Z", [regel("geurhanger", 50)], 125),
  order(121, MENSEN.jan, "rejected", "2026-06-11T09:30:00.000Z", [regel("jas", 1, "L")], 99, { is_request: true }),
];

export const BESTELLINGEN_QUERY: OrderQuery = { ...EMPTY_QUERY };

export const BESTELLINGEN_OVERZICHT: OverviewData = {
  scope: "company",
  companyId: BEDRIJF.id,
  range: { label: "Dit jaar", prevLabel: "dezelfde periode vorig jaar", from: "2026-01-01T00:00:00.000Z", to: "2027-01-01T00:00:00.000Z" },
  settings: SETTINGS_EURO,
  display: "euro",
  summary: {
    orders: 8,
    activeOrders: 7,
    value: 1011,
    credits: 0,
    items: 61,
    orderers: 4,
    pending: 1,
    pendingOutside: 0,
    statusCounts: { pending_approval: 1, in_production: 2, shipped: 1, delivered: 3, rejected: 1 },
  },
  previous: { orders: 6, value: 820, credits: 0 },
  rows: BESTELLINGEN,
  total: BESTELLINGEN.length,
  people: [],
  products: [],
  headcount: 6,
  options: {
    people: MENSEN_LIJST.map((p) => ({ id: p.id, name: p.full_name!, hint: p.email ?? undefined })),
    roles: ROLLEN.map((r) => ({ id: r.id, name: r.name })),
    products: Object.values(PRODUCTEN).map((p) => ({ id: p.id, name: p.name })),
    categories: Object.values(CATEGORIEEN),
    companies: [],
    addresses: ADRESSEN.map((a) => `${a.street}, ${a.city}`),
    hasCustom: false,
    approvers: [{ id: MENSEN.sanne.id, name: MENSEN.sanne.full_name }],
  },
  savedViews: [{ id: "v1", name: "Jassen dit jaar", query: `?product=${PRODUCTEN.jas!.id}` }],
};

export const BESTELLINGEN_PER_MEDEWERKER: OverviewData = {
  ...BESTELLINGEN_OVERZICHT,
  rows: [],
  total: 0,
  people: [
    { id: MENSEN.sanne.id, name: MENSEN.sanne.full_name, email: MENSEN.sanne.email, role_name: "Leidinggevende", company: null, active: true, orders: 2, items: 52, value: 525, credits: 0, last_at: "2026-10-20T15:30:00.000Z", lines: [{ product: "Geurhanger", variant: null, qty: 50 }, { product: "Bannervlag", variant: "Maat: 80 × 200 cm", qty: 2 }], budget: { used: 420, total: 750 } },
    { id: MENSEN.fatima.id, name: MENSEN.fatima.full_name, email: MENSEN.fatima.email, role_name: "Monteur", company: null, active: true, orders: 2, items: 5, value: 263, credits: 0, last_at: "2026-11-03T14:12:00.000Z", lines: [{ product: "Polo", variant: "Maat: M, Kleur: Navy", qty: 3 }, { product: "Softshell jas", variant: "Maat: M, Kleur: Navy", qty: 1 }, { product: "Werkbroek", variant: "Maat: 48, Kleur: Antraciet", qty: 1 }], budget: { used: 134, total: 500 } },
    { id: MENSEN.jan.id, name: MENSEN.jan.full_name, email: MENSEN.jan.email, role_name: "Monteur", company: null, active: true, orders: 2, items: 2, value: 188, credits: 0, last_at: "2026-10-27T10:12:00.000Z", lines: [{ product: "Softshell jas", variant: "Maat: L, Kleur: Navy", qty: 1 }, { product: "Veiligheidsschoenen", variant: "Maat: 43", qty: 1 }], budget: { used: 99, total: 500 } },
    { id: MENSEN.pieter.id, name: MENSEN.pieter.full_name, email: MENSEN.pieter.email, role_name: "Receptie", company: null, active: true, orders: 1, items: 1, value: 35, credits: 0, last_at: "2026-10-14T09:02:00.000Z", lines: [{ product: "Polo", variant: "Maat: XL, Kleur: Navy", qty: 1 }], budget: { used: 35, total: 500 } },
    { id: MENSEN.mark.id, name: MENSEN.mark.full_name, email: MENSEN.mark.email, role_name: "Beheerder", company: null, active: true, orders: 0, items: 0, value: 0, credits: 0, last_at: null, lines: [], budget: { used: 59, total: 750 } },
    { id: MENSEN.lotte.id, name: MENSEN.lotte.full_name, email: MENSEN.lotte.email, role_name: "Monteur", company: null, active: true, orders: 0, items: 0, value: 0, credits: 0, last_at: null, lines: [], budget: { used: 0, total: 500 } },
  ],
};

export const BESTELLINGEN_PER_PRODUCT: OverviewData = {
  ...BESTELLINGEN_OVERZICHT,
  rows: [],
  total: 0,
  products: [
    { key: PRODUCTEN.geurhanger!.id, product_id: PRODUCTEN.geurhanger!.id, name: "Geurhanger", quantity: 50, value: 125, credits: 0, buyers: 1, variants: [{ label: null, quantity: 50, buyers: [{ id: MENSEN.sanne.id, name: MENSEN.sanne.full_name, qty: 50 }] }] },
    { key: PRODUCTEN.polo!.id, product_id: PRODUCTEN.polo!.id, name: "Polo", quantity: 4, value: 140, credits: 0, buyers: 2, variants: [
      { label: "Maat: M, Kleur: Navy", quantity: 3, buyers: [{ id: MENSEN.fatima.id, name: MENSEN.fatima.full_name, qty: 3 }] },
      { label: "Maat: XL, Kleur: Navy", quantity: 1, buyers: [{ id: MENSEN.pieter.id, name: MENSEN.pieter.full_name, qty: 1 }] },
    ] },
    { key: PRODUCTEN.jas!.id, product_id: PRODUCTEN.jas!.id, name: "Softshell jas", quantity: 2, value: 198, credits: 0, buyers: 2, variants: [
      { label: "Maat: L, Kleur: Navy", quantity: 1, buyers: [{ id: MENSEN.jan.id, name: MENSEN.jan.full_name, qty: 1 }] },
      { label: "Maat: M, Kleur: Navy", quantity: 1, buyers: [{ id: MENSEN.fatima.id, name: MENSEN.fatima.full_name, qty: 1 }] },
    ] },
    { key: PRODUCTEN.vlag!.id, product_id: PRODUCTEN.vlag!.id, name: "Bannervlag", quantity: 2, value: 400, credits: 0, buyers: 1, variants: [{ label: "Maat: 80 × 200 cm", quantity: 2, buyers: [{ id: MENSEN.sanne.id, name: MENSEN.sanne.full_name, qty: 2 }] }] },
    { key: PRODUCTEN.broek!.id, product_id: PRODUCTEN.broek!.id, name: "Werkbroek", quantity: 1, value: 59, credits: 0, buyers: 1, variants: [{ label: "Maat: 48, Kleur: Antraciet", quantity: 1, buyers: [{ id: MENSEN.fatima.id, name: MENSEN.fatima.full_name, qty: 1 }] }] },
    { key: PRODUCTEN.schoen!.id, product_id: PRODUCTEN.schoen!.id, name: "Veiligheidsschoenen", quantity: 1, value: 89, credits: 0, buyers: 1, variants: [{ label: "Maat: 43", quantity: 1, buyers: [{ id: MENSEN.jan.id, name: MENSEN.jan.full_name, qty: 1 }] }] },
  ],
};

// ---------------------------------------------------------------------------
// Approvals

export const GOEDKEURINGEN_BESTELLINGEN: ApprovalOrder[] = [
  {
    id: BESTELLINGEN[0]!.id,
    order_number: ORDERNUMMER(128),
    name: MENSEN.fatima.full_name,
    total: 169,
    credit_total: 0,
    created_at: "2026-11-03T14:12:00.000Z",
    is_request: true,
    request_reason: "Maximum overschreden: Softshell jas (2 van 1 per jaar). Mijn jas is gescheurd bij een reparatie.",
    items: [regel("polo", 2, "M"), regel("jas", 1, "M")],
  },
];

export const GOEDKEURINGEN_AANVRAGEN: ApprovalRequest[] = [
  {
    id: "00000009-0000-4000-8000-000000000001",
    name: MENSEN.jan.full_name,
    amount: 150,
    unit: "euro",
    reason: "Nieuwe werkzaamheden in de spuiterij, extra overall nodig.",
    created_at: "2026-11-02T09:15:00.000Z",
    own: false,
  },
];

// ---------------------------------------------------------------------------
// Settings

export const BEDRIJF_ALGEMEEN: CompanyGeneral = {
  id: BEDRIJF.id,
  name: BEDRIJF.name,
  short_name: BEDRIJF.short_name,
  contact_name: MENSEN.mark.full_name,
  contact_email: MENSEN.mark.email,
  contact_phone: "038 123 45 67",
  alvasi_contact_name: "Anne Bakker",
  alvasi_contact_email: "anne@alvasi.nl",
  alvasi_contact_phone: "0522 24 68 10",
};

export const BESTELVOORKEUREN: OrderPrefs = {
  reference: "ask",
  referenceLabel: "PO-nummer",
  costCenter: "off",
  costCenters: [],
};

export const HUISSTIJL: BrandingValues = {
  logo_url: BEDRIJF.logo_url,
  logo_icon_url: BEDRIJF.logo_icon_url,
  primary_color: BEDRIJF.primary_color,
  secondary_color: BEDRIJF.secondary_color,
};

export const STARTPAGINA: StartPageValues = {
  welcome_text: "Bestel hier je werkkleding en het promotiemateriaal van Voorbeeldbedrijf.",
  announcement_text: "Bestel je winterjas vóór 1 december, dan heb je hem voor de feestdagen.",
  announcement_from: "2026-11-01",
  announcement_until: "2026-11-30",
};

export const SFEERBEELDEN: { id: string; url: string }[] = [
  { id: "m1", url: "/handleiding/voorbeeld/vlag.png" },
  { id: "m2", url: "/handleiding/voorbeeld/jas.png" },
];

export const LEVERADRESSEN: CompanyAddress[] = ADRESSEN.map((a, i) => ({
  ...a,
  company_id: BEDRIJF.id,
  sort_order: i,
}));

export const WIJZIGINGEN: SettingsHistoryEntry[] = [
  { id: "w1", actor_name: MENSEN.mark.full_name, summary: "Huisstijl bijgewerkt: hoofdkleur #1F2A44.", target_type: "settings", created_at: "2026-11-03T10:20:00.000Z" },
  { id: "w2", actor_name: MENSEN.mark.full_name, summary: "Leveradres Werkplaats Meppel toegevoegd.", target_type: "address", created_at: "2026-10-30T09:05:00.000Z" },
  { id: "w3", actor_name: MENSEN.sanne.full_name, summary: "Bestelvoorkeuren: bestelreferentie op \"vragen\" (PO-nummer).", target_type: "settings", created_at: "2026-10-28T16:40:00.000Z" },
];

export { VANDAAG };
