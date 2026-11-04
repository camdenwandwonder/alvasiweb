import Link from "next/link";
import { ArrowLeft, Package, Plus, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader, StatCard } from "@/components/primitives";
import { BrandPreview } from "@/components/brand-preview";
import { CompanyBrandingForm } from "@/components/company-branding-form";
import { AdminOverviewView } from "@/app/(superadmin)/admin/overview-view";
import { ProductionBoard } from "@/app/(superadmin)/admin/orders/production-board";
import { AdminOrderDetailView } from "@/app/(superadmin)/admin/orders/[id]/order-detail-view";
import { CompaniesTable } from "@/app/(superadmin)/admin/companies/companies-table";
import { CompanyTabsList } from "@/app/(superadmin)/admin/companies/[id]/company-tabs";
import { CompanyJamespro } from "@/app/(superadmin)/admin/companies/[id]/company-jamespro";
import { createCompany } from "@/app/(superadmin)/admin/companies/actions";
import { CatalogGrid } from "@/app/(superadmin)/admin/catalog/catalog-grid";
import { NewProductForm } from "@/app/(superadmin)/admin/catalog/new/new-product-form";
import { ProductDetailView } from "@/app/(superadmin)/admin/catalog/[id]/product-detail-view";
import { CategoriesTable } from "@/app/(superadmin)/admin/config/categories/categories-table";
import { NewCategoryDialog } from "@/app/(superadmin)/admin/config/categories/new-category-dialog";
import { CategoryDetailView } from "@/app/(superadmin)/admin/config/categories/[id]/category-detail-view";
import { ReportsView } from "@/app/(superadmin)/admin/reports/reports-view";
import { JamesproSettings } from "@/app/(superadmin)/admin/integrations/jamespro-settings";
import { AdminAccountView } from "@/app/(superadmin)/admin/account/account-view";
import { TeamView } from "@/app/(superadmin)/admin/team/team-view";
import type { OpnameView } from "./types";
import { BEDRIJF } from "./voorbeeldbedrijf";
import {
  BOARD_ORDERS,
  CATALOG_PRODUCTS,
  CATEGORY_AXES,
  CATEGORY_CHARTS,
  CATEGORY_DETAIL,
  CATEGORY_ROWS,
  COMPANY_ROWS,
  DETAIL_EVENTS,
  DETAIL_ORDER,
  DETAIL_ORDER_IN_PRODUCTIE,
  DETAIL_PROOFS,
  DETAIL_SYNC_FOUT,
  DETAIL_SYNC_OK,
  EDITOR_AXES,
  EDITOR_CATEGORIES,
  EDITOR_IMAGES,
  EDITOR_PRODUCT,
  EDITOR_SELECTIONS,
  INTEGRATION_CONNECTED,
  INTEGRATION_DISCONNECTED,
  MAATTABEL,
  NEW_PRODUCT_COMPANIES,
  OVERVIEW_NOTIFS,
  OVERVIEW_ORDERS,
  REPORT_ROWS,
  TEST_ORDERS,
  TEAM,
} from "./fixtures-superadmin";

const admin = (
  omschrijving: string,
  pad: string,
  render: () => React.ReactNode,
  extra: Partial<OpnameView> = {},
): OpnameView => ({ omschrijving, shell: "admin", rol: "superadmin", pad, render, ...extra });

/** Capture views for Alvasi (superadmin). Names are prefixed "sa-". */
export const views: Record<string, OpnameView> = {
  "sa-overzicht": admin("Het overzicht van Alvasi met kaarten, activiteit en recente bestellingen", "/admin", () => (
    <AdminOverviewView companyCount={2} orders={OVERVIEW_ORDERS} notifs={OVERVIEW_NOTIFS} live={false} />
  )),

  "sa-productie-bord": admin("Het productiebord (kanban) met vier fases", "/admin/orders", () => (
    <div>
      <PageHeader
        title="Productie"
        description="Volg en verwerk bestellingen door de productiefases. Sleep kaarten tussen fases of gebruik de lijstweergave."
      />
      <ProductionBoard orders={BOARD_ORDERS} />
    </div>
  ), { breedte: 1440 }),

  "sa-productie-lijst": admin("Het productiebord als lijst, met de statuskeuze per rij", "/admin/orders", () => (
    <div>
      <PageHeader title="Productie" description="Volg en verwerk bestellingen door de productiefases." />
      <ProductionBoard orders={BOARD_ORDERS} initialView="list" />
    </div>
  ), { breedte: 1440 }),

  "sa-bestelling-wacht": admin("Een bestelling die op goedkeuring wacht, met de knoppen Goedkeuren en Afwijzen", "/admin/orders", () => (
    <AdminOrderDetailView order={DETAIL_ORDER} proofs={[]} events={DETAIL_EVENTS.slice(2)} sync={null} integrationEnabled />
  )),

  "sa-bestelling-productie": admin("Een bestelling in productie met proeven, JamesPRO en tijdlijn", "/admin/orders", () => (
    <AdminOrderDetailView
      order={DETAIL_ORDER_IN_PRODUCTIE}
      proofs={DETAIL_PROOFS}
      events={DETAIL_EVENTS}
      sync={DETAIL_SYNC_OK}
      integrationEnabled
    />
  )),

  "sa-bestelling-jamespro-fout": admin("Een bestelling waarvan de JamesPRO-synchronisatie mislukte", "/admin/orders", () => (
    <AdminOrderDetailView
      order={DETAIL_ORDER_IN_PRODUCTIE}
      proofs={[]}
      events={DETAIL_EVENTS}
      sync={DETAIL_SYNC_FOUT}
      integrationEnabled
    />
  )),

  "sa-bedrijven": admin("De lijst met klantbedrijven", "/admin/companies", () => (
    <div>
      <PageHeader
        title="Bedrijven"
        description="Je klantbedrijven en hun gebrande portalen."
        action={
          <Link href="/admin/companies/new" className={buttonVariants()} data-help-id="bedrijven-nieuw">
            <Plus className="h-4 w-4" /> Nieuw bedrijf
          </Link>
        }
      />
      <CompaniesTable companies={COMPANY_ROWS} />
    </div>
  )),

  "sa-bedrijf-nieuw": admin("Het formulier voor een nieuw bedrijf", "/admin/companies/new", () => (
    <div className="max-w-3xl">
      <Link href="/admin/companies" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Bedrijven
      </Link>
      <h1 className="mb-1 text-2xl font-semibold tracking-tight">Nieuw bedrijf</h1>
      <p className="mb-6 text-sm text-muted-foreground">Voeg een klantbedrijf toe en stel de huisstijl in.</p>
      <Card>
        <CardContent className="pt-6">
          <CompanyBrandingForm action={createCompany} submitLabel="Bedrijf aanmaken" defaultName="Voorbeeldbedrijf" />
        </CardContent>
      </Card>
    </div>
  )),

  "sa-bedrijf-tabs": admin("De pagina van een bedrijf met de tabbladen", "/admin/companies", () => (
    <div>
      <Link href="/admin/companies" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Alle bedrijven
      </Link>
      <PageHeader title={BEDRIJF.name} description={`/${BEDRIJF.slug}`} />
      <Tabs defaultValue="overview" className="w-full">
        <CompanyTabsList />
        <TabsContent value="overview" className="mt-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Producten" value={6} icon={Package} accent />
            <StatCard label="Medewerkers" value={6} icon={Users} />
            <div className="sm:col-span-1">
              <BrandPreview
                name={BEDRIJF.name}
                primary={BEDRIJF.primary_color}
                secondary={BEDRIJF.secondary_color}
                logoUrl={BEDRIJF.logo_url}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  ), { breedte: 1440 }),

  "sa-bedrijf-jamespro": admin("Het tabblad JamesPRO van een bedrijf, nog niet gekoppeld", "/admin/companies", () => (
    <div className="max-w-3xl">
      <PageHeader title={BEDRIJF.name} description={`/${BEDRIJF.slug}`} />
      <CompanyJamespro companyId={BEDRIJF.id} companyName={BEDRIJF.name} linkedId={null} connected />
    </div>
  )),

  "sa-bedrijf-jamespro-gekoppeld": admin("Het tabblad JamesPRO van een bedrijf dat gekoppeld is", "/admin/companies", () => (
    <div className="max-w-3xl">
      <PageHeader title={BEDRIJF.name} description={`/${BEDRIJF.slug}`} />
      <CompanyJamespro companyId={BEDRIJF.id} companyName={BEDRIJF.name} linkedId={2048} connected />
    </div>
  )),

  "sa-catalogus": admin("De catalogus met alle producten", "/admin/catalog", () => (
    <div>
      <PageHeader
        title="Catalogus"
        description="Alle producten van alle bedrijven."
        action={
          <Link href="/admin/catalog/new" className={buttonVariants()} data-help-id="catalogus-nieuw">
            <Plus className="h-4 w-4" /> Nieuw product
          </Link>
        }
      />
      <CatalogGrid products={CATALOG_PRODUCTS} />
    </div>
  ), { breedte: 1440 }),

  "sa-product-nieuw": admin("Het formulier voor een nieuw product", "/admin/catalog/new", () => (
    <div className="max-w-xl">
      <Link href="/admin/catalog" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Catalogus
      </Link>
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Nieuw product</h1>
      <NewProductForm companies={NEW_PRODUCT_COMPANIES} categories={EDITOR_CATEGORIES} />
    </div>
  )),

  "sa-product-bewerken": admin("De productpagina: basisgegevens, opties, foto's en maattabel", "/admin/catalog", () => (
    <ProductDetailView
      product={EDITOR_PRODUCT}
      companyName={BEDRIJF.name}
      categories={EDITOR_CATEGORIES}
      axes={EDITOR_AXES}
      selections={EDITOR_SELECTIONS}
      images={EDITOR_IMAGES}
      productSizes={EDITOR_AXES[0]!.values.map((v) => v.value)}
      ownChart={null}
      hasSizeAxis
    />
  )),

  "sa-product-maattabel": admin("De productpagina met een eigen maattabel", "/admin/catalog", () => (
    <ProductDetailView
      product={EDITOR_PRODUCT}
      companyName={BEDRIJF.name}
      categories={EDITOR_CATEGORIES}
      axes={EDITOR_AXES}
      selections={EDITOR_SELECTIONS}
      images={EDITOR_IMAGES}
      productSizes={EDITOR_AXES[0]!.values.map((v) => v.value)}
      ownChart={MAATTABEL}
      hasSizeAxis
    />
  )),

  "sa-categorieen": admin("De lijst met categorieën en hun optie-assen", "/admin/config/categories", () => (
    <div>
      <PageHeader
        title="Categorieën"
        description="Elke categorie bepaalt de optie-assen (maten/kleuren) en standaardregels voor producten."
        action={<NewCategoryDialog />}
      />
      <CategoriesTable rows={CATEGORY_ROWS} />
    </div>
  )),

  "sa-categorie-bewerken": admin("Een categorie met standaardregels, optie-assen en maattabel", "/admin/config/categories", () => (
    <CategoryDetailView category={CATEGORY_DETAIL} axes={CATEGORY_AXES} charts={CATEGORY_CHARTS} />
  )),

  "sa-rapportages": admin("Rapportages: omzet, bestellingen en per bedrijf", "/admin/reports", () => (
    <ReportsView revenue={8592.5} billableCount={169} pending={1} rows={REPORT_ROWS} />
  )),

  "sa-integraties": admin("Integraties met een werkende JamesPRO-koppeling", "/admin/integrations", () => (
    <div className="max-w-3xl">
      <PageHeader
        title="Integraties"
        description="Koppel Alvasi met JamesPRO. Bij elke goedgekeurde bestelling wordt automatisch een project en taak aangemaakt bij de juiste relatie."
      />
      <JamesproSettings integration={INTEGRATION_CONNECTED} testOrders={TEST_ORDERS} />
    </div>
  )),

  "sa-integraties-verbinden": admin("Integraties voordat JamesPRO is verbonden", "/admin/integrations", () => (
    <div className="max-w-3xl">
      <PageHeader
        title="Integraties"
        description="Koppel Alvasi met JamesPRO. Bij elke goedgekeurde bestelling wordt automatisch een project en taak aangemaakt bij de juiste relatie."
      />
      <JamesproSettings integration={INTEGRATION_DISCONNECTED} testOrders={[]} />
    </div>
  )),

  "sa-team": admin("De pagina Alvasi-team met drie collega's", "/admin/team", () => (
    <TeamView members={TEAM} meId={TEAM[0]!.id} />
  )),
  "sa-team-formulier": admin("Het formulier Collega toevoegen, ingevuld", "/admin/team", () => (
    <TeamView members={TEAM} meId={TEAM[0]!.id} demo />
  )),
  "sa-account": admin("Het Alvasi-account", "/admin/account", () => (
    <AdminAccountView name="Alvasi beheer" email="beheer@alvasi.nl" />
  )),
};
