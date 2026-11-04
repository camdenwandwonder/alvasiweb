import Link from "next/link";
import { ArrowRight, ClipboardList, Package } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader, StatCard } from "@/components/primitives";
import { PersoneelWorkspace } from "@/components/personeel/workspace";
import { BestelregelsBar } from "@/components/personeel/bestelregels";
import { OrdersWorkspace } from "@/components/orders/orders-workspace";
import { ApprovalsList } from "@/app/(app)/approvals/approvals-list";
import { RecipientSwitch } from "@/components/shop/recipient-switch";
import { SettingsNav } from "@/components/settings/settings-nav";
import { AlvasiContactBlock, CompanyDetailsBlock, OrderPrefsBlock } from "@/components/settings/general-settings";
import { BrandingEditor } from "@/components/settings/branding-editor";
import { StartPageEditor } from "@/components/settings/start-page-editor";
import { AddressesManager } from "@/components/settings/addresses-manager";
import { SettingsHistory } from "@/components/settings/settings-history";
import type { OpnameView } from "./types";
import { BEDRIJF, FUNCTIES, MENSEN } from "./voorbeeldbedrijf";
import {
  BEDRIJF_ALGEMEEN,
  BESTELLINGEN_OVERZICHT,
  BESTELLINGEN_PER_MEDEWERKER,
  BESTELLINGEN_PER_PRODUCT,
  BESTELLINGEN_QUERY,
  BESTELVOORKEUREN,
  GOEDKEURINGEN_AANVRAGEN,
  GOEDKEURINGEN_BESTELLINGEN,
  HUISSTIJL,
  LEVERADRESSEN,
  PERMS_ALLES,
  PERSONEEL,
  PERSONEEL_CREDITS,
  SFEERBEELDEN,
  STARTPAGINA,
  WIJZIGINGEN,
} from "./fixtures-beheerder";

const beheerder = { rol: "beheerder" as const };

function personeel(initial: { tab?: string; persoon?: string; functie?: string }) {
  return (
    <PersoneelWorkspace
      data={PERSONEEL}
      perms={PERMS_ALLES}
      currentUserId={MENSEN.mark.id}
      previewBase="/personeel/bekijk/"
      approvalsHref="/approvals"
      initial={initial}
    />
  );
}

function instellingen(active: string, children: React.ReactNode) {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Instellingen</h1>
        <p className="mt-1 text-sm text-muted-foreground">Hoe het portaal van {BEDRIJF.name} eruitziet en werkt.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
        <aside>
          <SettingsNav active={active} />
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}

/** Capture views for the manager manual (names prefixed "bh-"). */
export const views: Record<string, OpnameView> = {
  "bh-start": {
    ...beheerder,
    pad: "/dashboard",
    omschrijving: "Startpagina van een beheerder",
    render: () => (
      <div>
        <PageHeader title={`Welkom, ${MENSEN.mark.full_name.split(" ")[0]}`} description="Bestel hier je werkkleding en het promotiemateriaal van Voorbeeldbedrijf." />
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <StatCard label="Producten beschikbaar" value={6} icon={Package} accent />
          <StatCard label="Bestellingen bedrijf" value={8} icon={ClipboardList} />
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/products" className={buttonVariants()}>
            Naar de winkel <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/orders" className={buttonVariants({ variant: "outline" })}>
            Bestellingen bekijken
          </Link>
        </div>
      </div>
    ),
  },
  "bh-goedkeuringen": {
    ...beheerder,
    pad: "/approvals",
    omschrijving: "Goedkeuringen met één bestelling en één budgetaanvraag",
    render: () => (
      <div className="space-y-8">
        <PageHeader title="Goedkeuringen" description="Bestellingen en budgetaanvragen die op jouw besluit wachten." />
        <ApprovalsList orders={GOEDKEURINGEN_BESTELLINGEN} requests={GOEDKEURINGEN_AANVRAGEN} display="euro" />
      </div>
    ),
  },
  "bh-bestellingen": {
    ...beheerder,
    pad: "/orders",
    omschrijving: "Bestellingen van het bedrijf, weergave Bestellingen",
    render: () => (
      <OrdersWorkspace
        data={BESTELLINGEN_OVERZICHT}
        query={BESTELLINGEN_QUERY}
        basePath="/orders"
        detailBase="/orders/"
        title="Bestellingen"
        description={`Wie wat heeft besteld bij ${BEDRIJF.name}, per periode.`}
        canApprove
        scopeKey={`company:${BEDRIJF.id}`}
        initialOrderId={null}
      />
    ),
  },
  "bh-bestellingen-medewerkers": {
    ...beheerder,
    pad: "/orders",
    omschrijving: "Bestellingen, weergave Per medewerker",
    render: () => (
      <OrdersWorkspace
        data={BESTELLINGEN_PER_MEDEWERKER}
        query={{ ...BESTELLINGEN_QUERY, weergave: "medewerkers" }}
        basePath="/orders"
        detailBase="/orders/"
        title="Bestellingen"
        description={`Wie wat heeft besteld bij ${BEDRIJF.name}, per periode.`}
        canApprove
        scopeKey={`company:${BEDRIJF.id}`}
        initialOrderId={null}
      />
    ),
  },
  "bh-bestellingen-producten": {
    ...beheerder,
    pad: "/orders",
    omschrijving: "Bestellingen, weergave Per product",
    render: () => (
      <OrdersWorkspace
        data={BESTELLINGEN_PER_PRODUCT}
        query={{ ...BESTELLINGEN_QUERY, weergave: "producten" }}
        basePath="/orders"
        detailBase="/orders/"
        title="Bestellingen"
        description={`Wie wat heeft besteld bij ${BEDRIJF.name}, per periode.`}
        canApprove
        scopeKey={`company:${BEDRIJF.id}`}
        initialOrderId={null}
      />
    ),
  },
  "bh-personeel-medewerkers": {
    ...beheerder,
    pad: "/personeel",
    omschrijving: "Personeel, tabblad Medewerkers met de bestelregels-balk",
    render: () => personeel({}),
  },
  "bh-personeel-persoon": {
    ...beheerder,
    pad: "/personeel",
    omschrijving: "Personeel met het paneel van Jan de Vries open",
    render: () => personeel({ persoon: MENSEN.jan.id }),
  },
  "bh-personeel-functies": {
    ...beheerder,
    pad: "/personeel",
    omschrijving: "Personeel, tabblad Functies met de functiekaarten",
    render: () => personeel({ tab: "functies" }),
  },
  "bh-functie-paneel": {
    ...beheerder,
    pad: "/personeel",
    omschrijving: "Personeel met het paneel van de functie Monteur open",
    render: () => personeel({ tab: "functies", functie: FUNCTIES.monteur.id }),
  },
  "bh-personeel-maandoverzicht": {
    ...beheerder,
    pad: "/personeel",
    omschrijving: "Personeel, tabblad Maandoverzicht",
    render: () => personeel({ tab: "overzicht" }),
  },
  "bh-bestelregels-dialoog": {
    ...beheerder,
    pad: "/personeel",
    omschrijving: "Het venster Bestelregels (euro, maximum per product aan, drempel € 250)",
    render: () => <BestelregelsBar data={PERSONEEL} canEdit defaultOpen />,
  },
  "bh-bestelregels-credits": {
    ...beheerder,
    pad: "/personeel",
    omschrijving: "Het venster Bestelregels met credits en de koers",
    render: () => <BestelregelsBar data={PERSONEEL_CREDITS} canEdit defaultOpen />,
  },
  "bh-creditprijzen": {
    ...beheerder,
    pad: "/personeel",
    omschrijving: "Het venster Creditprijzen per product",
    render: () => <BestelregelsBar data={PERSONEEL_CREDITS} canEdit defaultPricesOpen />,
  },
  "bh-namens": {
    ...beheerder,
    pad: "/products",
    omschrijving: "De keuze Bestellen voor in de kop van de winkel",
    render: () => (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Winkel</h1>
          <p className="mt-1 text-sm text-muted-foreground">Bestel de producten van {BEDRIJF.name}.</p>
        </div>
        <RecipientSwitch
          people={[MENSEN.jan, MENSEN.fatima, MENSEN.pieter, MENSEN.lotte].map((m) => ({ id: m.id, name: m.full_name, role: m.functie.name }))}
          current={null}
        />
      </div>
    ),
  },
  "bh-instellingen-algemeen": {
    ...beheerder,
    pad: "/settings/algemeen",
    omschrijving: "Instellingen, onderdeel Algemeen",
    render: () =>
      instellingen(
        "algemeen",
        <div className="space-y-8">
          <CompanyDetailsBlock company={BEDRIJF_ALGEMEEN} />
          <AlvasiContactBlock company={BEDRIJF_ALGEMEEN} editable={false} />
          <OrderPrefsBlock companyId={BEDRIJF.id} prefs={BESTELVOORKEUREN} />
        </div>,
      ),
  },
  "bh-instellingen-huisstijl": {
    ...beheerder,
    pad: "/settings/huisstijl",
    omschrijving: "Instellingen, onderdeel Huisstijl",
    render: () => instellingen("huisstijl", <BrandingEditor companyId={BEDRIJF.id} companyName={BEDRIJF.name} initial={HUISSTIJL} />),
  },
  "bh-instellingen-startpagina": {
    ...beheerder,
    pad: "/settings/startpagina",
    omschrijving: "Instellingen, onderdeel Startpagina",
    render: () =>
      instellingen(
        "startpagina",
        <StartPageEditor companyId={BEDRIJF.id} companyName={BEDRIJF.name} initial={STARTPAGINA} images={SFEERBEELDEN} />,
      ),
  },
  "bh-instellingen-leveradressen": {
    ...beheerder,
    pad: "/settings/leveradressen",
    omschrijving: "Instellingen, onderdeel Leveradressen",
    render: () =>
      instellingen(
        "leveradressen",
        <div>
          <div className="mb-4">
            <h2 className="text-base font-semibold">Leveradressen</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Waar bestellingen naartoe kunnen. Medewerkers kiezen er één bij het afronden; het standaardadres staat
              voorgeselecteerd.
            </p>
          </div>
          <AddressesManager companyId={BEDRIJF.id} addresses={LEVERADRESSEN} />
        </div>,
      ),
  },
  "bh-adres-dialoog": {
    ...beheerder,
    pad: "/settings/leveradressen",
    omschrijving: "Het venster Adres toevoegen met de postcode-zoeker",
    render: () => instellingen("leveradressen", <AddressesManager companyId={BEDRIJF.id} addresses={LEVERADRESSEN} openNewOnMount />),
  },
  "bh-instellingen-wijzigingen": {
    ...beheerder,
    pad: "/settings/wijzigingen",
    omschrijving: "Instellingen, onderdeel Wijzigingen",
    render: () =>
      instellingen(
        "wijzigingen",
        <div>
          <div className="mb-4">
            <h2 className="text-base font-semibold">Wijzigingen</h2>
            <p className="mt-1 text-sm text-muted-foreground">Wie de instellingen en leveradressen aanpaste, en wanneer.</p>
          </div>
          <SettingsHistory companyId={BEDRIJF.id} initial={WIJZIGINGEN} more={false} />
        </div>,
      ),
  },
};
