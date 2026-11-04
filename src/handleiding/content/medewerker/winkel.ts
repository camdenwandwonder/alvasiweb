import type { Sop } from "@/handleiding/schema";

const DATUM = "2026-11-04";

export const winkel: Sop[] = [
  {
    id: "mw-product-zoeken",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkel",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Een product zoeken",
    watEnWaarom:
      "Het zoekvak bovenaan de winkel zoekt in productnamen en toont meteen suggesties met een foto. Zo vind je een jas of polo zonder te bladeren.",
    stappen: [
      {
        tekst: "Ga naar **Winkel** en klik in het vak **Zoek een product**.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-zoek", alt: "Het zoekvak bovenaan de winkel" },
      },
      {
        tekst: "Typ een deel van de naam, bijvoorbeeld 'jas'. Onder het vak verschijnen suggesties met foto, categorie en prijs.",
      },
      {
        tekst: "Klik op een suggestie om het product direct te openen, of druk op Enter om alle passende producten in het raster te zien.",
      },
      {
        tekst: "Klik op het kruisje in het zoekvak om de zoekopdracht te wissen.",
      },
    ],
    resultaat: "Je ziet alleen de producten die bij je zoekwoord passen; het aantal staat boven het raster.",
    alsHetMisgaat: [
      { probleem: "Je vindt niets.", oplossing: "Probeer een korter woord ('polo' in plaats van 'polo navy'). Staat het product er echt niet, dan is het misschien niet voor jouw functie zichtbaar." },
    ],
    gerelateerd: ["mw-filteren-sorteren", "probleem-product-niet-zichtbaar"],
    bedoelingen: [
      "product zoeken",
      "waar vind ik de jassen",
      "ik zoek een polo",
      "zoeken in de winkel",
      "product vinden",
      "artikel opzoeken",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "mw-filteren-sorteren",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkel",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Filteren op categorie en maat, sorteren, en wisselen tussen raster en lijst",
    watEnWaarom:
      "Met de knoppen boven het raster beperk je wat je ziet. Het maatfilter staat standaard op jouw eigen maat, zodat je alleen producten ziet die in jouw maat bestaan. De lijstweergave is handig als je snel aantallen wilt invullen.",
    stappen: [
      {
        tekst: "Klik onder het zoekvak op een **categorie**, bijvoorbeeld **Kleding**. Het getal erachter is het aantal producten.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-filter-categorie", alt: "De rij categoriechips: Alles, Kleding, Reclame, Veiligheid" },
      },
      {
        tekst: "Kies bij **Maat** een andere maat of **Alle maten**. Producten in één formaat (zoals een vlag) blijven altijd zichtbaar.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-filter-maat", alt: "De knop Maat met de gekozen maat L (jouw maat)" },
      },
      {
        tekst: "Kies bij **Aanbevolen** een andere volgorde: op naam, of op prijs van laag naar hoog.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-sorteer", alt: "De sorteerknop met de keuze Aanbevolen" },
      },
      {
        tekst: "Klik rechts op het **lijst-icoon** voor een compacte lijst met per product een maat- en aantalveld. Het raster-icoon zet het terug.",
        opname: { view: "mw-winkel-lijst", helpId: "winkel-weergave", alt: "De twee knoppen om tussen raster en lijst te wisselen" },
      },
    ],
    resultaat: "Het raster toont alleen wat bij je keuze past. De keuze staat in de link, dus je kunt hem doorsturen of als bladwijzer bewaren.",
    alsHetMisgaat: [
      { probleem: "Je ziet geen maatfilter.", oplossing: "Er zijn geen producten met maten in je winkel, of je hebt nog geen maten ingevuld. Vul ze in bij Mijn profiel." },
      { probleem: "Alles is leeg na filteren.", oplossing: "Klik op **Alle filters wissen** onder het raster." },
    ],
    gerelateerd: ["mw-product-zoeken", "mw-maten-invullen"],
    bedoelingen: [
      "alleen kleding tonen",
      "filteren op maat",
      "sorteren op prijs",
      "lijstweergave",
      "raster of lijst",
      "producten per categorie",
      "alleen mijn maat zien",
      "goedkoopste eerst",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-product-bekijken",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkel",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Een product bekijken: foto's, maten, levertijd en bijzonderheden",
    watEnWaarom:
      "Klik je op een productkaart, dan opent rechts een paneel met alles over dat product. Je ziet er de foto's, de maattabel, de levertijd en of het product goedkeuring of een proef nodig heeft. De winkel blijft eronder staan.",
    stappen: [
      {
        tekst: "Klik in de winkel op de **naam of foto** van een product. Het productpaneel opent rechts.",
        opname: { view: "mw-winkel-paneel", helpId: "winkel-paneel", alt: "Het productpaneel van de softshell jas, rechts over de winkel" },
      },
      {
        tekst: "Bekijk bovenin de **foto's**: klik op een kleine foto om die groot te zien.",
      },
      {
        tekst: "Lees onder de prijs wat voor jou geldt, bijvoorbeeld 'Nog 1 van 1 dit jaar'. Bij de maten staat een label **jouw maat**.",
        opname: { view: "mw-winkel-paneel", helpId: "winkel-paneel-maat", alt: "De maatknoppen S tot en met XXL; bij L staat het label jouw maat" },
      },
      {
        tekst: "Klik op **Maattabel** om de maattabel te openen. Jouw gekozen maat is gemarkeerd.",
        opname: { view: "mw-winkel-paneel", helpId: "winkel-paneel-maattabel", alt: "De link Maattabel naast het kopje Maat" },
      },
      {
        tekst: "Kijk onderaan naar de **levertijd** en de meldingen 'Je krijgt eerst een proef' of 'Deze bestelling gaat ter goedkeuring'.",
      },
      {
        tekst: "Sluit het paneel met het kruisje of met de toets Escape.",
      },
    ],
    resultaat: "Je weet wat het product is, wat het kost of van je budget afgaat, en wat er na het bestellen gebeurt.",
    alsHetMisgaat: [
      { probleem: "Er staat 'Maximum bereikt, aanvragen kan'.", oplossing: "Je hebt dit product zo vaak besteld als mag in deze periode. Bestellen kan nog, maar dan als aanvraag voor je leidinggevende." },
    ],
    gerelateerd: ["mw-in-winkelwagen", "mw-maximum-begrijpen", "begrip-proef", "begrip-aanvraag"],
    bedoelingen: [
      "productinformatie bekijken",
      "foto's van een product",
      "wat is de levertijd",
      "maattabel bekijken",
      "productpaneel openen",
      "details van een jas",
      "wanneer wordt het geleverd",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-in-winkelwagen",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkel",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Een product in je winkelwagen leggen",
    watEnWaarom:
      "Staat je maat in je profiel, dan leg je een product met één klik in je winkelwagen. Zo niet, dan kies je de maat in het productpaneel. Het aantal in de winkelwagen rechtsboven springt mee.",
    stappen: [
      {
        tekst: "Klik op de productkaart op **Toevoegen (L)**. De maat tussen haakjes is jouw maat. De knop toont even 'Toegevoegd'.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-kaart-toevoegen", alt: "De knop Toevoegen (L) onder aan de productkaart van de softshell jas" },
      },
      {
        tekst: "Staat er **Kies maat**? Klik erop. Het productpaneel opent en je kiest een maat.",
        opname: { view: "mw-winkel-zonder-maten", helpId: "winkel-kaart-kies-maat", alt: "De knop Kies maat onder aan een productkaart" },
      },
      {
        tekst: "Kies in het paneel je **maat** en stel het **aantal** in met − en +.",
        opname: { view: "mw-winkel-paneel", helpId: "winkel-paneel-aantal", alt: "Het aantalveld met de knoppen min en plus in het productpaneel" },
      },
      {
        tekst: "Klik op **In winkelwagen**. Het paneel sluit en rechtsboven telt de winkelwagen op.",
        opname: { view: "mw-winkel-paneel", helpId: "winkel-paneel-toevoegen", alt: "De knop In winkelwagen onder in het productpaneel" },
      },
      {
        tekst: "Bij je eerste product opent het winkelwagenpaneel vanzelf. Klik op **Verder winkelen** om door te gaan.",
      },
    ],
    resultaat: "Het product staat in je winkelwagen. Je kunt verder winkelen of de bestelling afronden.",
    alsHetMisgaat: [
      { probleem: "De knop doet niets of is grijs.", oplossing: "Kies eerst een maat. Bij 'Voorbeeld: bestellen uit' kijk je mee met een beheerder en kun je niet bestellen." },
      { probleem: "Je wilt meerdere maten tegelijk.", oplossing: "Leg het product per maat apart in de winkelwagen. Beheerders hebben hiervoor een maatmatrix." },
    ],
    gerelateerd: ["mw-maten-invullen", "mw-winkelwagen-openen-wijzigen", "mw-bestelling-afronden"],
    bedoelingen: [
      "ik wil mijn jas bestellen",
      "product toevoegen aan winkelwagen",
      "in het mandje leggen",
      "maat kiezen bij bestellen",
      "hoe bestel ik een polo",
      "aantal invullen",
      "twee polo's bestellen",
      "iets kopen",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "mw-maximum-begrijpen",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkel",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Begrijpen wat 'Nog 2 van 3 dit jaar' en 'Maximum bereikt' betekenen",
    watEnWaarom:
      "Je bedrijf kan per product een maximum instellen, bijvoorbeeld drie polo's per jaar. Op de kaart zie je dan hoeveel je er nog mag bestellen. Ga je erover, dan wordt je bestelling een aanvraag die je leidinggevende beoordeelt.",
    stappen: [
      {
        tekst: "Kijk op de productkaart onder de prijs. 'Nog 2 van 3 dit jaar' betekent: je mag er dit jaar 3, en je hebt er nog 2 over.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-kaart", alt: "Een productkaart met onder de prijs de regel Nog 2 van 3 dit jaar" },
      },
      {
        tekst: "Staat er **Maximum bereikt, aanvragen kan**? Dan is je maximum op. Je kunt nog wel bestellen, maar als aanvraag.",
      },
      {
        tekst: "Open het productpaneel en kies een aantal. Onder het aantal zie je direct 'Na deze bestelling nog 1 van 3 over' of 'Boven het maximum: dit wordt een aanvraag'.",
      },
      {
        tekst: "Kijk bij **Mijn profiel** onder **Mijn budget en rechten** voor al je maxima op een rij, met de periode.",
        opname: { view: "mw-profiel", helpId: "profiel-maxima", alt: "Het lijstje Maximum per product op de profielpagina" },
      },
    ],
    resultaat: "Je weet hoeveel je nog mag bestellen en wanneer een bestelling een aanvraag wordt.",
    alsHetMisgaat: [
      { probleem: "Het maximum klopt volgens jou niet.", oplossing: "Bestellingen die wachten op goedkeuring tellen mee. Een afgewezen of geannuleerde bestelling telt niet. Vraag anders je beheerder om een uitzondering." },
      { probleem: "Je ziet 'niet bestelbaar' bij een product.", oplossing: "Je bedrijf laat alleen producten met een maximum bestellen en voor dit product is er voor jou geen maximum ingesteld. Vraag het je beheerder." },
    ],
    gerelateerd: ["begrip-maximum", "begrip-aanvraag", "mw-reden-aanvraag", "probleem-niet-bestelbaar"],
    bedoelingen: [
      "wat betekent nog 2 van 3",
      "hoeveel mag ik bestellen",
      "maximum bereikt",
      "hoe vaak mag ik een jas bestellen",
      "limiet per product",
      "waarom kan ik niet meer bestellen",
      "wanneer wordt het een aanvraag",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-favoriet",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkel",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Een product als favoriet bewaren en terugvinden",
    watEnWaarom:
      "Met het hartje bewaar je producten die je vaker nodig hebt. Je favorieten staan onder een eigen knop boven het raster en komen bij 'Aanbevolen' hoger te staan.",
    stappen: [
      {
        tekst: "Klik rechtsboven op een productkaart op het **hartje**. Het hartje wordt rood.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-kaart-favoriet", alt: "Het hartje rechtsboven op een productkaart" },
      },
      {
        tekst: "Klik boven het raster op **Favorieten** om alleen je favorieten te zien. Het getal is het aantal.",
        opname: { view: "mw-winkel", helpId: "winkel-filter-categorie", alt: "De rij categoriechips met achteraan de knop Favorieten" },
      },
      {
        tekst: "Klik nog eens op het hartje om een product uit je favorieten te halen.",
      },
    ],
    resultaat: "Je favorieten zijn met één klik te vinden, ook de volgende keer dat je inlogt.",
    alsHetMisgaat: [
      { probleem: "De knop Favorieten ontbreekt.", oplossing: "Je hebt nog geen favorieten. Hij verschijnt zodra je een hartje hebt aangeklikt." },
    ],
    gerelateerd: ["mw-nogmaals-bestellen"],
    bedoelingen: [
      "favoriet maken",
      "product bewaren",
      "hartje in de winkel",
      "verlanglijst",
      "waar staan mijn favorieten",
      "vaak bestelde producten snel vinden",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-starterspakket",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkel",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Het starterspakket in één keer in je winkelwagen leggen",
    watEnWaarom:
      "Je beheerder kan per functie een starterspakket samenstellen: de kleding die iedereen met jouw functie nodig heeft. Als nieuwe medewerker zie je het bovenaan de winkel en leg je het met één klik in je winkelwagen, in jouw maat.",
    voorafNodig: ["Je maten staan in je profiel, anders moet je per product nog een maat kiezen."],
    stappen: [
      {
        tekst: "Ga naar **Winkel**. Bovenaan staat het blok **Starterspakket voor jouw functie** met de producten en aantallen.",
        opname: { view: "mw-winkel", helpId: "winkel-starterspakket", alt: "Het blok Starterspakket bovenaan de winkel met de knop Alles in winkelwagen" },
      },
      {
        tekst: "Klik op **Alles in winkelwagen**. Elk product gaat in de winkelwagen in jouw maat en in het aantal van het pakket.",
      },
      {
        tekst: "Mist een product een maat? Je ziet 'Kies nog een maat voor: …'. Open dat product en kies de maat.",
      },
      {
        tekst: "Klik rechtsboven op de **winkelwagen** en rond de bestelling af.",
      },
    ],
    resultaat: "Het complete pakket staat in je winkelwagen, klaar om te bestellen.",
    alsHetMisgaat: [
      { probleem: "Je ziet geen starterspakket.", oplossing: "Je beheerder heeft er voor jouw functie geen ingesteld. Bestel de producten los." },
    ],
    gerelateerd: ["begrip-starterspakket", "mw-maten-invullen", "mw-bestelling-afronden"],
    bedoelingen: [
      "starterspakket bestellen",
      "nieuw in dienst wat moet ik bestellen",
      "welkomstpakket",
      "basispakket kleding",
      "alles in één keer bestellen",
      "mijn eerste kledingset",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-nogmaals-bestellen",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkel",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Iets nogmaals bestellen uit 'Eerder besteld'",
    watEnWaarom:
      "Bovenaan de winkel staat een rij met wat je eerder bestelde. Met één klik bestel je hetzelfde product opnieuw, in dezelfde maat. Handig voor een extra polo of een vervanging.",
    stappen: [
      {
        tekst: "Ga naar **Winkel** en kijk naar de rij **Eerder besteld**.",
        opname: { view: "mw-winkel", helpId: "winkel-eerder-besteld", alt: "De rij Eerder besteld bovenaan de winkel met productkaarten" },
      },
      {
        tekst: "Klik op de kaart op **Nogmaals (L)**. Het product gaat in je winkelwagen in de maat die je de vorige keer koos.",
      },
      {
        tekst: "Wil je een andere maat? Klik op de naam van het product en kies de maat in het paneel.",
      },
    ],
    resultaat: "Het product staat opnieuw in je winkelwagen.",
    alsHetMisgaat: [
      { probleem: "De rij Eerder besteld ontbreekt.", oplossing: "Je hebt nog niets besteld, of je zoekt of filtert. Wis de zoekopdracht en de filters." },
      { probleem: "Je wilt een hele bestelling opnieuw.", oplossing: "Open de bestelling bij Mijn bestellingen en klik op **Opnieuw bestellen**." },
    ],
    gerelateerd: ["mw-opnieuw-bestellen", "mw-favoriet"],
    bedoelingen: [
      "nog een keer bestellen",
      "zelfde product opnieuw",
      "herhaalbestelling",
      "eerder besteld",
      "vervanging bestellen",
      "nog een polo zoals de vorige",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-catalogus-per-functie",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkel",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Begrijpen waarom je sommige producten niet ziet",
    watEnWaarom:
      "Je bedrijf bepaalt per functie welke producten je ziet. Een monteur ziet bijvoorbeeld wel werkkleding, maar geen reclamemateriaal. Zie je een product niet dat een collega wel ziet, dan heeft die collega meestal een andere functie.",
    stappen: [
      {
        tekst: "Wis eerst de zoekopdracht en zet de categorie op **Alles** en de maat op **Alle maten**.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-filter-categorie", alt: "De categoriechips boven het raster met Alles gekozen" },
      },
      {
        tekst: "Ga naar **Mijn profiel** en lees onder **Mijn budget en rechten** welke functie je hebt.",
        opname: { view: "mw-profiel", helpId: "profiel-budget", alt: "Het blok Mijn budget en rechten met de functie en de rechten" },
      },
      {
        tekst: "Staat het product er echt niet? Vraag je beheerder of het product voor jouw functie zichtbaar gemaakt kan worden.",
      },
    ],
    resultaat: "Je weet of het product verborgen is door een filter of door je functie, en wie het kan aanpassen.",
    alsHetMisgaat: [
      { probleem: "Je zag het product gisteren nog wel.", oplossing: "Alvasi kan het product tijdelijk op concept hebben gezet, of je functie is gewijzigd. Je beheerder kan dit nakijken." },
    ],
    gerelateerd: ["probleem-product-niet-zichtbaar", "begrip-functie"],
    bedoelingen: [
      "ik zie een product niet",
      "waarom staat de jas er niet",
      "mijn collega ziet meer producten",
      "product ontbreekt in de winkel",
      "assortiment per functie",
      "product is verdwenen",
    ],
    laatstGecontroleerd: DATUM,
  },
];
