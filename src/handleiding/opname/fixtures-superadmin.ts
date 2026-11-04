/**
 * Example data for the Alvasi (superadmin) capture views, all built from the
 * example company in voorbeeldbedrijf.ts. Dates are fixed so screenshots do
 * not change between captures.
 */
import type { BoardOrder } from "@/app/(superadmin)/admin/orders/production-board";
import type { DetailEvent, DetailOrder, DetailProof, DetailSync } from "@/app/(superadmin)/admin/orders/[id]/order-detail-view";
import type { OverviewNotif, OverviewOrder } from "@/app/(superadmin)/admin/overview-view";
import type { CompanyRow } from "@/app/(superadmin)/admin/companies/companies-table";
import type { CatalogProduct } from "@/app/(superadmin)/admin/catalog/catalog-grid";
import type { EditorAxis, EditorProduct } from "@/app/(superadmin)/admin/catalog/[id]/product-detail-view";
import type { CategoryRow } from "@/app/(superadmin)/admin/config/categories/categories-table";
import type { CategoryAxis, CategoryDetail } from "@/app/(superadmin)/admin/config/categories/[id]/category-detail-view";
import type { SizeChartInput } from "@/lib/size-chart-actions";
import {
  ADRESSEN,
  BEDRIJF,
  BROEKMATEN,
  CATEGORIEEN,
  FOTO,
  MATEN,
  MENSEN,
  ORDERNUMMER,
  PRODUCTEN,
  VANDAAG,
} from "./voorbeeldbedrijf";

const ID = (n: number, kind: string) =>
  `0000000${kind}-0000-4000-8000-${String(n).padStart(12, "0")}`;

/** A second customer, only so lists show more than one row. */
export const TWEEDE_BEDRIJF = {
  id: ID(2, "1"),
  name: "Tweede Voorbeeld B.V.",
  slug: "tweede-voorbeeld",
  logo_url: null,
  primary_color: "#2E7D5B",
  secondary_color: "#F2C200",
};

const dag = (d: number, uur = 9) => {
  const t = new Date(VANDAAG);
  t.setUTCDate(t.getUTCDate() - d);
  t.setUTCHours(uur, 15, 0, 0);
  return t.toISOString();
};

const item = (id: number, key: string, maat: string | null, qty: number, checked = false) => ({
  id: ID(id, "8"),
  product_name: PRODUCTEN[key]!.name,
  variant_label: maat
    ? `Maat: ${maat}${PRODUCTEN[key]!.kleur ? `, Kleur: ${PRODUCTEN[key]!.kleur}` : ""}`
    : null,
  quantity: qty,
  checked,
});

export const BOARD_ORDERS: BoardOrder[] = [
  {
    id: ID(101, "9"),
    order_number: ORDERNUMMER(131),
    status: "pending_approval",
    total: 297,
    created_at: dag(0, 8),
    company: BEDRIJF.name,
    items: [item(1, "jas", "L", 1), item(2, "polo", "M", 2), item(3, "broek", "50", 1)],
  },
  {
    id: ID(102, "9"),
    order_number: ORDERNUMMER(130),
    status: "in_production",
    total: 400,
    created_at: dag(1, 14),
    company: TWEEDE_BEDRIJF.name,
    items: [item(4, "vlag", "80 × 200 cm", 2, true)],
  },
  {
    id: ID(103, "9"),
    order_number: ORDERNUMMER(129),
    status: "in_production",
    total: 188,
    created_at: dag(2, 10),
    company: BEDRIJF.name,
    items: [item(5, "jas", "M", 1, true), item(6, "schoen", "43", 1)],
  },
  {
    id: ID(104, "9"),
    order_number: ORDERNUMMER(128),
    status: "shipped",
    total: 105,
    created_at: dag(5, 11),
    company: BEDRIJF.name,
    items: [item(7, "polo", "L", 3, true)],
  },
  {
    id: ID(105, "9"),
    order_number: ORDERNUMMER(127),
    status: "delivered",
    total: 25,
    created_at: dag(9, 16),
    company: TWEEDE_BEDRIJF.name,
    items: [item(8, "geurhanger", null, 10, true)],
  },
];

export const DETAIL_ORDER: DetailOrder = {
  id: ID(101, "9"),
  order_number: ORDERNUMMER(131),
  status: "pending_approval",
  created_at: dag(0, 8),
  total: 297,
  company_id: BEDRIJF.id,
  companyName: BEDRIJF.name,
  ship_to_name: ADRESSEN[0]!.recipient,
  ship_to_address: ADRESSEN[0]!.street,
  ship_to_postal: ADRESSEN[0]!.postal_code,
  ship_to_city: ADRESSEN[0]!.city,
  items: [
    { product_name: PRODUCTEN.jas!.name, variant_label: "Maat: L, Kleur: Navy", quantity: 1, unit_price: 99, line_total: 99 },
    { product_name: PRODUCTEN.polo!.name, variant_label: "Maat: M, Kleur: Navy", quantity: 2, unit_price: 35, line_total: 70 },
    { product_name: PRODUCTEN.broek!.name, variant_label: "Maat: 50, Kleur: Antraciet", quantity: 1, unit_price: 59, line_total: 59 },
    { product_name: PRODUCTEN.schoen!.name, variant_label: "Maat: 43", quantity: 1, unit_price: 89, line_total: 89 },
  ],
};

export const DETAIL_ORDER_IN_PRODUCTIE: DetailOrder = {
  ...DETAIL_ORDER,
  id: ID(103, "9"),
  order_number: ORDERNUMMER(129),
  status: "in_production",
  created_at: dag(2, 10),
  total: 188,
  items: [
    { product_name: PRODUCTEN.jas!.name, variant_label: "Maat: M, Kleur: Navy", quantity: 1, unit_price: 99, line_total: 99 },
    { product_name: PRODUCTEN.schoen!.name, variant_label: "Maat: 43", quantity: 1, unit_price: 89, line_total: 89 },
  ],
};

export const DETAIL_PROOFS: DetailProof[] = [
  { id: ID(2, "a"), version: 2, file_url: FOTO.jas, status: "pending", created_at: dag(1, 9) },
  { id: ID(1, "a"), version: 1, file_url: FOTO.jas, status: "changes_requested", created_at: dag(2, 12) },
];

export const DETAIL_EVENTS: DetailEvent[] = [
  { id: ID(3, "b"), status: null, note: "Proef v2 toegevoegd", created_at: dag(1, 9) },
  { id: ID(2, "b"), status: "in_production", note: null, created_at: dag(2, 11) },
  { id: ID(1, "b"), status: "pending_approval", note: null, created_at: dag(2, 10) },
];

export const DETAIL_SYNC_OK: DetailSync = {
  status: "success",
  jamespro_project_id: 4812,
  jamespro_task_id: 9177,
  last_error: null,
};

export const DETAIL_SYNC_FOUT: DetailSync = {
  status: "error",
  jamespro_project_id: null,
  jamespro_task_id: null,
  last_error: "Bedrijf is niet gekoppeld aan een JamesPRO-relatie.",
};

export const OVERVIEW_ORDERS: OverviewOrder[] = BOARD_ORDERS.slice(0, 4).map((o) => ({
  id: o.id,
  status: o.status,
  created_at: o.created_at,
  company: { name: o.company ?? "" },
  items: o.items.map((i) => ({ quantity: i.quantity, product_name: i.product_name, variant_label: i.variant_label })),
}));

export const OVERVIEW_NOTIFS: OverviewNotif[] = [
  {
    id: ID(1, "c"),
    title: `Nieuwe aanvraag ${ORDERNUMMER(131)}`,
    body: `${MENSEN.jan.full_name} (${BEDRIJF.name}) bestelde 5 artikelen, wacht op goedkeuring.`,
    type: "order",
    created_at: dag(0, 8),
  },
  {
    id: ID(2, "c"),
    title: `Proef goedgekeurd voor ${ORDERNUMMER(129)}`,
    body: `${MENSEN.mark.full_name} keurde versie 1 goed.`,
    type: "proof",
    created_at: dag(1, 15),
  },
  {
    id: ID(3, "c"),
    title: `Nieuwe bestelling ${ORDERNUMMER(130)}`,
    body: `${TWEEDE_BEDRIJF.name} bestelde 2 artikelen.`,
    type: "order",
    created_at: dag(1, 14),
  },
];

export const COMPANY_ROWS: CompanyRow[] = [
  {
    id: BEDRIJF.id,
    name: BEDRIJF.name,
    slug: BEDRIJF.slug,
    logo_url: BEDRIJF.logo_url,
    primary_color: BEDRIJF.primary_color,
    secondary_color: BEDRIJF.secondary_color,
    productCount: 6,
    userCount: 6,
  },
  {
    id: TWEEDE_BEDRIJF.id,
    name: TWEEDE_BEDRIJF.name,
    slug: TWEEDE_BEDRIJF.slug,
    logo_url: TWEEDE_BEDRIJF.logo_url,
    primary_color: TWEEDE_BEDRIJF.primary_color,
    secondary_color: TWEEDE_BEDRIJF.secondary_color,
    productCount: 2,
    userCount: 3,
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = Object.values(PRODUCTEN).map((p, i) => ({
  id: p.id,
  name: p.name,
  status: i === 5 ? "draft" : "active",
  base_price: p.euro,
  company: { name: BEDRIJF.name },
  category: { name: p.categorie.name },
  images: [{ url: p.foto, is_primary: true }],
}));

/** Option sets (axes) of the example company, as the editor and the category page see them. */
const MAATSET = ID(1, "d");
const KLEURSET = ID(2, "d");
const BROEKSET = ID(3, "d");

const maatWaarden = (set: string, maten: string[]) =>
  maten.map((m, i) => ({ id: `${set.slice(0, -4)}${String(i + 1).padStart(4, "0")}`, value: m, label: null, swatch: null, sort_order: i }));

const KLEUREN = [
  { value: "navy", label: "Navy", swatch: "#1F2A44" },
  { value: "zwart", label: "Zwart", swatch: "#111111" },
  { value: "antraciet", label: "Antraciet", swatch: "#3A3D42" },
].map((k, i) => ({ id: `${KLEURSET.slice(0, -4)}${String(i + 1).padStart(4, "0")}`, ...k, sort_order: i }));

export const EDITOR_AXES: EditorAxis[] = [
  { setId: MAATSET, name: "Kledingmaten", kind: "size", values: maatWaarden(MAATSET, MATEN) },
  { setId: KLEURSET, name: "Kleuren", kind: "color", values: KLEUREN },
];

export const EDITOR_SELECTIONS: Record<string, string[]> = {
  [MAATSET]: EDITOR_AXES[0]!.values.map((v) => v.id),
  [KLEURSET]: [KLEUREN[0]!.id],
};

export const EDITOR_PRODUCT: EditorProduct = {
  id: PRODUCTEN.jas!.id,
  company_id: BEDRIJF.id,
  name: PRODUCTEN.jas!.name,
  category_id: CATEGORIEEN.kleding.id,
  status: "active",
  description: PRODUCTEN.jas!.beschrijving,
  base_price: 99,
  credit_cost: null,
  max_quantity_per_order: 3,
  lead_time_days: 10,
  requires_proof: true,
  requires_approval_override: null,
};

export const EDITOR_IMAGES = [
  { id: ID(1, "e"), url: FOTO.jas, is_primary: true },
  { id: ID(2, "e"), url: FOTO.polo, is_primary: false },
];

export const EDITOR_CATEGORIES = Object.values(CATEGORIEEN).map((c) => ({ id: c.id, name: c.name }));

export const MAATTABEL: SizeChartInput = {
  columns: ["Borstomvang (cm)", "Lengte (cm)"],
  rows: [
    { size: "S", values: ["88–92", "168"] },
    { size: "M", values: ["96–100", "172"] },
    { size: "L", values: ["104–108", "176"] },
    { size: "XL", values: ["112–116", "180"] },
    { size: "XXL", values: ["120–124", "184"] },
  ],
  note: "Valt normaal. Twijfel je? Kies een maat groter.",
};

export const CATEGORY_ROWS: CategoryRow[] = [
  {
    id: CATEGORIEEN.kleding.id,
    name: "Kleding",
    description: "Jassen, polo's, truien en broeken met logo",
    active: true,
    requiresApproval: false,
    requiresProof: true,
    maxQty: 3,
    leadDays: 10,
    axes: ["Kledingmaten", "Kleuren"],
    productCount: 3,
  },
  {
    id: CATEGORIEEN.veiligheid.id,
    name: "Veiligheid",
    description: "Schoenen en beschermingsmiddelen",
    active: true,
    requiresApproval: false,
    requiresProof: false,
    maxQty: 2,
    leadDays: 5,
    axes: ["Schoenmaten"],
    productCount: 1,
  },
  {
    id: CATEGORIEEN.reclame.id,
    name: "Reclame",
    description: "Vlaggen, banners en kleine reclameartikelen",
    active: true,
    requiresApproval: true,
    requiresProof: true,
    maxQty: null,
    leadDays: 15,
    axes: ["Formaten"],
    productCount: 2,
  },
];

export const CATEGORY_DETAIL: CategoryDetail = {
  id: CATEGORIEEN.kleding.id,
  name: "Kleding",
  description: "Jassen, polo's, truien en broeken met logo",
  active: true,
  default_requires_approval: false,
  default_requires_proof: true,
  default_max_quantity: 3,
  default_lead_time_days: 10,
};

export const CATEGORY_AXES: CategoryAxis[] = [
  { axis_role: "size", sort_order: 0, option_set: { id: MAATSET, name: "Kledingmaten", kind: "size", values: maatWaarden(MAATSET, MATEN) } },
  { axis_role: "size", sort_order: 1, option_set: { id: BROEKSET, name: "Broekmaten", kind: "size", values: maatWaarden(BROEKSET, BROEKMATEN) } },
  { axis_role: "color", sort_order: 2, option_set: { id: KLEURSET, name: "Kleuren", kind: "color", values: KLEUREN } },
];

export const CATEGORY_CHARTS = new Map<string, SizeChartInput>([[MAATSET, MAATTABEL]]);

export const REPORT_ROWS: [string, { count: number; total: number }][] = [
  [BEDRIJF.name, { count: 128, total: 6412.5 }],
  [TWEEDE_BEDRIJF.name, { count: 41, total: 2180 }],
];

export const INTEGRATION_CONNECTED = {
  connected: true,
  enabled: true,
  deviceType: "Alvasi",
  defaultUserId: null,
  connectedUser: { id: 7, name: "Alvasi beheer" },
  lastTestedAt: dag(0, 7),
  projectTitleTemplate: null,
  projectBriefingTemplate: null,
  taskDescriptionTemplate: null,
  taskNoteTemplate: null,
};

export const INTEGRATION_DISCONNECTED = {
  ...INTEGRATION_CONNECTED,
  connected: false,
  enabled: false,
  connectedUser: null,
  lastTestedAt: null,
};

export const TEST_ORDERS = BOARD_ORDERS.map((o) => ({ id: o.id, label: `${o.order_number} — ${o.company}` }));

export const NEW_PRODUCT_COMPANIES = [
  { id: BEDRIJF.id, name: BEDRIJF.name },
  { id: TWEEDE_BEDRIJF.id, name: TWEEDE_BEDRIJF.name },
];

import type { TeamMember } from "@/lib/team-actions";

/** The Alvasi team for the manual: three fictitious colleagues. */
export const TEAM: TeamMember[] = [
  { id: "00000009-0000-4000-8000-000000000001", full_name: "Alvasi beheer", email: "beheer@alvasi.nl", status: "active", created_at: "2026-06-18T10:00:00.000Z" },
  { id: "00000009-0000-4000-8000-000000000002", full_name: "Noor Hendriks", email: "noor@alvasi.nl", status: "active", created_at: "2026-09-02T10:00:00.000Z" },
  { id: "00000009-0000-4000-8000-000000000003", full_name: "Tim Dekker", email: "tim@alvasi.nl", status: "disabled", created_at: "2026-07-15T10:00:00.000Z" },
];
