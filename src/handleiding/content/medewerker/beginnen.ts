import type { Sop } from "@/handleiding/schema";

const DATUM = "2026-11-04";

export const beginnen: Sop[] = [
  {
    id: "mw-inloggen",
    rollen: ["medewerker", "beheerder"],
    sectie: "beginnen",
    pagina: "pagina-inloggen",
    route: "/login",
    titel: "Inloggen op het bestelportaal",
    watEnWaarom:
      "Je beheerder maakt je account aan en geeft je een e-mailadres en wachtwoord. Daarmee log je in op het bestelportaal van je bedrijf. Daarna zie je de winkel met de producten die voor jou bedoeld zijn.",
    voorafNodig: ["Het e-mailadres en wachtwoord die je van je beheerder kreeg."],
    stappen: [
      {
        tekst: "Open de link van het portaal die je beheerder je gaf, bijvoorbeeld gemakkelijkbesteld.nl.",
      },
      {
        tekst: "Vul bij **E-mailadres** je werk-e-mailadres in en bij **Wachtwoord** het wachtwoord dat je kreeg.",
        opname: { view: "mw-login", helpId: "login-formulier", alt: "Het inlogformulier met de velden E-mailadres en Wachtwoord en de knop Inloggen" },
      },
      {
        tekst: "Klik op **Inloggen**. Je komt in de winkel van je bedrijf.",
      },
      {
        tekst: "Ga na het inloggen eerst naar **Mijn profiel** en vul je maten in. Dan staan ze in de winkel klaar.",
      },
    ],
    resultaat: "Je bent ingelogd en ziet links het menu met Winkel, Winkelwagen, Bestellingen en Mijn profiel.",
    alsHetMisgaat: [
      { probleem: "Je ziet 'Ongeldige inloggegevens'.", oplossing: "Controleer hoofdletters en spaties. Lukt het niet, vraag je beheerder om een nieuw wachtwoord. Je kunt het zelf niet opvragen." },
      { probleem: "Je ziet 'Failed to fetch' of de pagina laadt niet.", oplossing: "Het portaal is even niet bereikbaar. Probeer het over een paar minuten opnieuw en meld het anders bij je beheerder." },
      { probleem: "Je weet je wachtwoord niet meer.", oplossing: "Je beheerder kan een nieuw wachtwoord instellen bij Personeel." },
    ],
    gerelateerd: ["mw-maten-invullen", "probleem-inloggen", "mw-wachtwoord-wijzigen"],
    bedoelingen: [
      "ik wil inloggen",
      "hoe log ik in",
      "ik kan niet inloggen",
      "wachtwoord vergeten",
      "eerste keer inloggen",
      "aanmelden op het portaal",
      "waar vind ik de winkel",
      "mijn inloggegevens werken niet",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "mw-maten-invullen",
    rollen: ["medewerker", "beheerder"],
    sectie: "beginnen",
    pagina: "pagina-mijn-profiel",
    route: "/profile",
    titel: "Je maten invullen",
    watEnWaarom:
      "Met je maten in je profiel staat bij elk kledingstuk jouw maat al klaar. Je legt dan met één klik iets in je winkelwagen, zonder elke keer een maat te kiezen. Je maten zijn alleen voor jou en je beheerder zichtbaar.",
    stappen: [
      {
        tekst: "Ga naar **Mijn profiel** in het menu links.",
      },
      {
        tekst: "Klik bij **Mijn maten** per maatsysteem op jouw maat, bijvoorbeeld **L** bij Kleding en **50** bij Broeken. Een klik slaat direct op; je ziet 'Opgeslagen'.",
        opname: { view: "mw-profiel", helpId: "profiel-maten", alt: "Het blok Mijn maten met per maatsysteem een rij knoppen; de maat L is gekozen" },
      },
      {
        tekst: "Twijfel je over je maat? Klik op **Maattabel bekijken** en vergelijk de maten met een kledingstuk dat goed past.",
        opname: { view: "mw-profiel", helpId: "profiel-maattabel", alt: "De link Maattabel bekijken naast het maatsysteem Kleding" },
      },
      {
        tekst: "Klik nog eens op dezelfde maat om hem weg te halen, bijvoorbeeld als je een maatsysteem niet gebruikt.",
      },
    ],
    resultaat: "In de winkel staat bij elk product 'Jouw maat: L' en de knop heet 'Toevoegen (L)'.",
    alsHetMisgaat: [
      { probleem: "Je maat staat er niet tussen.", oplossing: "Kies de dichtstbijzijnde maat en kies bij het product zelf de juiste. Vraag je beheerder of Alvasi de maat kan toevoegen." },
      { probleem: "In de winkel zie je toch 'Kies maat'.", oplossing: "Dat product gebruikt een ander maatsysteem dan je hebt ingevuld, bijvoorbeeld schoenmaten. Vul ook die maat in." },
    ],
    gerelateerd: ["mw-maattabel-bekijken", "mw-in-winkelwagen", "probleem-maat-ontbreekt"],
    bedoelingen: [
      "maat doorgeven",
      "mijn maten invullen",
      "mijn kledingmaat instellen",
      "waar vul ik mijn maat in",
      "maat opslaan zodat ik niet steeds hoef te kiezen",
      "welke maat moet ik kiezen",
      "schoenmaat doorgeven",
      "maat wijzigen",
      "ik ben van maat veranderd",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "mw-kop-begrijpen",
    rollen: ["medewerker", "beheerder"],
    sectie: "beginnen",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "Begrijpen wat rechtsboven staat: je budget en je winkelwagen",
    watEnWaarom:
      "Rechtsboven zie je op elke pagina twee dingen: wat je nog mag besteden en wat er in je winkelwagen zit. Zo weet je altijd waar je staat, zonder te zoeken. Wat je bedrijf precies toont, hangt af van de bestelregels van je bedrijf.",
    stappen: [
      {
        tekst: "Kijk rechtsboven naar het **budget**. Je ziet bijvoorbeeld '€ 401,00 over', een aantal credits, of 'Maximum per product'. Staat er niets, dan bestel je zonder limiet.",
        opname: { view: "mw-kop", helpId: "kop-budget", alt: "De budgetknop rechtsboven met de tekst € 401,00 over" },
      },
      {
        tekst: "Klik op het budget. Je ziet wat je hebt gebruikt, wat er over is, wanneer het vernieuwt en de knop **Meer budget aanvragen**.",
      },
      {
        tekst: "Kijk naar de **winkelwagen** ernaast: het getal is het aantal artikelen, het bedrag is wat erin zit. Klik erop om je winkelwagen te openen.",
        opname: { view: "mw-kop", helpId: "kop-winkelwagen", alt: "De winkelwagenknop rechtsboven met het aantal artikelen en het bedrag" },
      },
    ],
    resultaat: "Je weet wat je nog kunt besteden en wat er in je winkelwagen zit, op elke pagina.",
    alsHetMisgaat: [
      { probleem: "Je ziet geen bedragen, alleen aantallen.", oplossing: "Je bedrijf heeft de prijzen voor medewerkers verborgen. Je bestelt dan op aantal; de kosten regelt je bedrijf." },
      { probleem: "Het budget klopt niet.", oplossing: "Bestellingen die op goedkeuring wachten tellen al mee. Kijk bij Mijn bestellingen wat er open staat." },
    ],
    gerelateerd: ["begrip-budget", "begrip-credits", "begrip-maximum", "mw-winkelwagen-openen-wijzigen", "probleem-budget-klopt-niet"],
    bedoelingen: [
      "waar zie ik mijn tegoed",
      "hoeveel budget heb ik nog",
      "wat betekent het bedrag rechtsboven",
      "hoeveel credits heb ik",
      "wat zit er in mijn winkelwagen",
      "waar staat mijn saldo",
      "wanneer vernieuwt mijn budget",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-in-5-minuten",
    rollen: ["medewerker", "beheerder"],
    sectie: "beginnen",
    pagina: "pagina-winkel",
    route: "/products",
    titel: "In 5 minuten op weg: van winkel tot geplaatste bestelling",
    watEnWaarom:
      "Dit is de kortste route door het portaal. Je vult je maten in, kiest een product, controleert je bestelling en plaatst hem. Daarna volg je de status bij Mijn bestellingen.",
    voorafNodig: ["Je bent ingelogd."],
    stappen: [
      {
        tekst: "Ga naar **Mijn profiel** en klik bij **Mijn maten** op jouw maten. Dit hoef je maar één keer te doen.",
        opname: { view: "mw-profiel", helpId: "profiel-maten", alt: "Het blok Mijn maten op de profielpagina" },
      },
      {
        tekst: "Ga naar **Winkel**. Zoek of blader naar het product dat je nodig hebt.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-raster", alt: "Het raster met productkaarten in de winkel" },
      },
      {
        tekst: "Klik op de kaart op **Toevoegen (L)**. Het product ligt in je winkelwagen, in jouw maat.",
        opname: { view: "mw-winkel-raster", helpId: "winkel-kaart-toevoegen", alt: "De knop Toevoegen (L) onder aan een productkaart" },
      },
      {
        tekst: "Klik rechtsboven op de **winkelwagen** en daarna op **Bestelling afronden**.",
        opname: { view: "mw-wagen-paneel", helpId: "wagen-afronden", alt: "De knop Bestelling afronden onder in het winkelwagenpaneel" },
      },
      {
        tekst: "Controleer de producten en het leveradres. Kijk rechts in het **Overzicht** wat de bestelling met je budget doet en of hij goedkeuring nodig heeft.",
        opname: { view: "mw-afronden", helpId: "afronden-overzicht", alt: "Het overzicht rechts met het totaal, de budgetbalk en de knop Bestelling plaatsen" },
      },
      {
        tekst: "Klik op **Bestelling plaatsen** (of **Aanvraag indienen**). Je ziet een bevestiging met het bestelnummer en wat er nu gebeurt.",
      },
    ],
    resultaat: "Je eerste bestelling staat bij Mijn bestellingen en je kunt de status volgen.",
    alsHetMisgaat: [
      { probleem: "De knop heet 'Aanvraag indienen' in plaats van 'Bestelling plaatsen'.", oplossing: "Je bestelling heeft goedkeuring nodig, bijvoorbeeld omdat hij boven je budget gaat. Dat staat erbij in het overzicht. Je leidinggevende beoordeelt hem." },
      { probleem: "Je ziet 'Kies maat' in plaats van 'Toevoegen'.", oplossing: "Vul eerst je maten in bij Mijn profiel, of kies de maat in het productpaneel." },
    ],
    gerelateerd: ["mw-maten-invullen", "mw-in-winkelwagen", "mw-bestelling-afronden", "mw-status-volgen"],
    bedoelingen: [
      "hoe werkt het bestellen",
      "ik wil voor het eerst iets bestellen",
      "snel een bestelling plaatsen",
      "hoe bestel ik kleding",
      "waar begin ik",
      "uitleg voor nieuwe medewerkers",
      "stappenplan bestellen",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
];
