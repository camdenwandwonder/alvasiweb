import type { Sop } from "@/handleiding/schema";
import { BH, DATUM } from "./basis";

export const sops: Sop[] = [
  {
    id: "bh-start-gebruiken",
    rollen: BH,
    recht: "orders.view_all",
    sectie: "beginnen",
    pagina: "pagina-start",
    route: "/dashboard",
    titel: "De startpagina gebruiken",
    watEnWaarom:
      "De startpagina is je vertrekpunt als beheerder of leidinggevende. Je ziet hoeveel producten er in de winkel staan, hoeveel bestellingen je bedrijf heeft geplaatst, en je gaat met één klik naar de winkel of de bestellingen.",
    voorafNodig: ["Het recht \"Kan alle bestellingen van het bedrijf zien\". Medewerkers zonder dat recht komen direct in de winkel."],
    stappen: [
      {
        tekst: "Log in. Je komt op **Start**. Bovenaan staat de begroeting met de welkomsttekst van je bedrijf.",
        opname: { view: "bh-start", alt: "De startpagina met twee tellers en de knoppen Naar de winkel en Bestellingen bekijken" },
      },
      {
        tekst: "Lees de twee tellers: **Producten beschikbaar** en **Bestellingen bedrijf**.",
      },
      {
        tekst: "Klik op **Naar de winkel** om te bestellen, of op **Bestellingen bekijken** voor het overzicht van je bedrijf.",
      },
    ],
    resultaat: "Je weet in één oogopslag hoeveel er in de winkel staat en hoeveel er besteld is, en je bent met één klik waar je moet zijn.",
    alsHetMisgaat: [
      { probleem: "Je komt niet op Start maar in de winkel.", oplossing: "Je functie mag alleen bestellen. Vraag je beheerder om het recht \"Kan alle bestellingen van het bedrijf zien\"." },
      { probleem: "De begroeting toont een standaardzin.", oplossing: "Vul bij Instellingen, onderdeel Startpagina, een welkomsttekst in." },
    ],
    gerelateerd: ["bh-startpagina-aankleden", "bh-bestellingen-zoeken"],
    bedoelingen: [
      "wat zie ik op de startpagina",
      "waar begin ik als beheerder",
      "hoeveel bestellingen heeft mijn bedrijf",
      "eerste pagina na inloggen",
      "dashboard uitleg",
      "welkomstpagina",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestelling-goedkeuren",
    rollen: BH,
    recht: "orders.approve",
    sectie: "goedkeuringen",
    pagina: "pagina-goedkeuringen",
    route: "/approvals",
    titel: "Een bestelling goedkeuren of afwijzen",
    watEnWaarom:
      "Sommige bestellingen wachten op jouw besluit: omdat ze boven het budget gaan, boven een maximum, naar een ander adres, of omdat de functie altijd goedkeuring vraagt. Zolang jij niets doet, gaat de bestelling niet in productie.",
    voorafNodig: ["Het recht \"Kan bestellingen en budgetaanvragen goedkeuren\"."],
    stappen: [
      {
        tekst: "Ga naar **Goedkeuringen**. In het menu staat een teller met het aantal dat wacht.",
        opname: { view: "bh-goedkeuringen", alt: "De pagina Goedkeuringen met een budgetaanvraag en een bestelling die wacht" },
      },
      {
        tekst: "Lees bij de bestelling wie hem plaatste, wat erin zit en de **reden** (bijvoorbeeld \"Maximum overschreden\").",
        opname: { view: "bh-goedkeuringen", helpId: "goedkeuringen-bestelling", alt: "Een wachtende bestelling met besteller, inhoud, reden en de knoppen Goedkeuren en Afwijzen" },
        toonMij: { route: "/approvals", helpId: "goedkeuringen-bestelling" },
      },
      {
        tekst: "Wil je eerst alles zien? Klik op het **bestelnummer**. Je komt op de bestelling met adres, regels en tijdlijn.",
      },
      {
        tekst: "Klik op **Goedkeuren**. De bestelling gaat direct naar Alvasi, in productie. Of klik op **Afwijzen**; dan stopt hij.",
      },
    ],
    resultaat:
      "De bestelling verdwijnt uit Goedkeuringen. De medewerker ziet bij Mijn bestellingen de nieuwe status: In productie of Afgewezen. Een afgewezen bestelling kan hij met één klik opnieuw in zijn winkelwagen zetten.",
    alsHetMisgaat: [
      { probleem: "Je ziet de knoppen Goedkeuren en Afwijzen niet.", oplossing: "Je functie heeft het recht \"Kan bestellingen en budgetaanvragen goedkeuren\" niet. Een beheerder zet dat aan bij Personeel, tabblad Functies." },
      { probleem: "Je wilt maar een deel goedkeuren.", oplossing: "Dat kan niet per regel. Wijs de bestelling af en vraag de medewerker opnieuw te bestellen zonder dat product." },
      { probleem: "Je wilt er meerdere tegelijk afhandelen.", oplossing: "Ga naar Bestellingen, kies het tabblad Wacht op goedkeuring, vink de rijen aan en klik op Goedkeuren." },
    ],
    gerelateerd: ["bh-waarom-aanvraag", "bh-budgetaanvraag-beoordelen", "bh-bestellingen-bulk", "begrip-aanvraag"],
    bedoelingen: [
      "bestelling goedkeuren",
      "bestelling afwijzen",
      "aanvraag beoordelen",
      "er wacht een bestelling op mij",
      "akkoord geven op een bestelling",
      "wie moet de bestelling goedkeuren",
      "bestelling fiatteren",
      "openstaande goedkeuringen",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-budgetaanvraag-beoordelen",
    rollen: BH,
    recht: "orders.approve",
    sectie: "goedkeuringen",
    pagina: "pagina-goedkeuringen",
    route: "/approvals",
    titel: "Een budgetaanvraag beoordelen",
    watEnWaarom:
      "Een medewerker kan meer budget aanvragen, met een reden. Keur je de aanvraag goed, dan krijgt hij dat bedrag er in deze periode bovenop. Zo hoef je het budget van zijn hele functie niet te verhogen.",
    voorafNodig: ["Het recht \"Kan bestellingen en budgetaanvragen goedkeuren\".", "Het bedrijf werkt met een budget in euro of credits."],
    stappen: [
      {
        tekst: "Ga naar **Goedkeuringen**. Budgetaanvragen staan bovenaan, met het bedrag en de reden.",
        opname: { view: "bh-goedkeuringen", helpId: "goedkeuringen-budgetaanvraag", alt: "Een budgetaanvraag van Jan de Vries voor 150 euro met reden en knoppen" },
        toonMij: { route: "/approvals", helpId: "goedkeuringen-budgetaanvraag" },
      },
      {
        tekst: "Klik op **Goedkeuren** om het extra budget direct toe te kennen. Of klik op **Afwijzen** en typ een korte toelichting voor de medewerker.",
      },
    ],
    resultaat:
      "Bij goedkeuring stijgt het beschikbare budget van de medewerker meteen; hij ziet dat rechtsboven in de kop. De aanvraag en jouw besluit staan in zijn geschiedenis op Personeel.",
    alsHetMisgaat: [
      { probleem: "Het is je eigen aanvraag.", oplossing: "Die kun je niet zelf beoordelen; een andere goedkeurder beslist." },
      { probleem: "De medewerker heeft structureel te weinig.", oplossing: "Verhoog het budget van de functie, of geef die ene medewerker een uitzondering op Personeel." },
    ],
    gerelateerd: ["bh-persoon-uitzondering", "bh-functie-budget", "begrip-budget"],
    bedoelingen: [
      "budgetaanvraag goedkeuren",
      "iemand vraagt meer budget",
      "extra budget toekennen",
      "verzoek om meer tegoed",
      "medewerker wil meer geld om te bestellen",
      "aanvraag voor extra credits",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-waarom-aanvraag",
    rollen: BH,
    recht: "orders.approve",
    sectie: "goedkeuringen",
    pagina: "pagina-goedkeuringen",
    route: "/approvals",
    titel: "Begrijpen waarom een bestelling een aanvraag werd",
    watEnWaarom:
      "Een bestelling wordt automatisch een aanvraag als hij buiten de regels valt. De reden staat erbij, zodat je weet wat je beoordeelt. Er zijn zes mogelijke oorzaken.",
    stappen: [
      {
        tekst: "Open **Goedkeuringen** of de bestelling zelf en lees de regel **Reden**.",
        opname: { view: "bh-goedkeuringen", helpId: "goedkeuringen-bestelling", alt: "Een aanvraag met de reden Maximum overschreden" },
      },
      {
        tekst: "**Boven het budget**: het totaal is hoger dan wat de medewerker nog over heeft. Hij moest een reden opgeven.",
      },
      {
        tekst: "**Boven het maximum**: van één product bestelt hij meer dan zijn functie toestaat, bijvoorbeeld een tweede jas dit jaar.",
      },
      {
        tekst: "**Ander adres**: hij koos niet een vast leveradres van het bedrijf maar vulde zelf een adres in.",
      },
      {
        tekst: "**Functie vraagt altijd goedkeuring**: bij Personeel staat bij zijn functie de schakelaar \"Elke bestelling moet worden goedgekeurd\" aan.",
      },
      {
        tekst: "**Boven de drempel**: het totaal is hoger dan de goedkeuringsdrempel in de Bestelregels, of een product staat bij Alvasi op \"altijd goedkeuring\".",
      },
    ],
    resultaat: "Je weet welke regel de aanvraag veroorzaakte, en dus of je de bestelling moet goedkeuren of de regel moet aanpassen.",
    alsHetMisgaat: [
      { probleem: "Elke bestelling wordt een aanvraag en dat wil je niet.", oplossing: "Kijk bij Personeel, tabblad Functies, of \"Elke bestelling moet worden goedgekeurd\" per ongeluk aanstaat, en bij Bestelregels of de drempel te laag staat." },
    ],
    gerelateerd: ["bh-functie-goedkeuring", "bh-bestelregels-drempel", "begrip-aanvraag", "begrip-drempel"],
    bedoelingen: [
      "waarom moet ik een bestelling goedkeuren",
      "waarom is dit een aanvraag",
      "bestelling wacht op goedkeuring, hoe kan dat",
      "alle bestellingen komen bij mij terecht",
      "reden van de aanvraag",
      "wanneer is goedkeuring nodig",
    ],
    laatstGecontroleerd: DATUM,
  },
];
