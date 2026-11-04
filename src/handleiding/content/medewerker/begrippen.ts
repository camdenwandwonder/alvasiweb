import type { Begrip } from "@/handleiding/schema";

export const begrippen: Begrip[] = [
  {
    id: "begrip-budget",
    term: "Budget",
    rollen: ["medewerker", "beheerder", "superadmin"],
    uitleg:
      "Het bedrag in euro dat je per periode mag besteden, bijvoorbeeld € 500 per jaar. Elke bestelling gaat ervan af, ook een bestelling die nog op goedkeuring wacht. Afgewezen of geannuleerde bestellingen tellen niet mee. Op de vernieuwdatum begint het budget opnieuw. Ga je erover, dan wordt je bestelling een aanvraag.",
    gerelateerd: ["begrip-credits", "begrip-aanvraag", "mw-kop-begrijpen"],
    bedoelingen: ["wat is budget", "tegoed", "saldo", "hoeveel mag ik uitgeven", "budget per jaar"],
  },
  {
    id: "begrip-credits",
    term: "Credits",
    rollen: ["medewerker", "beheerder", "superadmin"],
    uitleg:
      "Sommige bedrijven werken met credits (punten) in plaats van euro's. Je krijgt dan een aantal credits per periode en elk product kost een aantal credits. Je ziet alleen credits, geen euro's. Verder werkt het precies als een budget.",
    gerelateerd: ["begrip-budget"],
    bedoelingen: ["wat zijn credits", "punten", "tokens", "hoeveel credits kost een jas", "credits in plaats van euro"],
  },
  {
    id: "begrip-maximum",
    term: "Maximum per product",
    rollen: ["medewerker", "beheerder", "superadmin"],
    uitleg:
      "Hoeveel stuks van een product je per periode mag bestellen, bijvoorbeeld 3 polo's per jaar. Op de productkaart staat 'Nog 2 van 3 dit jaar'. Is het maximum bereikt, dan kun je nog bestellen, maar als aanvraag. Je beheerder stelt maxima in per functie, met soms een uitzondering voor jou.",
    gerelateerd: ["begrip-aanvraag", "mw-maximum-begrijpen"],
    bedoelingen: ["wat is een maximum", "limiet per product", "hoeveel mag ik bestellen", "quotum", "nog 2 van 3"],
  },
  {
    id: "begrip-aanvraag",
    term: "Aanvraag",
    rollen: ["medewerker", "beheerder", "superadmin"],
    uitleg:
      "Een bestelling die eerst goedgekeurd moet worden door een leidinggevende. Dat gebeurt als je boven je budget of je maximum gaat, een ander leveradres kiest, een product bestelt dat altijd goedkeuring vraagt, of als je functie dat vereist. Tot de beoordeling kun je een aanvraag zelf annuleren. Na goedkeuring gaat hij in productie; bij afwijzing zie je de reden.",
    gerelateerd: ["begrip-budget", "begrip-maximum", "mw-reden-aanvraag", "mw-bestelling-annuleren"],
    bedoelingen: ["wat is een aanvraag", "goedkeuring nodig", "wacht op goedkeuring", "verzoek", "waarom moet mijn bestelling goedgekeurd worden"],
  },
  {
    id: "begrip-functie",
    term: "Functie",
    rollen: ["medewerker", "beheerder", "superadmin"],
    uitleg:
      "Je functie, zoals Monteur of Receptie, bepaalt wat je in het portaal mag en ziet: welke producten, welk budget of welke maxima, en of je bestellingen goedgekeurd moeten worden. Je beheerder stelt dat per functie in. Bij Mijn profiel zie je wat jouw functie mag.",
    gerelateerd: ["mw-budget-rechten-bekijken", "mw-catalogus-per-functie"],
    bedoelingen: ["wat is een functie", "rol", "rechten", "waarom zie ik iets niet", "wat mag ik"],
  },
  {
    id: "begrip-starterspakket",
    term: "Starterspakket",
    rollen: ["medewerker", "beheerder", "superadmin"],
    uitleg:
      "De set producten die bij jouw functie hoort, bijvoorbeeld twee polo's en een jas. Je beheerder stelt hem samen. In de winkel staat hij bovenaan en leg je hem in één keer in je winkelwagen, in jouw maat. Soms hoort er een eenmalig extra budget bij: het welkomstpakket.",
    gerelateerd: ["mw-starterspakket", "begrip-budget"],
    bedoelingen: ["starterspakket", "welkomstpakket", "basispakket", "nieuw in dienst", "startpakket"],
  },
  {
    id: "begrip-proef",
    term: "Proef",
    rollen: ["medewerker", "beheerder", "superadmin"],
    uitleg:
      "Een voorbeeld van het ontwerp dat Alvasi maakt vóór de productie, bijvoorbeeld van een vlag met jouw logo. Producten met 'Proef vooraf' gaan pas in productie als de proef is goedgekeurd. Je beoordeelt de proef bij de bestelling: goedkeuren of een wijziging vragen.",
    gerelateerd: ["mw-proef-beoordelen"],
    bedoelingen: ["wat is een proef", "drukproef", "ontwerp goedkeuren", "proefdruk"],
  },
  {
    id: "begrip-bestelreferentie",
    term: "Bestelreferentie en kostenplaats",
    rollen: ["medewerker", "beheerder", "superadmin"],
    uitleg:
      "Een kenmerk dat je bedrijf bij een bestelling wil vastleggen, zoals een PO-nummer of een afdeling. Je bedrijf bepaalt of je het moet invullen. Het staat op de bestelling, de pakbon en in exports, zodat de kosten op de juiste plek terechtkomen.",
    gerelateerd: ["mw-bestelling-afronden"],
    bedoelingen: ["po-nummer", "bestelreferentie", "kostenplaats", "referentie invullen", "inkoopnummer"],
  },
];
