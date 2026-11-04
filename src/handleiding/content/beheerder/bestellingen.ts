import type { Sop } from "@/handleiding/schema";
import { BH, DATUM } from "./basis";

const PAGINA = "pagina-bestellingen";

export const sops: Sop[] = [
  {
    id: "bh-bestellingen-zoeken",
    rollen: BH,
    recht: "orders.view_all",
    sectie: "bestellingen",
    pagina: PAGINA,
    route: "/orders",
    titel: "Bestellingen zoeken en filteren",
    watEnWaarom:
      "Op Bestellingen staan alle bestellingen van je bedrijf. Met de periode, het zoekvak en de filters vind je in een paar seconden wat je zoekt: alle jassen van de monteurs in oktober, of alles wat Jan dit jaar bestelde.",
    voorafNodig: ["Het recht \"Kan alle bestellingen van het bedrijf zien\"."],
    stappen: [
      {
        tekst: "Ga naar **Bestellingen**. Standaard zie je **Dit jaar**. Kies een andere periode in de keuzelijst, of **Aangepast** voor eigen datums.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-periode", alt: "De periodekeuze linksboven op Bestellingen, ingesteld op Dit jaar" },
        toonMij: { route: "/orders", helpId: "bestellingen-periode" },
      },
      {
        tekst: "Typ in het **zoekvak** een bestelnummer, naam, product of maat. Meerdere nummers scheid je met een komma. De lijst past zich direct aan.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-zoek", alt: "Het zoekvak op Bestellingen" },
      },
      {
        tekst: "Beperk verder met de filters **Status**, **Medewerker**, **Functie**, **Product**, **Categorie** en **Leveradres**. Elk actief filter verschijnt als chip die je met het kruisje weghaalt.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-filter-medewerker", alt: "De filterknoppen onder het zoekvak" },
      },
      {
        tekst: "Klik op **Meer filters** voor een bedrag van–tot, alleen aanvragen, met notitie, met proef, of goedgekeurd door.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-meer-filters", alt: "De knop Meer filters" },
      },
      {
        tekst: "Gebruik de **statustabs** boven de tabel (Wacht op goedkeuring, In productie, Verzonden, Geleverd) als snelkoppeling.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-tabs-status", alt: "De statustabs met aantallen boven de tabel" },
      },
    ],
    resultaat:
      "De tabel en de samenvatting tonen precies je selectie. Alles staat in de link, dus je kunt het overzicht als link doorsturen of als bladwijzer bewaren.",
    alsHetMisgaat: [
      { probleem: "Je mist een bestelling die op goedkeuring wacht.", oplossing: "Hij valt buiten de periode. Bovenaan staat dan een melding met \"Toon ze\"." },
      { probleem: "Je ziet alleen je eigen bestellingen.", oplossing: "Je functie mist \"Kan alle bestellingen van het bedrijf zien\"." },
    ],
    gerelateerd: ["bh-bestellingen-samenvatting", "bh-bestellingen-per-medewerker", "bh-bestellingen-exporteren", "bh-bestellingen-weergave-bewaren"],
    bedoelingen: [
      "bestelling zoeken",
      "wat heeft Jan dit jaar besteld",
      "alle bestellingen van oktober",
      "filteren op medewerker",
      "bestellingen van een functie",
      "zoeken op bestelnummer",
      "welke bestellingen staan open",
      "bestellingen per periode",
      "overzicht van alle bestellingen",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-bestellingen-samenvatting",
    rollen: BH,
    recht: "orders.view_all",
    sectie: "bestellingen",
    pagina: PAGINA,
    route: "/orders",
    titel: "De samenvatting boven de lijst lezen",
    watEnWaarom:
      "De vier kaarten boven de tabel tellen altijd je huidige selectie: aantal bestellingen, besteed bedrag, hoeveel medewerkers bestelden, en wat op goedkeuring wacht. Ze vergelijken met de vorige periode, zodat je een trend ziet.",
    stappen: [
      {
        tekst: "Kies een periode en eventueel filters. De kaarten rekenen direct mee.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-samenvatting", alt: "Vier kaarten: bestellingen, besteed, besteld door en wacht op goedkeuring" },
        toonMij: { route: "/orders", helpId: "bestellingen-samenvatting" },
      },
      {
        tekst: "Lees onder **Bestellingen** en **Besteed** het verschil met de vorige periode, bijvoorbeeld \"+12% t.o.v. dezelfde periode vorig jaar\". Afgewezen en geannuleerde bestellingen tellen niet mee in Besteed.",
      },
      {
        tekst: "Klik op **Besteld door** om naar Per medewerker te springen, op **Besteed** voor Per product, of op **Wacht op goedkeuring** om alleen die te zien.",
      },
    ],
    resultaat: "Je hebt de kerncijfers van de periode zonder te rekenen, en één klik brengt je naar de details.",
    gerelateerd: ["bh-bestellingen-per-medewerker", "bh-bestellingen-per-product", "bh-maandoverzicht-lezen"],
    bedoelingen: [
      "hoeveel is er besteed dit jaar",
      "kosten per periode",
      "hoeveel bestellingen deze maand",
      "vergelijken met vorig jaar",
      "totaal besteed bedrag",
      "cijfers bestellingen",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestellingen-per-medewerker",
    rollen: BH,
    recht: "orders.view_all",
    sectie: "bestellingen",
    pagina: PAGINA,
    route: "/orders?weergave=medewerkers",
    titel: "Zien wie wat bestelde, en wie niets",
    watEnWaarom:
      "De weergave Per medewerker toont per persoon hoeveel hij bestelde, wat, en hoeveel budget hij gebruikte. Ook wie in de periode niets bestelde staat erbij. Zo zie je bijvoorbeeld wie zijn winterjas nog niet heeft.",
    stappen: [
      {
        tekst: "Ga naar **Bestellingen** en klik op het tabblad **Per medewerker**.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-weergave-medewerkers", alt: "De weergavetabs Bestellingen, Per medewerker en Per product" },
        toonMij: { route: "/orders?weergave=medewerkers", helpId: "bestellingen-weergave-medewerkers" },
      },
      {
        tekst: "Kies **Iedereen** om ook wie niets bestelde te zien, of **Alleen wie besteld heeft**.",
        opname: { view: "bh-bestellingen-medewerkers", alt: "De tabel per medewerker met bestellingen, artikelen, besteed, budget en laatste bestelling" },
      },
      {
        tekst: "Klik op een naam. De rij klapt open met alles wat hij in de periode bestelde, met maten, en een link naar zijn bestellingen en zijn kaart op Personeel.",
      },
      {
        tekst: "Sorteer op **Besteed**, **Bestellingen** of **Naam** door op de kolomkop te klikken.",
      },
    ],
    resultaat: "Per medewerker weet je wat hij kreeg en wat hij nog over heeft. De kolom Budget nu toont het verbruik van dit moment.",
    gerelateerd: ["bh-bestellingen-per-product", "bh-bestellingen-exporteren", "bh-persoon-wat-kan"],
    bedoelingen: [
      "wie heeft wat besteld",
      "wie heeft nog niets besteld",
      "overzicht per medewerker",
      "wat heeft Jan besteld",
      "wie heeft zijn jas nog niet",
      "budgetverbruik per persoon",
      "bestellingen per collega",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-bestellingen-per-product",
    rollen: BH,
    recht: "orders.view_all",
    sectie: "bestellingen",
    pagina: PAGINA,
    route: "/orders?weergave=producten",
    titel: "Zien wat er besteld is, per product en maat",
    watEnWaarom:
      "De weergave Per product telt per product hoeveel er besteld is, verdeeld over de maten, en wie welke maat kreeg. Handig om te zien hoe de maten verdeeld zijn of wie allemaal een jas in maat L heeft.",
    stappen: [
      {
        tekst: "Ga naar **Bestellingen** en klik op het tabblad **Per product**.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-weergave-producten", alt: "De weergavetabs met Per product" },
        toonMij: { route: "/orders?weergave=producten", helpId: "bestellingen-weergave-producten" },
      },
      {
        tekst: "Lees per product het totaal en de maten, bijvoorbeeld \"M 3 · XL 1\".",
        opname: { view: "bh-bestellingen-producten", alt: "De tabel per product met aantallen per maat" },
      },
      {
        tekst: "Klik op een product. Je ziet per maat wie het bestelde. Klik op een naam om naar die medewerker te gaan.",
      },
    ],
    resultaat: "Je hebt een maatverdeling per product voor de gekozen periode, met namen.",
    gerelateerd: ["bh-bestellingen-per-medewerker", "bh-bestellingen-exporteren"],
    bedoelingen: [
      "hoeveel jassen zijn er besteld",
      "welke maten zijn besteld",
      "wie heeft een jas in maat L",
      "overzicht per product",
      "maatverdeling",
      "aantallen per product",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestelling-openen",
    rollen: BH,
    recht: "orders.view_all",
    sectie: "bestellingen",
    pagina: PAGINA,
    route: "/orders",
    titel: "Een bestelling openen en afhandelen",
    watEnWaarom:
      "Klik je op een rij, dan opent de bestelling in een zijpaneel. Je ziet alles zonder de lijst te verlaten en kunt direct goedkeuren, afwijzen of een pakbon printen.",
    stappen: [
      {
        tekst: "Klik in **Bestellingen** op een rij.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-rij", alt: "Een rij in de bestellingentabel" },
        toonMij: { route: "/orders", helpId: "bestellingen-rij" },
      },
      {
        tekst: "Lees in het paneel de besteller, de artikelen met maat en prijs, het leveradres, de goedkeuring en de tijdlijn.",
      },
      {
        tekst: "Wacht de bestelling op goedkeuring? Klik onderaan op **Goedkeuren** of **Afwijzen**.",
      },
      {
        tekst: "Klik op **Pakbon** voor een afdruk, of op **Openen** voor de volledige pagina. Met de pijltjestoetsen ga je naar de volgende bestelling.",
      },
    ],
    resultaat: "Je hebt de bestelling bekeken en zo nodig afgehandeld, en je staat nog steeds in je lijst.",
    gerelateerd: ["bh-bestelling-goedkeuren", "bh-bestellingen-bulk", "begrip-pakbon"],
    bedoelingen: [
      "bestelling bekijken",
      "details van een bestelling",
      "wat zit er in een bestelling",
      "bestelling openen",
      "pakbon printen",
      "tijdlijn van een bestelling",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestellingen-bulk",
    rollen: BH,
    recht: "orders.approve",
    sectie: "bestellingen",
    pagina: PAGINA,
    route: "/orders?status=pending_approval",
    titel: "Meerdere bestellingen tegelijk goedkeuren of printen",
    watEnWaarom:
      "Staan er veel bestellingen te wachten, dan keur je ze in één keer goed. Ook pakbonnen print je voor meerdere bestellingen tegelijk.",
    voorafNodig: ["Voor goedkeuren: het recht \"Kan bestellingen en budgetaanvragen goedkeuren\"."],
    stappen: [
      {
        tekst: "Ga naar **Bestellingen** en klik op het tabblad **Wacht op goedkeuring**.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-tabs-status", alt: "De statustabs boven de tabel" },
      },
      {
        tekst: "Vink de rijen aan, of vink het vakje in de kop aan voor alles op de pagina. Er verschijnt een balk met \"N geselecteerd\".",
      },
      {
        tekst: "Klik in de balk op **N goedkeuren** of **Afwijzen**. Of klik op **Pakbonnen** om ze allemaal te printen.",
      },
    ],
    resultaat: "Alle geselecteerde bestellingen zijn afgehandeld; een melding zegt hoeveel er lukten.",
    alsHetMisgaat: [
      { probleem: "Een bestelling lukte niet.", oplossing: "Iemand anders had hem net beoordeeld. Ververs de pagina." },
    ],
    gerelateerd: ["bh-bestelling-goedkeuren", "bh-bestelling-openen"],
    bedoelingen: [
      "meerdere bestellingen tegelijk goedkeuren",
      "alles in één keer goedkeuren",
      "bulk goedkeuren",
      "pakbonnen voor meerdere bestellingen",
      "selectie van bestellingen",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestellingen-exporteren",
    rollen: BH,
    recht: "orders.view_all",
    sectie: "bestellingen",
    pagina: PAGINA,
    route: "/orders",
    titel: "Bestellingen exporteren naar Excel of CSV",
    watEnWaarom:
      "De export bevat precies wat je op het scherm hebt geselecteerd. Je kiest tussen een regel per bestelling, een regel per product (handig voor draaitabellen), per medewerker of per product.",
    stappen: [
      {
        tekst: "Stel in **Bestellingen** eerst de periode en filters in.",
      },
      {
        tekst: "Klik rechtsboven op **Exporteren**. Het menu zegt hoeveel bestellingen meegaan.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-exporteren", alt: "De knop Exporteren rechtsboven" },
        toonMij: { route: "/orders", helpId: "bestellingen-exporteren" },
      },
      {
        tekst: "Kies de soort (**Bestellingen**, **Bestelregels**, **Per medewerker** of **Per product**) en klik op **Excel** of **CSV**. Het bestand wordt gedownload.",
      },
    ],
    resultaat: "Een bestand met nette kolommen, euro-opmaak en de bestelreferentie en kostenplaats, als jullie die gebruiken.",
    alsHetMisgaat: [
      { probleem: "Excel toont alles in één kolom.", oplossing: "Open het CSV-bestand via Gegevens > Uit tekst, of gebruik de Excel-export." },
    ],
    gerelateerd: ["bh-bestellingen-zoeken", "bh-bestellingen-per-medewerker", "begrip-kostenplaats"],
    bedoelingen: [
      "exporteren naar excel",
      "bestellingen downloaden",
      "csv van bestellingen",
      "lijst voor de boekhouding",
      "uitdraai van bestellingen",
      "bestellingen in een spreadsheet",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestellingen-weergave-bewaren",
    rollen: BH,
    recht: "orders.view_all",
    sectie: "bestellingen",
    pagina: PAGINA,
    route: "/orders",
    titel: "Een weergave bewaren en delen via de link",
    watEnWaarom:
      "Een periode met filters die je vaak gebruikt, bewaar je onder een eigen naam. En omdat alles in de link staat, kun je elk overzicht doorsturen aan een collega met dezelfde rechten.",
    stappen: [
      {
        tekst: "Stel de periode, filters en weergave in.",
      },
      {
        tekst: "Klik op **Weergaven**, typ een naam zoals \"Jassen Q3\" en klik op **Bewaar**.",
        opname: { view: "bh-bestellingen", helpId: "bestellingen-weergaven", alt: "De knop Weergaven rechtsboven" },
        toonMij: { route: "/orders", helpId: "bestellingen-weergaven" },
      },
      {
        tekst: "Om te delen: kopieer de link uit de adresbalk van je browser en stuur die door.",
      },
    ],
    resultaat: "De weergave staat onder Weergaven; een klik zet alles weer zoals toen.",
    gerelateerd: ["bh-bestellingen-zoeken"],
    bedoelingen: [
      "filter bewaren",
      "weergave opslaan",
      "overzicht delen met collega",
      "link naar gefilterde bestellingen",
      "favoriete zoekopdracht",
    ],
    laatstGecontroleerd: DATUM,
  },
];
