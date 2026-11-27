import type { Sop } from "@/handleiding/schema";

const D = "2026-11-04";

export const sops: Sop[] = [
  {
    id: "sa-bedrijf-aanmaken",
    rollen: ["superadmin"],
    sectie: "bedrijven",
    pagina: "admin-bedrijven",
    route: "/admin/companies/new",
    titel: "Een nieuw bedrijf aanmaken",
    watEnWaarom:
      "Elke klant is een bedrijf met een eigen portaal: eigen logo, kleuren, producten en medewerkers. Je maakt het bedrijf eerst aan en richt het daarna in via de tabbladen.",
    voorafNodig: ["Het logo (PNG of SVG) en de kleuren van de klant."],
    stappen: [
      {
        tekst: "Ga naar **Bedrijven** en klik rechtsboven op **Nieuw bedrijf**.",
        opname: { view: "sa-bedrijven", helpId: "bedrijven-nieuw", alt: "De knop Nieuw bedrijf op de pagina Bedrijven" },
      },
      {
        tekst: "Vul de **Bedrijfsnaam** in. Dit is de naam die medewerkers in hun portaal zien.",
        opname: { view: "sa-bedrijf-nieuw", helpId: "bedrijf-nieuw-naam", alt: "Het veld Bedrijfsnaam op het formulier Nieuw bedrijf" },
      },
      {
        tekst: "Upload het logo en kies de primaire en secundaire kleur. Rechts zie je direct een voorbeeld van de kop van het portaal.",
        opname: { view: "sa-bedrijf-nieuw", helpId: "bedrijf-nieuw-formulier", alt: "Het formulier met logo-upload, twee kleurkiezers en het voorbeeld rechts" },
      },
      { tekst: "Klik op **Bedrijf aanmaken**. Je komt op de pagina van het bedrijf, met de tabbladen om verder in te richten." },
    ],
    resultaat: "Het bedrijf bestaat en staat in de lijst Bedrijven. Het portaal werkt al in de gekozen huisstijl, maar heeft nog geen producten of medewerkers.",
    alsHetMisgaat: [
      { probleem: "De kleur is te licht voor witte tekst.", oplossing: "Pas de kleur later aan in het tabblad Instellingen en huisstijl; daar krijg je een contrastcontrole en een voorstel." },
      { probleem: "Je maakte per ongeluk twee keer hetzelfde bedrijf.", oplossing: "Verwijder het lege bedrijf via de Gevarenzone in het tabblad Instellingen en huisstijl." },
    ],
    gerelateerd: ["sa-nieuw-bedrijf-inrichten", "sa-bedrijf-instellingen", "sa-bedrijf-verwijderen"],
    bedoelingen: [
      "nieuw bedrijf aanmaken",
      "klant toevoegen",
      "nieuwe organisatie",
      "portaal aanmaken voor een klant",
      "bedrijf registreren",
      "huisstijl van een nieuwe klant",
    ],
    laatstGecontroleerd: D,
    populair: true,
  },
  {
    id: "sa-bedrijf-instellingen",
    rollen: ["superadmin"],
    sectie: "bedrijven",
    pagina: "admin-bedrijf",
    route: "/admin/companies",
    titel: "De instellingen, huisstijl en contactpersoon van een bedrijf aanpassen",
    watEnWaarom:
      "In het tabblad Instellingen en huisstijl regel je alles wat de beheerder van de klant zelf ook kan: gegevens, bestelvoorkeuren en huisstijl. Daarbovenop vul jij de contactpersoon bij Alvasi in, zodat de klant weet wie hij kan bellen.",
    stappen: [
      {
        tekst: "Ga naar **Bedrijven**, klik op het bedrijf en open het tabblad **Instellingen en huisstijl**.",
        opname: { view: "sa-bedrijf-tabs", helpId: "bedrijf-tabs", alt: "De tabbladen van een bedrijf met Instellingen en huisstijl" },
      },
      { tekst: "Bij **Bedrijfsgegevens** wijzig je de naam, de korte naam voor de zijbalk en de contactpersoon van het bedrijf met **Wijzig** per regel." },
      { tekst: "Vul bij **Je contactpersoon bij Alvasi** je naam, e-mail en telefoon in en klik op opslaan. De klant ziet dit in zijn Instellingen onder Algemeen." },
      { tekst: "Bij **Bestelvoorkeuren** zet je een bestelreferentie (bijvoorbeeld een PO-nummer) en kostenplaatsen aan als de klant dat wil." },
      { tekst: "Bij **Huisstijl** upload je logo en vierkant icoon en kies je de kleuren. Let op de contrastcontrole; is een kleur te licht, klik dan op **Gebruik voorstel**. Klik op **Huisstijl opslaan**." },
    ],
    resultaat: "Het portaal van de klant toont de nieuwe gegevens en huisstijl direct, voor alle medewerkers.",
    alsHetMisgaat: [
      { probleem: "Het logo staat onscherp of afgesneden in de zijbalk.", oplossing: "Upload een liggend logo van minimaal 400 pixels breed en een vierkant icoon van minimaal 128 pixels." },
      { probleem: "De klant ziet de contactpersoon niet.", oplossing: "Controleer of je hebt opgeslagen; de klant ziet het bij Instellingen onder Algemeen." },
    ],
    gerelateerd: ["sa-bedrijf-aanmaken", "sa-bedrijf-overige-tabs"],
    bedoelingen: [
      "huisstijl aanpassen van een klant",
      "logo wijzigen",
      "kleuren wijzigen",
      "contactpersoon bij alvasi invullen",
      "bedrijfsnaam wijzigen",
      "po-nummer aanzetten voor een klant",
      "kostenplaatsen instellen",
      "instellingen van een bedrijf",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-bedrijf-producten",
    rollen: ["superadmin"],
    sectie: "bedrijven",
    pagina: "admin-bedrijf",
    route: "/admin/companies",
    titel: "De producten van één bedrijf bekijken en een product toevoegen",
    watEnWaarom:
      "Het tabblad Producten toont alleen de producten van dit bedrijf, met status en prijs. Van hieruit maak je snel een nieuw product voor deze klant aan.",
    stappen: [
      {
        tekst: "Ga naar **Bedrijven**, klik op het bedrijf en open het tabblad **Producten**.",
        opname: { view: "sa-bedrijf-tabs", helpId: "bedrijf-tabs", alt: "De tabbladen van een bedrijf met Producten als derde" },
      },
      { tekst: "Klik op een product om het te bewerken, of op **Nieuw product** om er een toe te voegen. Kies bij het aanmaken dit bedrijf." },
      { tekst: "Let op de status op elke kaart: alleen producten met **Actief** staan in de winkel van de klant." },
    ],
    resultaat: "Je ziet precies welk assortiment deze klant heeft en wat daarvan online staat.",
    alsHetMisgaat: [
      { probleem: "Een product staat hier wel maar niet in de winkel.", oplossing: "Zet de status op Actief, of kijk of de categorie voor de functie van de medewerker zichtbaar is (tabblad Personeel, bij de functie onder Catalogus)." },
    ],
    gerelateerd: ["sa-product-aanmaken", "sa-product-status", "probleem-bedrijf-ziet-product-niet"],
    bedoelingen: [
      "producten van een klant zien",
      "welke producten heeft dit bedrijf",
      "product toevoegen aan een klant",
      "assortiment van een bedrijf",
      "product online bij een klant",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-bedrijf-personeel",
    rollen: ["superadmin"],
    sectie: "bedrijven",
    pagina: "admin-bedrijf",
    route: "/admin/companies",
    titel: "Medewerkers, functies en bestelregels van een bedrijf beheren",
    watEnWaarom:
      "Het tabblad Personeel is dezelfde werkruimte die de beheerder van de klant heeft: medewerkers, functies, bestelregels en het maandoverzicht. Jij gebruikt het om een klant op weg te helpen of iets voor hem te regelen.",
    stappen: [
      {
        tekst: "Ga naar **Bedrijven**, klik op het bedrijf en open het tabblad **Personeel**.",
        opname: { view: "sa-bedrijf-tabs", helpId: "bedrijf-tabs", alt: "De tabbladen van een bedrijf met Personeel als vierde" },
      },
      { tekst: "Bovenaan staat de balk **Bestelregels**: de bestelwijze (geen budget, euro of credits), maxima en de goedkeuringsdrempel. Klik op **Wijzigen** om ze in te stellen." },
      { tekst: "Op het tabblad **Medewerkers** voeg je iemand toe met **Nieuwe medewerker**, of klik je op een medewerker voor functie, budget, maten en wachtwoord." },
      { tekst: "Op het tabblad **Functies** stel je per functie de rechten, het budget, de maxima, de catalogus en het starterspakket in." },
      { tekst: "Alles wat je hier doet, werkt hetzelfde als voor de beheerder. De stappen staan in de handleiding voor beheerders; wissel bovenaan de handleiding naar **Beheerder**." },
    ],
    resultaat: "De klant heeft de medewerkers, functies en regels die jullie hebben afgesproken, ook als de beheerder het zelf nog niet kan.",
    alsHetMisgaat: [
      { probleem: "Je ziet geen budgetvelden.", oplossing: "De bestelwijze staat op Geen budget. Wijzig die eerst in de balk Bestelregels." },
    ],
    gerelateerd: ["sa-nieuw-bedrijf-inrichten", "sa-winkel-bekijken-als", "pagina-personeel"],
    bedoelingen: [
      "medewerker toevoegen voor een klant",
      "functie aanmaken bij een bedrijf",
      "budget instellen voor een klant",
      "bestelregels van een bedrijf",
      "wachtwoord van een medewerker van een klant",
      "credits aanzetten voor een klant",
      "personeel van een klant beheren",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-bedrijf-overige-tabs",
    rollen: ["superadmin"],
    sectie: "bedrijven",
    pagina: "admin-bedrijf",
    route: "/admin/companies",
    titel: "De tabbladen Bestellingen, Leveradressen en Startpagina gebruiken",
    watEnWaarom:
      "Naast producten en personeel heeft elk bedrijf drie tabbladen die je snel bij de juiste gegevens brengen: de bestellingen van dit bedrijf, de leveradressen en de startpagina met welkomsttekst en sfeerbeelden.",
    stappen: [
      {
        tekst: "Open het bedrijf via **Bedrijven**. Klik op het tabblad **Bestellingen** en dan op **Open het bestellingenoverzicht**. Je komt op Bestellingen met het filter al op dit bedrijf.",
        opname: { view: "sa-bedrijf-tabs", helpId: "bedrijf-tabs", alt: "De tabbladen van een bedrijf met Bestellingen, Leveradressen en Startpagina" },
      },
      { tekst: "Klik op **Leveradressen** om adressen toe te voegen, te bewerken, standaard te maken of te archiveren. Vul postcode en huisnummer in; straat en plaats worden opgezocht." },
      { tekst: "Klik op **Startpagina** voor de welkomsttekst, de sfeerbeelden boven de winkel en een mededeling met begin- en einddatum." },
    ],
    resultaat: "Je regelt de adressen en de startpagina van de klant op dezelfde manier als de beheerder dat zelf kan.",
    alsHetMisgaat: [
      { probleem: "Een adres kan niet gearchiveerd worden.", oplossing: "Het is het standaardadres. Maak eerst een ander adres standaard." },
    ],
    gerelateerd: ["sa-bestellingen-doorzoeken", "sa-bedrijf-instellingen"],
    bedoelingen: [
      "leveradres toevoegen voor een klant",
      "sfeerbeelden plaatsen",
      "welkomsttekst instellen",
      "mededeling in de winkel van een klant",
      "bestellingen van één bedrijf",
      "adres archiveren",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-bedrijf-jamespro-koppelen",
    rollen: ["superadmin"],
    sectie: "bedrijven",
    pagina: "admin-bedrijf",
    route: "/admin/companies",
    titel: "Een bedrijf koppelen aan een relatie in JamesPRO",
    watEnWaarom:
      "Bestellingen komen alleen op de juiste plek in JamesPRO terecht als het bedrijf is gekoppeld aan een relatie daar. Je koppelt één keer; daarna gaat elke goedgekeurde bestelling automatisch naar die relatie.",
    voorafNodig: ["De JamesPRO-koppeling is verbonden bij Integraties."],
    stappen: [
      {
        tekst: "Open het bedrijf via **Bedrijven** en klik op het tabblad **JamesPRO**.",
        opname: { view: "sa-bedrijf-tabs", helpId: "bedrijf-tabs", alt: "De tabbladen van een bedrijf met JamesPRO als zevende" },
      },
      {
        tekst: "Typ de naam van de relatie en klik op **Zoeken**. Klik bij de juiste relatie op **Koppelen**.",
        opname: { view: "sa-bedrijf-jamespro", helpId: "bedrijf-jamespro", alt: "Het blok JamesPRO-relatie met zoekveld, de knop Zoeken en Nieuwe relatie aanmaken" },
      },
      { tekst: "Bestaat de relatie nog niet in JamesPRO, klik dan op **Nieuwe relatie aanmaken in JamesPRO**. De relatie krijgt de naam van het bedrijf en wordt direct gekoppeld." },
      {
        tekst: "Controleer de groene melding **Gekoppeld aan JamesPRO-relatie #…**. Vanaf nu landen bestellingen daar.",
        opname: { view: "sa-bedrijf-jamespro-gekoppeld", helpId: "bedrijf-jamespro", alt: "De groene melding dat het bedrijf gekoppeld is, met de knop Ontkoppelen" },
      },
    ],
    resultaat: "Elke goedgekeurde bestelling van dit bedrijf wordt een project en taak bij deze relatie in JamesPRO.",
    alsHetMisgaat: [
      { probleem: "Er staat een gele melding over de Integraties-pagina.", oplossing: "Verbind Alvasi eerst met JamesPRO bij Integraties." },
      { probleem: "Zoeken vindt de relatie niet.", oplossing: "Zoek op een deel van de naam, of maak de relatie aan met de knop onderaan." },
      { probleem: "Verkeerde relatie gekoppeld.", oplossing: "Klik op Ontkoppelen en koppel opnieuw. Eerdere bestellingen verhuizen niet mee." },
    ],
    gerelateerd: ["sa-jamespro-koppelen", "sa-jamespro-per-bestelling", "begrip-jamespro"],
    bedoelingen: [
      "bedrijf koppelen aan jamespro",
      "relatie koppelen",
      "bestellingen komen bij de verkeerde relatie",
      "relatie aanmaken in jamespro",
      "ontkoppelen van een relatie",
      "jamespro per klant instellen",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-bedrijf-verwijderen",
    rollen: ["superadmin"],
    sectie: "bedrijven",
    pagina: "admin-bedrijf",
    route: "/admin/companies",
    titel: "Een bedrijf verwijderen",
    watEnWaarom:
      "Verwijderen haalt het bedrijf weg met alle producten, medewerkers en bestellingen. Dat is definitief. Doe dit alleen bij een testbedrijf of een klant die echt is gestopt en van wie niets bewaard hoeft te blijven.",
    voorafNodig: ["Een export van de bestellingen, als je die nog nodig hebt voor de administratie."],
    stappen: [
      { tekst: "Ga naar **Bestellingen**, filter op het bedrijf en exporteer wat je wilt bewaren." },
      {
        tekst: "Open het bedrijf, kies het tabblad **Instellingen en huisstijl** en scrol naar de **Gevarenzone** onderaan.",
        opname: { view: "sa-bedrijf-tabs", helpId: "bedrijf-tabs", alt: "De tabbladen van een bedrijf; de Gevarenzone staat onderaan Instellingen en huisstijl" },
      },
      { tekst: "Klik op **Bedrijf verwijderen**, lees de waarschuwing en klik op **Definitief verwijderen**." },
    ],
    resultaat: "Het bedrijf, zijn medewerkers, producten en bestellingen zijn weg. Medewerkers kunnen niet meer inloggen.",
    alsHetMisgaat: [
      { probleem: "Je wilt de klant alleen tijdelijk stopzetten.", oplossing: "Verwijder het bedrijf niet. Deactiveer de medewerkers in het tabblad Personeel; dan kan niemand inloggen en blijft alles bewaard." },
    ],
    gerelateerd: ["sa-bestellingen-doorzoeken", "sa-bedrijf-personeel"],
    bedoelingen: [
      "bedrijf verwijderen",
      "klant opzeggen",
      "testbedrijf weghalen",
      "klant stopt",
      "alles van een bedrijf wissen",
      "kan ik een klant tijdelijk uitzetten",
    ],
    laatstGecontroleerd: D,
  },
];
