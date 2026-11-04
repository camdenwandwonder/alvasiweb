import type { Sop } from "@/handleiding/schema";

const DATUM = "2026-11-04";

export const profiel: Sop[] = [
  {
    id: "mw-maattabel-bekijken",
    rollen: ["medewerker", "beheerder"],
    sectie: "profiel",
    pagina: "pagina-mijn-profiel",
    route: "/profile",
    titel: "De maattabel gebruiken om je maat te bepalen",
    watEnWaarom:
      "De maattabel vertaalt centimeters naar een maat. Meet een kledingstuk dat goed zit, of meet jezelf, en vergelijk. Alvasi vult de tabel per maatsysteem in; bij sommige producten hoort een eigen tabel.",
    stappen: [
      {
        tekst: "Ga naar **Mijn profiel** en klik bij **Mijn maten** op **Maattabel bekijken** naast het maatsysteem.",
        opname: { view: "mw-profiel", helpId: "profiel-maattabel", alt: "De link Maattabel bekijken bij het maatsysteem Kleding" },
      },
      {
        tekst: "Zoek in de tabel de rij met jouw maten, bijvoorbeeld borstomvang 104–112 cm, en lees de maat af: L.",
      },
      {
        tekst: "Sluit de tabel en klik op die maat. Twijfel je tussen twee maten, kies dan de grotere.",
      },
    ],
    resultaat: "Je hebt een maat gekozen die bij je lichaamsmaten past.",
    alsHetMisgaat: [
      { probleem: "Er is geen link Maattabel bekijken.", oplossing: "Alvasi heeft voor dit maatsysteem nog geen tabel ingevuld. Vraag je beheerder of kies op basis van een kledingstuk dat goed past." },
    ],
    gerelateerd: ["mw-maten-invullen", "mw-product-bekijken"],
    bedoelingen: [
      "maattabel",
      "welke maat ben ik",
      "maten in centimeters",
      "borstomvang naar maat",
      "maat bepalen",
      "ik weet mijn maat niet",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-budget-rechten-bekijken",
    rollen: ["medewerker", "beheerder"],
    sectie: "profiel",
    pagina: "pagina-mijn-profiel",
    route: "/profile",
    titel: "Je budget, maxima en rechten bekijken",
    watEnWaarom:
      "Onder Mijn budget en rechten staat rustig op een rij wat je mag: hoeveel budget of credits je nog hebt, hoeveel je van elk product nog mag bestellen, wie je aanvragen beoordeelt en wat je functie mag.",
    stappen: [
      {
        tekst: "Ga naar **Mijn profiel** en scrol naar **Mijn budget en rechten**.",
        opname: { view: "mw-profiel", helpId: "profiel-budget", alt: "Het blok Mijn budget en rechten met budgetbalk, maxima, goedkeuring en rechten" },
      },
      {
        tekst: "Lees de **budgetbalk**: hoeveel je nog over hebt en wanneer het budget vernieuwt.",
      },
      {
        tekst: "Lees **Maximum per product**: per product hoeveel je er nog mag bestellen in de periode.",
        opname: { view: "mw-profiel", helpId: "profiel-maxima", alt: "Het lijstje Maximum per product met Polo nog 2 van 3 dit jaar" },
      },
      {
        tekst: "Lees **Goedkeuring**: wie je aanvragen beoordeelt. En **Wat je functie mag**: je rechten in gewone taal.",
      },
    ],
    resultaat: "Je weet precies wat je kunt bestellen en bij wie je terechtkunt.",
    alsHetMisgaat: [
      { probleem: "Er staat 'Er is voor jou geen budget ingesteld'.", oplossing: "Je bedrijf werkt met budgetten, maar jouw functie heeft er nog geen. Je kunt bestellen; elke bestelling wordt dan een aanvraag. Vraag je beheerder." },
    ],
    gerelateerd: ["begrip-budget", "begrip-maximum", "begrip-functie", "mw-meer-budget-aanvragen"],
    bedoelingen: [
      "hoeveel budget heb ik",
      "wat mag ik bestellen",
      "mijn rechten bekijken",
      "wie keurt mijn bestellingen goed",
      "mijn functie",
      "hoeveel credits heb ik nog",
      "wanneer krijg ik nieuw budget",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-meer-budget-aanvragen",
    rollen: ["medewerker", "beheerder"],
    sectie: "profiel",
    pagina: "pagina-mijn-profiel",
    route: "/profile",
    titel: "Meer budget aanvragen",
    watEnWaarom:
      "Is je budget op of te laag voor wat je nodig hebt, dan kun je extra budget aanvragen. Je leidinggevende beoordeelt de aanvraag. Na goedkeuring komt het extra budget direct bij je budget voor deze periode.",
    voorafNodig: ["Je bedrijf werkt met een budget in euro of credits."],
    stappen: [
      {
        tekst: "Ga naar **Mijn profiel** en klik onder **Mijn budget en rechten** op **Meer budget aanvragen**. Dat kan ook via het budget rechtsboven.",
        opname: { view: "mw-profiel", helpId: "profiel-budget-aanvragen", alt: "De knop Meer budget aanvragen in het blok Mijn budget en rechten" },
      },
      {
        tekst: "Vul het **bedrag** (of aantal credits) in en een duidelijke **reden**, bijvoorbeeld 'Nieuwe werkzaamheden buiten, winterjas nodig'.",
      },
      {
        tekst: "Klik op **Aanvraag versturen**. Je beheerder krijgt een melding bij Goedkeuringen.",
      },
    ],
    resultaat: "Na goedkeuring zie je het extra budget bij je budget: 'Inclusief € 100 extra budget'.",
    alsHetMisgaat: [
      { probleem: "Je ziet de knop niet.", oplossing: "Je bedrijf werkt zonder budget (alleen maxima) of je hebt geen budget. Vraag het je beheerder rechtstreeks." },
      { probleem: "De aanvraag is afgewezen.", oplossing: "Je ziet de toelichting van je beheerder. Overleg en dien eventueel een nieuwe aanvraag in." },
    ],
    gerelateerd: ["begrip-budget", "mw-reden-aanvraag", "mw-budget-rechten-bekijken"],
    bedoelingen: [
      "meer budget aanvragen",
      "mijn budget is op",
      "extra tegoed vragen",
      "budget verhogen",
      "ik heb meer credits nodig",
      "budgetaanvraag",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-gegevens-wijzigen",
    rollen: ["medewerker", "beheerder"],
    sectie: "profiel",
    pagina: "pagina-mijn-profiel",
    route: "/profile",
    titel: "Je naam of telefoonnummer wijzigen",
    watEnWaarom:
      "Je naam staat op je bestellingen en de pakbon; je telefoonnummer helpt bij vragen over een levering. Je e-mailadres is ook je inlognaam en wijzig je via je beheerder.",
    stappen: [
      {
        tekst: "Ga naar **Mijn profiel** en scrol naar **Persoonlijke gegevens**.",
        opname: { view: "mw-profiel", helpId: "profiel-gegevens", alt: "Het blok Persoonlijke gegevens met naam, telefoon en e-mail" },
      },
      {
        tekst: "Klik achter **Naam** of **Telefoon** op **Wijzig**, pas de tekst aan en klik op **Opslaan**.",
      },
    ],
    resultaat: "Je gegevens zijn bijgewerkt; je nieuwe naam staat op je volgende bestellingen.",
    alsHetMisgaat: [
      { probleem: "Je e-mailadres klopt niet.", oplossing: "Vraag je beheerder; die past het aan bij Personeel. Je logt daarna in met het nieuwe adres." },
    ],
    gerelateerd: ["mw-wachtwoord-wijzigen"],
    bedoelingen: [
      "naam wijzigen",
      "telefoonnummer toevoegen",
      "mijn gegevens aanpassen",
      "e-mailadres wijzigen",
      "profiel bewerken",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-wachtwoord-wijzigen",
    rollen: ["medewerker", "beheerder"],
    sectie: "profiel",
    pagina: "pagina-mijn-profiel",
    route: "/profile",
    titel: "Je wachtwoord wijzigen of overal uitloggen",
    watEnWaarom:
      "Kies een eigen wachtwoord in plaats van het wachtwoord dat je van je beheerder kreeg. Denk je dat iemand anders je account gebruikt, log dan in één keer uit op al je apparaten.",
    voorafNodig: ["Je huidige wachtwoord."],
    stappen: [
      {
        tekst: "Ga naar **Mijn profiel** en scrol naar **Beveiliging**.",
        opname: { view: "mw-profiel", helpId: "profiel-beveiliging", alt: "Het blok Beveiliging met de knoppen Wachtwoord wijzigen, Overal uitloggen en Uitloggen" },
      },
      {
        tekst: "Klik op **Wachtwoord wijzigen**. Vul je **huidige wachtwoord** in, dan twee keer het **nieuwe** (minimaal 8 tekens), en klik op **Opslaan**.",
        opname: { view: "mw-profiel", helpId: "profiel-wachtwoord", alt: "De knop Wachtwoord wijzigen" },
      },
      {
        tekst: "Wil je overal uitloggen? Klik op **Overal uitloggen** en bevestig. Je wordt op alle apparaten uitgelogd, ook hier, en logt opnieuw in.",
        opname: { view: "mw-profiel", helpId: "profiel-overal-uitloggen", alt: "De knop Overal uitloggen" },
      },
    ],
    resultaat: "Je nieuwe wachtwoord werkt direct; oude sessies op andere apparaten zijn beëindigd als je daarvoor koos.",
    alsHetMisgaat: [
      { probleem: "'Je huidige wachtwoord klopt niet.'", oplossing: "Probeer het opnieuw. Weet je het niet meer, dan stelt je beheerder een nieuw wachtwoord in." },
      { probleem: "Het nieuwe wachtwoord wordt geweigerd.", oplossing: "Gebruik minimaal 8 tekens en kies een ander wachtwoord dan je huidige." },
    ],
    gerelateerd: ["mw-inloggen", "probleem-inloggen"],
    bedoelingen: [
      "wachtwoord wijzigen",
      "nieuw wachtwoord instellen",
      "overal uitloggen",
      "uitloggen op andere apparaten",
      "mijn account beveiligen",
      "iemand anders gebruikt mijn account",
    ],
    laatstGecontroleerd: DATUM,
  },
];
