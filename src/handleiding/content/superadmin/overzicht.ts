import type { Sop } from "@/handleiding/schema";

const D = "2026-11-04";

export const sops: Sop[] = [
  {
    id: "sa-nieuw-bedrijf-inrichten",
    rollen: ["superadmin"],
    sectie: "beginnen",
    pagina: "admin-bedrijven",
    route: "/admin/companies/new",
    titel: "Een nieuwe klant van begin tot eind inrichten",
    watEnWaarom:
      "Een nieuwe klant heeft een eigen portaal nodig: een bedrijf met huisstijl, producten, een eerste beheerder en een leveradres. In deze volgorde staat alles binnen een half uur klaar en kan de beheerder zelf verder met functies en budgetten.",
    voorafNodig: [
      "Het logo van de klant (PNG of SVG) en de huisstijlkleuren.",
      "De naam en het e-mailadres van de eerste beheerder bij de klant.",
      "De productfoto's en prijzen die jullie hebben afgesproken.",
    ],
    stappen: [
      {
        tekst: "Ga naar **Bedrijven** en klik op **Nieuw bedrijf**. Vul de naam in, upload het logo en kies de kleuren. Klik op **Bedrijf aanmaken**.",
        opname: { view: "sa-bedrijven", helpId: "bedrijven-nieuw", alt: "De knop Nieuw bedrijf rechtsboven op de pagina Bedrijven" },
      },
      {
        tekst: "Open het tabblad **Instellingen en huisstijl** en vul bij **Je contactpersoon bij Alvasi** je eigen naam, e-mail en telefoon in. De klant ziet dit in zijn instellingen.",
        opname: { view: "sa-bedrijf-tabs", helpId: "bedrijf-tabs", alt: "De tabbladen van een bedrijf, met Instellingen en huisstijl als tweede" },
      },
      {
        tekst: "Ga naar **Catalogus**, klik op **Nieuw product** en kies dit bedrijf. Maak zo elk product aan: prijs, foto's, maten en levertijd. Zet de status op **Actief**.",
        opname: { view: "sa-catalogus", helpId: "catalogus-nieuw", alt: "De knop Nieuw product in de catalogus" },
      },
      {
        tekst: "Terug bij het bedrijf: open het tabblad **Leveradressen** en voeg het hoofdadres toe als standaardadres.",
      },
      {
        tekst: "Open het tabblad **Personeel** en voeg de eerste beheerder toe met de functie **Beheerder**. Geef het wachtwoord persoonlijk door.",
        opname: { view: "sa-bedrijf-tabs", helpId: "bedrijf-tabs", alt: "De tabbladen van een bedrijf, met Personeel als vierde" },
      },
      {
        tekst: "Open het tabblad **JamesPRO** en koppel het bedrijf aan de juiste relatie, zodat bestellingen daar als project en taak binnenkomen.",
      },
      {
        tekst: "Klik in het tabblad **Personeel** bij de beheerder op **Bekijk de winkel als**. Je ziet nu precies wat de klant ziet. Klopt alles, dan is het portaal klaar.",
      },
    ],
    resultaat:
      "De klant heeft een werkend portaal in eigen huisstijl met producten en een beheerder die zelf medewerkers, functies en budgetten kan instellen.",
    alsHetMisgaat: [
      { probleem: "De beheerder ziet geen producten in de winkel.", oplossing: "Controleer of de producten de status Actief hebben en bij dit bedrijf horen." },
      { probleem: "Het logo staat vervormd in de zijbalk.", oplossing: "Upload bij Huisstijl ook een vierkant icoon; dat wordt in de smalle zijbalk gebruikt." },
      { probleem: "Bestellingen komen niet in JamesPRO.", oplossing: "Koppel het bedrijf eerst aan een relatie in het tabblad JamesPRO." },
    ],
    gerelateerd: ["sa-bedrijf-aanmaken", "sa-product-aanmaken", "sa-bedrijf-jamespro-koppelen", "sa-winkel-bekijken-als"],
    bedoelingen: [
      "nieuwe klant toevoegen",
      "nieuw bedrijf opzetten",
      "klant onboarden",
      "portaal klaarzetten voor een klant",
      "waar begin ik bij een nieuwe klant",
      "stappenplan nieuwe klant",
      "bedrijf inrichten",
      "eerste beheerder aanmaken voor een klant",
    ],
    laatstGecontroleerd: D,
    populair: true,
  },
  {
    id: "sa-overzicht-lezen",
    rollen: ["superadmin"],
    sectie: "overzicht",
    pagina: "admin-overzicht",
    route: "/admin",
    titel: "Het overzicht lezen en snel bij een bedrijf of bestelling komen",
    watEnWaarom:
      "Het overzicht is je startpunt: het aantal klanten, wat er recent is besteld en wat op goedkeuring wacht. Nieuwe bestellingen verschijnen hier live, zodat je ze niet mist.",
    stappen: [
      {
        tekst: "Ga naar **Overzicht**. Bovenaan staan drie kaarten: het aantal bedrijven, de recente bestellingen en hoeveel er op goedkeuring wachten.",
        opname: { view: "sa-overzicht", helpId: "admin-overzicht-kaarten", alt: "Drie kaarten met Bedrijven, Recente bestellingen en Wacht op goedkeuring" },
      },
      {
        tekst: "Kijk links bij **Activiteit**. Staat er **Live**, dan verschijnt elke nieuwe bestelling hier vanzelf, zonder de pagina te verversen.",
        opname: { view: "sa-overzicht", alt: "Het overzicht met de activiteitenlijst links en recente bestellingen rechts" },
      },
      {
        tekst: "Kijk rechts bij **Recente bestellingen**. Elke regel toont het bedrijf, de status en de artikelen.",
        opname: { view: "sa-overzicht", helpId: "admin-overzicht-recent", alt: "De lijst met recente bestellingen per bedrijf" },
      },
      {
        tekst: "Wil je een bestelling verwerken, ga dan naar **Productie**. Wil je zoeken of filteren, ga dan naar **Bestellingen**. Een bedrijf open je via **Bedrijven**.",
      },
    ],
    resultaat: "Je weet in één oogopslag of er iets op je wacht en waar je het verwerkt.",
    alsHetMisgaat: [
      { probleem: "Bij Activiteit staat Verbinden… en nooit Live.", oplossing: "Ververs de pagina. Blijft het staan, dan is de database tijdelijk niet bereikbaar." },
      { probleem: "Een bestelling die je verwacht staat er niet bij.", oplossing: "Het overzicht toont de laatste tien. Zoek hem op bij Bestellingen." },
    ],
    gerelateerd: ["sa-bestellingen-doorzoeken", "sa-productiebord-gebruiken"],
    bedoelingen: [
      "wat zie ik op het overzicht",
      "startpagina alvasi",
      "wat wacht er op mij",
      "nieuwe bestellingen zien",
      "live meldingen van bestellingen",
      "hoeveel klanten hebben we",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-bestellingen-doorzoeken",
    rollen: ["superadmin"],
    sectie: "bestellingen",
    pagina: "admin-bestellingen",
    route: "/admin/bestellingen",
    titel: "Alle bestellingen van alle bedrijven doorzoeken en exporteren",
    watEnWaarom:
      "Op Bestellingen zie je alles wat bij alle klanten is besteld, met filters op periode, bedrijf, medewerker, product en status. Zo beantwoord je vragen als 'hoeveel jassen bestelde Voorbeeldbedrijf dit jaar' en maak je een export voor de administratie.",
    stappen: [
      { tekst: "Ga naar **Bestellingen** in het menu. Bovenaan kies je de periode, bijvoorbeeld **Dit jaar** of **Vorige maand**." },
      { tekst: "Klik op het filter **Bedrijf** en kies een klant. Alle cijfers en de lijst gaan nu alleen over dat bedrijf." },
      { tekst: "Zoek in het zoekvak op bestelnummer, naam, product of maat. Je kunt meerdere bestelnummers tegelijk zoeken, gescheiden door een komma." },
      { tekst: "Wissel bovenaan tussen **Bestellingen**, **Per medewerker** en **Per product**. Per product zie je de aantallen per maat: handig voor de inkoop." },
      { tekst: "Klik op een bestelling om het zijpaneel te openen. Daar kun je goedkeuren, afwijzen of een pakbon printen." },
      { tekst: "Klik op **Exporteren** en kies **Bestellingen** of **Bestelregels** als Excel of CSV. De export bevat precies de selectie die je ziet." },
    ],
    resultaat: "Je hebt het antwoord op je vraag, of een Excel-bestand met exact de bestellingen die je selecteerde.",
    alsHetMisgaat: [
      { probleem: "Je ziet minder bestellingen dan verwacht.", oplossing: "Kijk naar de periode bovenaan en de filterchips. Klik op Alles wissen om opnieuw te beginnen." },
      { probleem: "Een open bestelling valt buiten de periode.", oplossing: "Er verschijnt een melding met het aantal; klik op Toon ze." },
    ],
    gerelateerd: ["sa-overzicht-lezen", "sa-rapportages-lezen", "sa-pakbon-printen"],
    bedoelingen: [
      "alle bestellingen zien",
      "bestelling zoeken op nummer",
      "wat bestelde een klant dit jaar",
      "bestellingen exporteren naar excel",
      "filteren op bedrijf",
      "hoeveel jassen zijn er besteld",
      "wie bestelde wat bij een klant",
      "export voor de administratie",
      "bestelling terugvinden",
    ],
    laatstGecontroleerd: D,
  },
];
