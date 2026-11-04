/**
 * Fixture data for the employee views: Jan de Vries (Monteur) at
 * Voorbeeldbedrijf, with a euro budget, two maxima and some order history.
 */
import type { PersonAllowance } from "@/lib/allowance";
import type { CartEvaluation, StoredCartItem } from "@/lib/cart/types";
import type { OrderingSettings } from "@/lib/ordering";
import type { OverviewData, OrderRow } from "@/lib/orders/overview";
import type { ShopData, ShopProduct, SizeChart } from "@/lib/shop";
import type { DeliveryAddress } from "@/app/(app)/cart/cart-client";
import type { ProfileSizeSet } from "@/app/(app)/profile/profile-blocks";
import {
  ADRESSEN,
  CATEGORIEEN,
  MENSEN,
  ORDERNUMMER,
  PRODUCTEN,
  VANDAAG,
  variantId,
  type VoorbeeldProduct,
} from "./voorbeeldbedrijf";

export const INSTELLINGEN: OrderingSettings = {
  payment: "euro",
  creditRate: 1,
  capsEnabled: true,
  uncapped: "free",
  showPriceWithCaps: false,
  approvalOver: null,
};

export const KLEDING_MAATTABEL: SizeChart = {
  columns: ["Borstomvang (cm)", "Lengte (cm)"],
  rows: [
    { size: "S", values: ["88–96", "68"] },
    { size: "M", values: ["96–104", "70"] },
    { size: "L", values: ["104–112", "72"] },
    { size: "XL", values: ["112–120", "74"] },
    { size: "XXL", values: ["120–128", "76"] },
  ],
  note: "Meet over een shirt heen. Twijfel je? Kies de grotere maat.",
};

export const TOEGESTAAN: PersonAllowance = {
  payment: "euro",
  budget: {
    base: 500,
    extra: 0,
    total: 500,
    used: 99,
    remaining: 401,
    period: "yearly",
    source: "role",
    resetsAt: "2027-01-01T00:00:00.000Z",
  },
  capsEnabled: true,
  uncapped: "free",
  caps: {
    [PRODUCTEN.polo!.id]: { max: 3, used: 1, remaining: 2, period: "yearly", source: "role" },
    [PRODUCTEN.jas!.id]: { max: 1, used: 0, remaining: 1, period: "yearly", source: "role" },
  },
};

/** Jan's own sizes: L for clothing, 50 for trousers, 43 for shoes. */
export const MIJN_MATEN = ["L", "50", "43"];

function label(p: VoorbeeldProduct, maat: string): Record<string, unknown> {
  const attrs: Record<string, unknown> = { Maat: maat };
  if (p.kleur) attrs.Kleur = p.kleur;
  return attrs;
}

function product(
  key: string,
  extra: Partial<ShopProduct> = {},
): ShopProduct {
  const p = PRODUCTEN[key]!;
  const maten = p.maten ?? [];
  const mijn = maten.find((m) => MIJN_MATEN.includes(m)) ?? null;
  const variants = maten.map((m) => ({
    id: variantId(key, m),
    attributes: label(p, m),
    euro: p.euro,
    credits: p.euro,
  }));
  return {
    id: p.id,
    name: p.name,
    description: p.beschrijving,
    category_id: p.categorie.id,
    category_name: p.categorie.name,
    images: [{ url: p.foto, is_primary: true }],
    euro: p.euro,
    credits: p.euro,
    variants,
    cap: TOEGESTAAN.caps[p.id] ?? null,
    sizeKey: maten.length ? "Maat" : null,
    colorKey: p.kleur ? "Kleur" : null,
    sizes: maten,
    colors: p.kleur ? [p.kleur] : [],
    myVariantId:
      variants.length === 1 ? variants[0]!.id : mijn ? variantId(key, mijn) : null,
    mySize: maten.length > 1 ? mijn : null,
    isNew: false,
    leadTimeDays: p.levertijd,
    requiresProof: false,
    needsApproval: false,
    maxPerOrder: null,
    favorite: false,
    lastOrdered: null,
    roleKind: null,
    kitQuantity: null,
    sizeChart: p.categorie.id === CATEGORIEEN.kleding.id ? KLEDING_MAATTABEL : null,
    ...extra,
  };
}

/** The shop as Jan sees it after a few orders: starter kit, favourites, history. */
export function winkelData(opties: { kaal?: boolean; geenMaten?: boolean } = {}): ShopData {
  const kaal = !!opties.kaal;
  const geenMaten = !!opties.geenMaten;
  const products: ShopProduct[] = [
    product("jas", kaal ? {} : { roleKind: "starterspakket", kitQuantity: 1, favorite: true }),
    product("polo", kaal ? {} : {
      roleKind: "starterspakket",
      kitQuantity: 2,
      lastOrdered: { at: "2026-09-12T08:30:00.000Z", quantity: 1, variantId: variantId("polo", "L"), variantLabel: "Maat: L, Kleur: Navy" },
    }),
    product("broek", kaal ? {} : { roleKind: "aanbevolen" }),
    product("schoen", kaal ? {} : { isNew: true }),
    product("vlag", { requiresProof: true, needsApproval: true }),
    product("geurhanger", kaal ? {} : {
      lastOrdered: { at: "2026-08-02T14:10:00.000Z", quantity: 4, variantId: null, variantLabel: null },
    }),
  ];
  if (geenMaten)
    for (const p of products) {
      p.mySize = null;
      p.myVariantId = p.variants.length === 1 ? p.variants[0]!.id : null;
    }
  return {
    settings: INSTELLINGEN,
    allowance: TOEGESTAAN,
    display: "euro",
    products,
    categories: Object.values(CATEGORIEEN),
    preferredSizes: geenMaten ? [] : MIJN_MATEN,
    missingSizes: geenMaten,
    orderCount: 3,
  };
}

/** Cart lines for the drawer and checkout views. */
export const WAGEN_REGELS: StoredCartItem[] = [
  {
    productId: PRODUCTEN.jas!.id,
    variantId: variantId("jas", "L"),
    name: PRODUCTEN.jas!.name,
    variantLabel: "Maat: L, Kleur: Navy",
    unitPrice: 99,
    unitCredits: 99,
    image: PRODUCTEN.jas!.foto,
    qty: 1,
  },
  {
    productId: PRODUCTEN.polo!.id,
    variantId: variantId("polo", "M"),
    name: PRODUCTEN.polo!.name,
    variantLabel: "Maat: M, Kleur: Navy",
    unitPrice: 35,
    unitCredits: 35,
    image: PRODUCTEN.polo!.foto,
    qty: 2,
  },
];

export const WAGEN_TE_VEEL: StoredCartItem[] = [
  { ...WAGEN_REGELS[0]!, qty: 6 },
];

export function wagenOpslag(items: StoredCartItem[]): Record<string, string> {
  return { "alvasi-cart-opname": JSON.stringify({ items, saved: [], updatedAt: VANDAAG }) };
}

function opties(key: string) {
  const p = PRODUCTEN[key]!;
  return (p.maten ?? []).map((m) => ({
    id: variantId(key, m),
    label: p.kleur ? `${m} · ${p.kleur}` : m,
    mine: MIJN_MATEN.includes(m),
    euro: p.euro,
    credits: p.euro,
  }));
}

/** Server verdict on WAGEN_REGELS: fits the budget, no approval needed. */
export const CONTROLE_OK: CartEvaluation = {
  ok: true,
  forName: null,
  forRole: null,
  payment: "euro",
  display: "euro",
  lines: [
    {
      productId: PRODUCTEN.jas!.id,
      variantId: variantId("jas", "L"),
      available: true,
      name: PRODUCTEN.jas!.name,
      variantLabel: "L · Navy",
      image: PRODUCTEN.jas!.foto,
      unitPrice: 99,
      unitCredits: 99,
      priceChanged: null,
      maxPerOrder: null,
      cap: { max: 1, remaining: 0, period: "yearly", over: false },
      options: opties("jas"),
      message: null,
      tone: null,
    },
    {
      productId: PRODUCTEN.polo!.id,
      variantId: variantId("polo", "M"),
      available: true,
      name: PRODUCTEN.polo!.name,
      variantLabel: "M · Navy",
      image: PRODUCTEN.polo!.foto,
      unitPrice: 35,
      unitCredits: 35,
      priceChanged: null,
      maxPerOrder: null,
      cap: { max: 3, remaining: 0, period: "yearly", over: false },
      options: opties("polo"),
      message: null,
      tone: null,
    },
  ],
  totals: { euro: 169, credits: 169, items: 3 },
  budget: { total: 500, remaining: 401, after: 232, period: "yearly" },
  approval: { required: false, reasons: [], approvers: [MENSEN.sanne.full_name] },
  reasonRequired: false,
  blocked: null,
};

/** Server verdict on WAGEN_TE_VEEL: over budget and over the maximum, becomes a request. */
export const CONTROLE_AANVRAAG: CartEvaluation = {
  ...CONTROLE_OK,
  lines: [
    {
      ...CONTROLE_OK.lines[0]!,
      cap: { max: 1, remaining: -5, period: "yearly", over: true },
      message: "Je bestelt er 6, je hebt er nog 1 van 1 dit jaar: dit wordt een aanvraag.",
      tone: "warn",
    },
  ],
  totals: { euro: 594, credits: 594, items: 6 },
  budget: { total: 500, remaining: 401, after: -193, period: "yearly" },
  approval: {
    required: true,
    reasons: ["Boven je budget", `Boven je maximum voor ${PRODUCTEN.jas!.name}`],
    approvers: [MENSEN.sanne.full_name],
  },
  reasonRequired: true,
};

export const LEVERADRESSEN: DeliveryAddress[] = ADRESSEN.map((a) => ({
  id: a.id,
  label: a.label,
  recipient: a.recipient,
  street: a.street,
  postal_code: a.postal_code,
  city: a.city,
  country: a.country,
  is_default: a.is_default,
}));

function rij(
  n: number,
  status: string,
  daysAgo: number,
  items: { product_name: string; variant_label: string | null; quantity: number }[],
  total: number,
  extra: Partial<OrderRow> = {},
): OrderRow {
  const at = new Date(new Date(VANDAAG).getTime() - daysAgo * 86400000).toISOString();
  return {
    id: `0000000b-0000-4000-8000-${String(n).padStart(12, "0")}`,
    order_number: ORDERNUMMER(n),
    status,
    total,
    credit_total: total,
    created_at: at,
    ordered_by: MENSEN.jan.id,
    name: MENSEN.jan.full_name,
    role_name: MENSEN.jan.functie.name,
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

/** Jan's own orders this year. */
export function bestellingenData(): OverviewData {
  const rows = [
    rij(12, "pending_approval", 1, [{ product_name: "Polo", variant_label: "Maat: L, Kleur: Navy", quantity: 3 }], 105, { is_request: true }),
    rij(11, "in_production", 6, [{ product_name: "Softshell jas", variant_label: "Maat: L, Kleur: Navy", quantity: 1 }], 99),
    rij(9, "shipped", 20, [{ product_name: "Veiligheidsschoenen", variant_label: "Maat: 43", quantity: 1 }], 89),
    rij(7, "rejected", 41, [{ product_name: "Bannervlag", variant_label: "Maat: 80 × 200 cm", quantity: 1 }], 200),
    rij(5, "delivered", 53, [
      { product_name: "Polo", variant_label: "Maat: L, Kleur: Navy", quantity: 1 },
      { product_name: "Geurhanger", variant_label: null, quantity: 4 },
    ], 45),
  ];
  const active = rows.filter((r) => !["rejected", "cancelled"].includes(r.status));
  return {
    scope: "own",
    companyId: null,
    range: { label: "Dit jaar", prevLabel: "dezelfde periode vorig jaar", from: "2026-01-01T00:00:00.000Z", to: "2027-01-01T00:00:00.000Z" },
    settings: INSTELLINGEN,
    display: "euro",
    summary: {
      orders: rows.length,
      activeOrders: active.length,
      value: active.reduce((s, r) => s + r.total, 0),
      credits: active.reduce((s, r) => s + r.total, 0),
      items: active.reduce((s, r) => s + r.quantity, 0),
      orderers: 1,
      pending: 1,
      pendingOutside: 0,
      statusCounts: { pending_approval: 1, in_production: 1, shipped: 1, rejected: 1, delivered: 1 },
    },
    previous: { orders: 3, value: 240, credits: 240 },
    rows,
    total: rows.length,
    people: [],
    products: [],
    headcount: null,
    options: {
      people: [],
      roles: [],
      products: Object.values(PRODUCTEN).map((p) => ({ id: p.id, name: p.name })),
      categories: Object.values(CATEGORIEEN),
      companies: [],
      addresses: [`${ADRESSEN[0]!.street}, ${ADRESSEN[0]!.city}`],
      hasCustom: false,
      approvers: [],
    },
    savedViews: [],
  };
}

export const MAATSYSTEMEN: ProfileSizeSet[] = [
  {
    id: "00000000-0000-4000-8000-00000000c001",
    name: "Kleding",
    values: ["S", "M", "L", "XL", "XXL"].map((v) => ({ value: v, label: v })),
    chart: KLEDING_MAATTABEL,
  },
  {
    id: "00000000-0000-4000-8000-00000000c002",
    name: "Broeken",
    values: ["46", "48", "50", "52", "54", "56"].map((v) => ({ value: v, label: v })),
    chart: null,
  },
  {
    id: "00000000-0000-4000-8000-00000000c003",
    name: "Schoenen",
    values: ["40", "41", "42", "43", "44", "45", "46"].map((v) => ({ value: v, label: v })),
    chart: null,
  },
];

export const MIJN_MATEN_PER_SYSTEEM: Record<string, string> = {
  [MAATSYSTEMEN[0]!.id]: "L",
  [MAATSYSTEMEN[1]!.id]: "50",
  [MAATSYSTEMEN[2]!.id]: "43",
};
