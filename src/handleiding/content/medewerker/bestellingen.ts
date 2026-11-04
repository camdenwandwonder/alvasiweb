import type { Sop } from "@/handleiding/schema";

const DATUM = "2026-11-04";

export const bestellingen: Sop[] = [
  {
    id: "mw-status-volgen",
    rollen: ["medewerker", "beheerder"],
    sectie: "bestellingen",
    pagina: "pagina-mijn-bestellingen",
    route: "/orders",
    titel: "De status van je bestelling volgen",
    watEnWaarom:
      "Bij Mijn bestellingen zie je al je bestellingen met hun status. Zo weet je of een bestelling nog wacht op goedkeuring, in productie is, onderweg is of geleverd is. Afgewezen bestellingen staan er ook, met de reden.",
    stappen: [
      {
        tekst: "Ga naar **Bestellingen** in het menu links.",
        opname: { view: "mw-bestellingen", alt: "De pagina Mijn bestellingen met statustabs, een samenvatting en een lijst bestellingen" },
      },
      {
        tekst: "Kijk in de kolom **Status**: **Wacht op goedkeuring**, **In productie**, **Verzonden**, **Geleverd**, of **Afgewezen**.",
        opname: { view: "mw-bestellingen", helpId: "bestellingen-rij", alt: "Een rij in de lijst met bestelnummer, datum, inhoud, bedrag en status" },
      },
      {
        tekst: "Klik op een **statustab** boven de lijst, bijvoorbeeld **Wacht op goedkeuring**, om alleen die bestellingen te zien.",
        opname: { view: "mw-bestellingen", helpId: "bestellingen-tabs-status", alt: "De statustabs Alles, Wacht op goedkeuring, In productie, Verzonden en Geleverd met aantallen" },
      },
      {
        tekst: "Klik op een bestelling. Rechts opent een paneel met de artikelen, het adres, de goedkeuring en de **tijdlijn** van alle stappen.",
        },
    ],
    resultaat: "Je weet waar elke bestelling staat en wanneer er iets is veranderd.",
    alsHetMisgaat: [
      { probleem: "Een bestelling wacht al lang op goedkeuring.", oplossing: "Je leidinggevende heeft hem nog niet beoordeeld. Vraag het even na; je ziet bij Mijn profiel wie dat is." },
      { probleem: "Je bestelling is afgewezen.", oplossing: "Open hem; in de tijdlijn staat de toelichting. Met **Opnieuw in winkelwagen** kun je hem aangepast opnieuw plaatsen." },
    ],
    gerelateerd: ["mw-bestelling-annuleren", "mw-opnieuw-bestellen", "mw-bestellingen-zoeken-exporteren"],
    bedoelingen: [
      "waar is mijn bestelling",
      "status van mijn bestelling",
      "is mijn bestelling al verzonden",
      "is mijn bestelling goedgekeurd",
      "wanneer komt mijn bestelling",
      "mijn bestellingen bekijken",
      "bestelling volgen",
      "wacht op goedkeuring wat nu",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "mw-bestelling-annuleren",
    rollen: ["medewerker", "beheerder"],
    sectie: "bestellingen",
    pagina: "pagina-mijn-bestellingen",
    route: "/orders",
    titel: "Een bestelling annuleren zolang hij op goedkeuring wacht",
    watEnWaarom:
      "Zolang een bestelling nog op goedkeuring wacht, kun je hem zelf annuleren. Daarna niet meer: Alvasi is dan al bezig. Het budget of maximum dat de bestelling innam, komt direct weer vrij.",
    voorafNodig: ["De bestelling heeft de status Wacht op goedkeuring.", "Het recht 'Kan eigen bestellingen annuleren' (standaard aan)."],
    stappen: [
      {
        tekst: "Ga naar **Bestellingen** en klik op de tab **Wacht op goedkeuring**.",
        opname: { view: "mw-bestellingen", helpId: "bestellingen-tabs-status", alt: "De statustab Wacht op goedkeuring" },
      },
      {
        tekst: "Klik op de bestelling. Het paneel opent rechts.",
      },
      {
        tekst: "Klik onderaan op **Annuleren**. De status wordt **Geannuleerd** en de tijdlijn krijgt de regel 'Geannuleerd door besteller'.",
        },
    ],
    resultaat: "De bestelling is geannuleerd en telt niet meer mee voor je budget of maxima.",
    alsHetMisgaat: [
      { probleem: "Je ziet geen knop Annuleren.", oplossing: "De bestelling is al goedgekeurd of in productie. Neem dan contact op met je beheerder; die kan Alvasi vragen hem te stoppen." },
    ],
    gerelateerd: ["mw-status-volgen", "begrip-aanvraag"],
    bedoelingen: [
      "bestelling annuleren",
      "bestelling intrekken",
      "ik wil mijn bestelling terugdraaien",
      "verkeerd besteld",
      "aanvraag intrekken",
      "kan ik nog annuleren",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-proef-beoordelen",
    rollen: ["medewerker", "beheerder"],
    sectie: "bestellingen",
    pagina: "pagina-mijn-bestellingen",
    route: "/orders",
    titel: "Een proef goedkeuren of een wijziging vragen",
    watEnWaarom:
      "Bij sommige producten, zoals een bedrukte vlag, maakt Alvasi eerst een proef: een voorbeeld van het ontwerp. Pas als jij de proef goedkeurt, gaat het product in productie. Zo voorkom je een verkeerde bedrukking.",
    voorafNodig: ["Je bestelling bevat een product met 'Proef vooraf' en Alvasi heeft een proef toegevoegd."],
    stappen: [
      {
        tekst: "Ga naar **Bestellingen** en open de bestelling. Onder **Proeven** staat de proef met een versienummer.",
        },
      {
        tekst: "Klik op de proef om het bestand te bekijken.",
      },
      {
        tekst: "Klopt het? Klik op **Goedkeuren**. Klopt het niet? Klik op **Wijziging vragen**; Alvasi maakt dan een nieuwe versie.",
      },
    ],
    resultaat: "Bij goedkeuring gaat de bestelling in productie. Bij een wijziging krijg je een nieuwe proef.",
    alsHetMisgaat: [
      { probleem: "Je kunt de proef niet beoordelen.", oplossing: "Alleen de besteller en de goedkeurders van je bedrijf kunnen dat. Vraag je beheerder." },
    ],
    gerelateerd: ["begrip-proef", "mw-status-volgen"],
    bedoelingen: [
      "proef goedkeuren",
      "drukproef beoordelen",
      "ontwerp controleren",
      "wijziging vragen op proef",
      "proefdruk bekijken",
      "logo staat verkeerd op de proef",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-opnieuw-bestellen",
    rollen: ["medewerker", "beheerder"],
    sectie: "bestellingen",
    pagina: "pagina-mijn-bestellingen",
    route: "/orders",
    titel: "Een hele bestelling opnieuw bestellen, ook na een afwijzing",
    watEnWaarom:
      "Met één klik zet je alle producten van een eerdere bestelling terug in je winkelwagen, in dezelfde maten. Dat is handig bij een vervanging, en ook als een aanvraag is afgewezen en je hem aangepast opnieuw wilt indienen.",
    stappen: [
      {
        tekst: "Ga naar **Bestellingen** en klik op de bestelling.",
      },
      {
        tekst: "Klik onderaan op **Opnieuw bestellen** (bij een afgewezen bestelling: **Opnieuw in winkelwagen**). De producten gaan in je winkelwagen tegen de huidige prijzen.",
        },
      {
        tekst: "Je komt in je winkelwagen. Pas aantallen of maten aan en rond de bestelling af.",
      },
    ],
    resultaat: "De producten staan in je winkelwagen; een product dat niet meer bestaat, wordt gemeld en overgeslagen.",
    alsHetMisgaat: [
      { probleem: "Je ziet 'Niet meer beschikbaar: …'.", oplossing: "Dat product is uit het assortiment. De andere producten staan wel in je winkelwagen." },
    ],
    gerelateerd: ["mw-nogmaals-bestellen", "mw-bestelling-afronden"],
    bedoelingen: [
      "bestelling opnieuw plaatsen",
      "afgewezen bestelling opnieuw indienen",
      "zelfde bestelling nog een keer",
      "herbestellen",
      "opnieuw in winkelwagen",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-bestellingen-zoeken-exporteren",
    rollen: ["medewerker", "beheerder"],
    sectie: "bestellingen",
    pagina: "pagina-mijn-bestellingen",
    route: "/orders",
    titel: "Je bestellingen zoeken, filteren op periode en exporteren",
    watEnWaarom:
      "Heb je veel bestellingen, dan zoek je op nummer of product en kies je een periode. Je kunt je bestellingen ook exporteren naar Excel, bijvoorbeeld voor je eigen administratie.",
    stappen: [
      {
        tekst: "Ga naar **Bestellingen** en kies bovenaan een **periode**, bijvoorbeeld **Dit jaar** of **Vorige maand**.",
        opname: { view: "mw-bestellingen", helpId: "bestellingen-periode", alt: "De periodekeuze bovenaan de pagina Bestellingen" },
      },
      {
        tekst: "Typ in het **zoekvak** een bestelnummer, een product of een maat. De lijst filtert direct.",
        opname: { view: "mw-bestellingen", helpId: "bestellingen-zoek", alt: "Het zoekvak op de pagina Bestellingen" },
      },
      {
        tekst: "Klik rechtsboven op **Exporteren** en kies **Bestellingen** of **Bestelregels**, als Excel of CSV. Je krijgt precies wat je nu ziet.",
        opname: { view: "mw-bestellingen", helpId: "bestellingen-exporteren", alt: "De knop Exporteren rechtsboven op de pagina Bestellingen" },
      },
    ],
    resultaat: "Je ziet of downloadt alleen de bestellingen uit de gekozen periode die bij je zoekopdracht passen.",
    alsHetMisgaat: [
      { probleem: "Een oude bestelling ontbreekt.", oplossing: "Zet de periode op **Alles**." },
    ],
    gerelateerd: ["mw-status-volgen"],
    bedoelingen: [
      "bestelling zoeken op nummer",
      "bestellingen van vorig jaar",
      "overzicht van mijn bestellingen downloaden",
      "exporteren naar excel",
      "bestellingen filteren",
      "oude bestelling terugvinden",
    ],
    laatstGecontroleerd: DATUM,
  },
];
