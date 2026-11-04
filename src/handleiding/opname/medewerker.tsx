import LoginPage from "@/app/(auth)/login/page";
import { CartClient } from "@/app/(app)/cart/cart-client";
import {
  Block,
  BudgetBlock,
  PasswordButton,
  PersonalRow,
  SignOutEverywhereButton,
  SizesBlock,
} from "@/app/(app)/profile/profile-blocks";
import { LogoutButton } from "@/components/logout-button";
import { OrdersWorkspace } from "@/components/orders/orders-workspace";
import { AllowanceChip } from "@/components/shop/allowance-chip";
import { ShopView } from "@/components/shop/shop-view";
import { readOrderPrefs } from "@/lib/company-prefs";
import { EMPTY_QUERY } from "@/lib/orders/filters";
import { PERMISSION_GROUPS, summarizePermissions } from "@/lib/permissions";
import type { OpnameView } from "./types";
import { WagenPaneelView, WinkelPaneelView } from "./medewerker-client";
import {
  CONTROLE_AANVRAAG,
  CONTROLE_OK,
  INSTELLINGEN,
  LEVERADRESSEN,
  MAATSYSTEMEN,
  MIJN_MATEN_PER_SYSTEEM,
  TOEGESTAAN,
  WAGEN_REGELS,
  WAGEN_TE_VEEL,
  bestellingenData,
  wagenOpslag,
  winkelData,
} from "./fixtures-medewerker";
import { MENSEN, PRODUCTEN } from "./voorbeeldbedrijf";

const JAN = MENSEN.jan;
const MEDEWERKER_RECHTEN = ["products.view", "orders.create", "orders.view_own", "orders.cancel"];
const PREFS = readOrderPrefs({ order_reference: "ask", order_reference_label: "PO-nummer" });

function Winkel({ kaal = false, lijst = false, geenMaten = false }: { kaal?: boolean; lijst?: boolean; geenMaten?: boolean }) {
  return (
    <ShopView
      data={winkelData({ kaal, geenMaten })}
      canOrder
      manager={false}
      canRequest
      title="Winkel"
      description="Bestel de producten van Voorbeeldbedrijf."
      initial={lijst ? { weergave: "lijst" } : {}}
    />
  );
}

function Profiel() {
  const granted = PERMISSION_GROUPS.flatMap((g) => g.items)
    .filter((i) => MEDEWERKER_RECHTEN.includes(i.key))
    .map((i) => ({ key: i.key, label: i.label }));
  return (
    <div className="max-w-5xl">
      <div className="mb-6 flex items-center gap-4 rounded-xl border bg-card p-5">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-lg font-semibold text-[var(--brand-foreground)]">
          JV
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold tracking-tight">{JAN.full_name}</h1>
          <p className="truncate text-sm text-muted-foreground">
            {JAN.functie.name} · Voorbeeldbedrijf · {JAN.email}
          </p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[180px_minmax(0,1fr)]">
        <nav aria-label="Onderdelen van je profiel" className="hidden lg:block">
          <ul className="sticky top-20 space-y-1 text-sm">
            {[
              ["maten", "Mijn maten"],
              ["budget", "Budget en rechten"],
              ["gegevens", "Persoonlijke gegevens"],
              ["beveiliging", "Beveiliging"],
            ].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="block rounded-md px-3 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-6">
          <Block id="maten" helpId="profiel-maten" title="Mijn maten" description="Je maat staat in de winkel vooraf klaar. Een klik slaat direct op.">
            <SizesBlock sets={MAATSYSTEMEN} initial={MIJN_MATEN_PER_SYSTEEM} />
          </Block>
          <BudgetBlock
            settings={INSTELLINGEN}
            allowance={TOEGESTAAN}
            display="euro"
            approvers={[MENSEN.sanne.full_name]}
            roleName={JAN.functie.name}
            summary={summarizePermissions(MEDEWERKER_RECHTEN)}
            granted={granted}
            productNames={{ [PRODUCTEN.polo!.id]: "Polo", [PRODUCTEN.jas!.id]: "Softshell jas" }}
            canRequest
            canOrderForOthers={false}
          />
          <Block id="gegevens" helpId="profiel-gegevens" title="Persoonlijke gegevens">
            <dl className="divide-y">
              <PersonalRow label="Naam" field="full_name" value={JAN.full_name} placeholder="Voor- en achternaam" />
              <PersonalRow label="Telefoon" field="phone" value="06 12345678" placeholder="06 12345678" inputMode="tel" />
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start">
                <dt className="w-40 shrink-0 text-sm text-muted-foreground">E-mail</dt>
                <dd className="flex-1 text-sm">
                  {JAN.email}
                  <span className="block text-xs text-muted-foreground">
                    Je e-mailadres is ook je inlognaam; wijzigen gaat via je beheerder.
                  </span>
                </dd>
              </div>
            </dl>
          </Block>
          <Block id="beveiliging" helpId="profiel-beveiliging" title="Beveiliging" description="Wijzig je wachtwoord of log uit op al je apparaten.">
            <div className="flex flex-wrap gap-2">
              <PasswordButton />
              <SignOutEverywhereButton />
              <LogoutButton />
            </div>
          </Block>
        </div>
      </div>
    </div>
  );
}

export const views: Record<string, OpnameView> = {
  "mw-winkel": {
    omschrijving: "Winkel van Jan met starterspakket, aanbevolen en eerder besteld",
    rol: "medewerker",
    pad: "/products",
    render: () => <Winkel />,
  },
  "mw-winkel-raster": {
    omschrijving: "Winkel zonder rijen bovenaan: alleen de balk en het raster",
    rol: "medewerker",
    pad: "/products",
    render: () => <Winkel kaal />,
  },
  "mw-winkel-zonder-maten": {
    omschrijving: "Winkel voor wie zijn maten nog niet heeft ingevuld: knop Kies maat",
    rol: "medewerker",
    pad: "/products",
    render: () => <Winkel kaal geenMaten />,
  },
  "mw-winkel-lijst": {
    omschrijving: "Winkel in lijstweergave",
    rol: "medewerker",
    pad: "/products",
    render: () => <Winkel kaal lijst />,
  },
  "mw-winkel-mobiel": {
    omschrijving: "Winkel op een telefoon",
    rol: "medewerker",
    pad: "/products",
    breedte: 390,
    render: () => <Winkel kaal />,
  },
  "mw-winkel-paneel": {
    omschrijving: "Productpaneel van de softshell jas met maatknoppen en aantal",
    rol: "medewerker",
    pad: "/products",
    render: () => (
      <>
        <Winkel kaal />
        <WinkelPaneelView />
      </>
    ),
  },
  "mw-kop": {
    omschrijving: "De kop met het budget en de winkelwagen",
    rol: "medewerker",
    pad: "/products",
    localStorage: wagenOpslag(WAGEN_REGELS),
    render: () => (
      <div className="flex items-center justify-end gap-2 rounded-xl border bg-card px-4 py-3">
        <span className="mr-auto text-sm text-muted-foreground">Zo staat het rechtsboven op elke pagina:</span>
        <AllowanceChip settings={INSTELLINGEN} allowance={TOEGESTAAN} canRequest forName={null} />
      </div>
    ),
  },
  "mw-wagen-paneel": {
    omschrijving: "Het winkelwagen-zijpaneel met twee producten",
    rol: "medewerker",
    pad: "/products",
    localStorage: wagenOpslag(WAGEN_REGELS),
    render: () => (
      <>
        <Winkel kaal />
        <WagenPaneelView />
      </>
    ),
  },
  "mw-afronden": {
    omschrijving: "Bestelling afronden: producten, levering, bestelgegevens en overzicht",
    rol: "medewerker",
    pad: "/cart",
    localStorage: wagenOpslag(WAGEN_REGELS),
    render: () => (
      <CartClient addresses={LEVERADRESSEN} me={JAN.full_name} recipient={null} people={null} prefs={PREFS} demoCheck={CONTROLE_OK} />
    ),
  },
  "mw-afronden-aanvraag": {
    omschrijving: "Bestelling afronden die boven het budget gaat: reden en aanvraag",
    rol: "medewerker",
    pad: "/cart",
    localStorage: wagenOpslag(WAGEN_TE_VEEL),
    render: () => (
      <CartClient addresses={LEVERADRESSEN} me={JAN.full_name} recipient={null} people={null} prefs={PREFS} demoCheck={CONTROLE_AANVRAAG} />
    ),
  },
  "mw-bestellingen": {
    omschrijving: "Mijn bestellingen met vijf bestellingen in verschillende statussen",
    rol: "medewerker",
    pad: "/orders",
    render: () => (
      <OrdersWorkspace
        data={bestellingenData()}
        query={EMPTY_QUERY}
        basePath="/orders"
        detailBase="/orders/"
        title="Mijn bestellingen"
        description="Alles wat je hebt besteld, met de status van elke bestelling."
        canApprove={false}
        scopeKey="own"
        initialOrderId={null}
      />
    ),
  },
  "mw-profiel": {
    omschrijving: "Mijn profiel van Jan: maten, budget en rechten, gegevens, beveiliging",
    rol: "medewerker",
    pad: "/profile",
    render: () => <Profiel />,
  },
  "mw-login": {
    omschrijving: "De inlogpagina",
    rol: "medewerker",
    shell: "geen",
    render: () => <LoginPage />,
  },
};
