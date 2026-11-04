import type { Probleem } from "@/handleiding/schema";

const DATUM = "2026-11-04";

export const problemen: Probleem[] = [
  {
    id: "probleem-inloggen",
    rollen: ["medewerker", "beheerder"],
    vraag: "Ik kan niet inloggen of ben mijn wachtwoord vergeten",
    oorzaak:
      "Meestal een typefout in het e-mailadres of wachtwoord, of een wachtwoord dat je niet meer weet. Je kunt zelf geen nieuw wachtwoord opvragen; dat doet je beheerder. Soms is het portaal even niet bereikbaar.",
    oplossing: [
      "Controleer het e-mailadres (je werkadres) en let op hoofdletters en spaties in het wachtwoord.",
      "Vraag je beheerder om een nieuw wachtwoord; die stelt het in bij Personeel.",
      "Zie je 'Failed to fetch' of laadt de pagina niet? Probeer het over een paar minuten opnieuw en meld het bij je beheerder als het blijft.",
      "Ben je gedeactiveerd (uit dienst)? Dan kun je niet meer inloggen; je beheerder kan je weer activeren.",
    ],
    gerelateerd: ["mw-inloggen", "mw-wachtwoord-wijzigen"],
    bedoelingen: ["ik kan niet inloggen", "wachtwoord vergeten", "inloggen lukt niet", "failed to fetch", "account geblokkeerd"],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "probleem-aanvraag-waarom",
    rollen: ["medewerker", "beheerder"],
    vraag: "Mijn bestelling werd een aanvraag. Waarom?",
    oorzaak:
      "Een bestelling wordt een aanvraag als een regel van je bedrijf dat vraagt: je gaat boven je budget, boven het maximum van een product, je koos een ander leveradres, het product vraagt altijd goedkeuring, je functie vraagt altijd goedkeuring, of het bedrag ligt boven een drempel.",
    oplossing: [
      "Kijk vóór het plaatsen in het overzicht op de afrondpagina: daar staat de reden al, bij 'Gaat ter goedkeuring'.",
      "Wil je het vermijden? Verlaag het aantal, kies het standaardadres of zet een product bij Bewaard voor later.",
      "Een aanvraag is geen probleem: je leidinggevende beoordeelt hem meestal snel. Je ziet de status bij Mijn bestellingen.",
    ],
    gerelateerd: ["begrip-aanvraag", "mw-budget-vooraf", "mw-reden-aanvraag"],
    bedoelingen: [
      "waarom wacht mijn bestelling",
      "mijn bestelling wacht op goedkeuring",
      "bestelling staat op wachten",
      "bestelling blijft hangen","waarom is mijn bestelling een aanvraag", "wacht op goedkeuring waarom", "goedkeuring nodig", "mijn bestelling gaat niet direct door"],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "probleem-product-niet-zichtbaar",
    rollen: ["medewerker", "beheerder"],
    vraag: "Ik zie een product niet in de winkel",
    oorzaak:
      "Of je filtert erop weg (zoekwoord, categorie of maat), of het product is voor jouw functie niet zichtbaar. Je bedrijf bepaalt per functie welke categorieën je ziet. Soms heeft Alvasi het product tijdelijk op concept gezet.",
    oplossing: [
      "Wis het zoekvak en zet de categorie op Alles en de maat op Alle maten.",
      "Kijk bij Mijn profiel welke functie je hebt; vraag je beheerder of de categorie voor die functie zichtbaar is.",
      "Blijft het weg? Dan is het product niet actief. Je beheerder kan dat bij Alvasi navragen.",
    ],
    gerelateerd: ["mw-catalogus-per-functie", "mw-filteren-sorteren"],
    bedoelingen: ["product ontbreekt", "ik zie de jas niet", "product is weg", "collega ziet meer dan ik", "assortiment klopt niet"],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "probleem-niet-bestelbaar",
    rollen: ["medewerker", "beheerder"],
    vraag: "Ik kan een product niet bestellen: 'er is voor jou geen maximum ingesteld'",
    oorzaak:
      "Je bedrijf laat alleen producten bestellen waarvoor een maximum is ingesteld, en voor dit product is er voor jouw functie geen maximum. Zonder maximum is het dus niet bestelbaar.",
    oplossing: [
      "Vraag je beheerder een maximum voor dit product in te stellen bij jouw functie, of een uitzondering voor jou.",
      "Heb je het product echt nodig? Vraag je beheerder het eenmalig namens jou te bestellen.",
    ],
    gerelateerd: ["begrip-maximum", "mw-maximum-begrijpen"],
    bedoelingen: ["niet bestelbaar", "geen maximum ingesteld", "kan dit product niet bestellen", "knop werkt niet"],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "probleem-maat-ontbreekt",
    rollen: ["medewerker", "beheerder"],
    vraag: "Mijn maat staat niet bij het product",
    oorzaak:
      "Het product wordt niet in alle maten gemaakt, of je maat ligt buiten het bereik (bijvoorbeeld een broekmaat 58 terwijl het product tot 56 gaat). Een doorgestreepte maat in het productpaneel bestaat niet voor dat product.",
    oplossing: [
      "Kijk in de maattabel of een naastgelegen maat past.",
      "Vraag je beheerder of Alvasi het product in jouw maat kan leveren; soms is dat als aanvraag mogelijk.",
    ],
    gerelateerd: ["mw-maattabel-bekijken", "mw-maten-invullen"],
    bedoelingen: ["mijn maat staat er niet", "maat ontbreekt", "maat doorgestreept", "te kleine maten", "ik heb een afwijkende maat"],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "probleem-budget-klopt-niet",
    rollen: ["medewerker", "beheerder"],
    vraag: "Mijn budget of maximum klopt niet",
    oorzaak:
      "Bestellingen die nog op goedkeuring wachten tellen al mee, net als bestellingen in productie. Afgewezen en geannuleerde bestellingen niet. Je budget vernieuwt pas op de vernieuwdatum. Een uitzondering of extra budget zie je terug bij Mijn profiel.",
    oplossing: [
      "Kijk bij Mijn bestellingen onder Wacht op goedkeuring en In productie wat er nog meetelt.",
      "Controleer bij Mijn profiel de vernieuwdatum en eventueel extra budget.",
      "Klopt het dan nog niet? Vraag je beheerder; die ziet precies welke regel voor jou geldt.",
    ],
    gerelateerd: ["begrip-budget", "begrip-maximum", "mw-budget-rechten-bekijken"],
    bedoelingen: ["budget klopt niet", "mijn tegoed is lager dan verwacht", "maximum telt verkeerd", "budget niet vernieuwd", "credits kloppen niet"],
    laatstGecontroleerd: DATUM,
  },
];
