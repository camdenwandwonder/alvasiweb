import type { Sop } from "@/handleiding/schema";
import { ALVASI_PERSONEEL, BH_SA, DATUM } from "./basis";

const PAGINA = "pagina-functies";
const ROUTE = "/personeel?tab=functies";

export const sops: Sop[] = [
  {
    id: "bh-functie-maken",
    rollen: BH_SA,
    recht: "roles.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "Een functie maken",
    watEnWaarom:
      "Een functie is een pakket: wat iemand mag, hoeveel budget hij heeft, of zijn bestellingen goedkeuring nodig hebben, en welke producten hij ziet. Je maakt een functie vanuit een sjabloon en stelt daarna budget, maxima en catalogus in.",
    voorafNodig: ["Het recht \"Kan functies en rechten beheren\"."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en open het tabblad **Functies**.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-tabs", alt: "De tabbladen Medewerkers, Functies en Maandoverzicht" },
        toonMij: { route: ROUTE, helpId: "personeel-tabs" },
      },
      {
        tekst: "Klik op **Nieuwe functie**.",
        opname: { view: "bh-personeel-functies", helpId: "functie-nieuw", alt: "De knop Nieuwe functie boven de functiekaarten" },
      },
      {
        tekst: "Kies een sjabloon: **Medewerker** (bestelt voor zichzelf), **Leidinggevende** (keurt ook goed) of **Beheerder** (beheert alles).",
      },
      {
        tekst: "Typ een naam, bijvoorbeeld Monteur, en klik op **Functie aanmaken**. Het paneel van de functie opent.",
      },
      {
        tekst: "Stel nu budget, maxima en catalogus in en klik op **Opslaan**.",
      },
    ],
    resultaat: "De functie staat als kaart op het tabblad Functies en is te kiezen bij medewerkers.",
    gerelateerd: ["bh-functie-rechten", "bh-functie-budget", "bh-functie-catalogus", "begrip-functie"],
    bedoelingen: [
      "nieuwe functie maken",
      "rol aanmaken",
      "nieuwe groep medewerkers met eigen regels",
      "functie toevoegen",
      "sjabloon voor een functie",
      "profiel aanmaken voor monteurs",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-functie-rechten",
    rollen: BH_SA,
    recht: "roles.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "Rechten van een functie aan- en uitzetten",
    watEnWaarom:
      "Elk recht staat in gewone taal, zoals \"Kan bestellingen goedkeuren\". Sommige rechten hebben andere nodig; die zet het portaal automatisch mee aan. Zet je een recht uit, dan gaan rechten die ervan afhangen ook uit.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**, tabblad **Functies**, en klik op de functie.",
        opname: { view: "bh-personeel-functies", helpId: "functie-kaart", alt: "Een functiekaart met medewerkers, budget, maxima, catalogus en goedkeuring" },
      },
      {
        tekst: "Scrol naar **Wat mag deze functie?** Gebruik **Snel instellen als** voor een sjabloon, of zet rechten los aan en uit.",
        opname: { view: "bh-functie-paneel", helpId: "functie-rechten", alt: "De rechten van de functie Monteur, gegroepeerd in Bestellen, Team en Instellingen" },
        toonMij: { route: ROUTE, helpId: "functie-rechten" },
      },
      {
        tekst: "Klik onderaan op **Opslaan**.",
        opname: { view: "bh-functie-paneel", helpId: "functie-opslaan", alt: "De knop Opslaan onderaan het functiepaneel" },
      },
    ],
    resultaat: "Alle medewerkers met deze functie hebben meteen de nieuwe rechten; het menu past zich bij hun volgende klik aan.",
    alsHetMisgaat: [
      { probleem: "Je kunt een recht niet uitzetten bij je eigen functie.", oplossing: "Dat is bewust: anders sluit je jezelf buiten. Vraag een andere beheerder." },
      { probleem: "Een medewerker ziet de hele catalogus terwijl je categorieën hebt verborgen.", oplossing: "Wie \"alle bestellingen van het bedrijf\" mag zien, ziet altijd de volledige catalogus." },
    ],
    gerelateerd: ["bh-functie-maken", "bh-functie-catalogus", "begrip-functie"],
    bedoelingen: [
      "rechten instellen",
      "wie mag goedkeuren",
      "medewerker mag geen bestellingen van anderen zien",
      "rol rechten aanpassen",
      "iemand beheerder maken",
      "toegang beperken",
      "permissies per functie",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-functie-goedkeuring",
    rollen: BH_SA,
    recht: "roles.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "Altijd goedkeuring vragen voor een functie",
    watEnWaarom:
      "Wil je elke bestelling van een functie eerst zien, bijvoorbeeld bij stagiairs of de receptie? Zet dan \"Elke bestelling moet worden goedgekeurd\" aan. Anders gaan bestellingen direct door, tenzij ze buiten het budget, een maximum of de drempel vallen.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**, tabblad **Functies**, en klik op de functie.",
      },
      {
        tekst: "Scrol naar **Bestellen** en zet de schakelaar **Elke bestelling moet worden goedgekeurd** aan.",
        opname: { view: "bh-functie-paneel", helpId: "functie-goedkeuring", alt: "De schakelaar Elke bestelling moet worden goedgekeurd" },
        toonMij: { route: ROUTE, helpId: "functie-goedkeuring" },
      },
      {
        tekst: "Klik op **Opslaan**.",
      },
    ],
    resultaat: "Elke bestelling van deze functie wordt een aanvraag en verschijnt bij Goedkeuringen. De medewerker ziet dat vooraf bij het afronden.",
    gerelateerd: ["bh-waarom-aanvraag", "bh-bestelregels-drempel", "begrip-aanvraag"],
    bedoelingen: [
      "altijd goedkeuring voor een functie",
      "elke bestelling eerst controleren",
      "bestellingen van stagiairs goedkeuren",
      "goedkeuring verplicht maken",
      "medewerker mag niet zelfstandig bestellen",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-functie-budget",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "Budget per functie instellen",
    watEnWaarom:
      "Het budget bepaalt hoeveel een medewerker per periode mag besteden, in euro of credits. Je stelt het per functie in; iedereen met die functie krijgt hetzelfde. Een persoonlijke uitzondering gaat vóór.",
    voorafNodig: ["Het recht \"Kan bestelregels, budgetten en huisstijl beheren\".", "In de Bestelregels staat de betaling op euro of credits."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**, tabblad **Functies**, en klik op de functie.",
      },
      {
        tekst: "Scrol naar **Bestellen** en vul bij **Budget** het bedrag in, bijvoorbeeld 500, en kies de periode (per maand, kwartaal, jaar of eenmalig).",
        opname: { view: "bh-functie-paneel", helpId: "functie-budget", alt: "De velden Budget in euro en de periode, met de waarschuwing hoeveel medewerkers het raakt" },
        toonMij: { route: ROUTE, helpId: "functie-budget" },
      },
      {
        tekst: "Lees de melding \"Dit verandert het budget van N medewerkers\" en klik op **Opslaan**.",
      },
    ],
    resultaat: "Medewerkers zien rechtsboven in de kop hun nieuwe budget. Al bestelde bedragen in de periode blijven meetellen.",
    alsHetMisgaat: [
      { probleem: "Je ziet geen budgetveld.", oplossing: "De Bestelregels staan op \"Geen budget\". Kies daar euro of credits." },
      { probleem: "Eén medewerker moet afwijken.", oplossing: "Geef hem een uitzondering op zijn kaart." },
    ],
    gerelateerd: ["bh-bestelregels-betaling", "bh-persoon-uitzondering", "begrip-budget", "begrip-periode"],
    bedoelingen: [
      "budget instellen per functie",
      "hoeveel mag een monteur per jaar besteden",
      "bedrag per medewerker per jaar",
      "jaarbudget kleding",
      "tegoed per functie",
      "budget verhogen",
      "budget verlagen",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-functie-maximum-per-product",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "Een maximum per product instellen voor een functie",
    watEnWaarom:
      "Met een maximum bepaal je hoeveel stuks van een product een medewerker per periode mag bestellen, bijvoorbeeld 2 jassen per jaar. Gaat iemand erover, dan wordt zijn bestelling een aanvraag die jij beoordeelt.",
    voorafNodig: ["Het recht \"Kan bestelregels, budgetten en huisstijl beheren\".", "In de Bestelregels staat **Maximum per product** aan."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en open het tabblad **Functies**.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-tabs", alt: "De tabbladen op Personeel" },
      },
      {
        tekst: "Klik op de functie, bijvoorbeeld **Monteur**.",
        opname: { view: "bh-personeel-functies", helpId: "functie-kaart", alt: "De functiekaart Monteur" },
      },
      {
        tekst: "Scrol naar **Maximum per product** en kies in **Product toevoegen…** het product.",
        opname: { view: "bh-functie-paneel", helpId: "functie-maxima", alt: "Het blok Maximum per product met Softshell jas 1 per jaar en Polo 3 per jaar" },
        toonMij: { route: ROUTE, helpId: "functie-maxima" },
      },
      {
        tekst: "Vul het aantal in en kies de periode, bijvoorbeeld 2 per jaar.",
      },
      {
        tekst: "Klik op **Opslaan**. Het maximum staat nu bij de functie en op elke productkaart van deze functie.",
        opname: { view: "bh-functie-paneel", helpId: "functie-opslaan", alt: "De knop Opslaan onderaan het functiepaneel" },
      },
    ],
    resultaat: "Medewerkers met deze functie zien bij het product \"Nog 2 van 2 dit jaar\". Bij de derde wordt het een aanvraag.",
    alsHetMisgaat: [
      { probleem: "Je ziet geen Maximum per product.", oplossing: "Zet het aan bij de Bestelregels." },
      { probleem: "Eén medewerker moet meer mogen.", oplossing: "Geef hem een eigen maximum op zijn kaart; dat gaat vóór de functie." },
      { probleem: "Producten zonder maximum zijn niet bestelbaar.", oplossing: "In de Bestelregels staat \"producten zonder maximum: niet bestelbaar\". Zet dat op vrij te bestellen, of geef het product een maximum." },
    ],
    gerelateerd: ["bh-bestelregels-maxima", "bh-persoon-uitzondering", "begrip-maximum"],
    bedoelingen: [
      "Jan mag maar 2 jassen per jaar",
      "iemand bestelt te veel",
      "een medewerker bestelt te vaak hetzelfde",
      "aantal per jaar beperken voor een functie",
      "Jan mag maar twee jassen per jaar",
      "iemand mag maar twee jassen per jaar",
      "beperken hoeveel iemand bestelt",
      "maximum aantal per product",
      "limiet op jassen",
      "aantal per jaar instellen",
      "medewerkers bestellen te veel",
      "quotum per product",
      "hoeveel polo's per jaar",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-functie-welkomstpakket",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "Een welkomstpakket instellen voor nieuwe medewerkers",
    watEnWaarom:
      "Een nieuwe medewerker heeft meteen een set kleding nodig, vaak meer dan het normale budget. Het welkomstpakket is een eenmalig extra budget dat hij krijgt zodra je zijn account met deze functie aanmaakt.",
    voorafNodig: ["Het recht \"Kan bestelregels, budgetten en huisstijl beheren\".", "De betaling staat op euro of credits."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**, tabblad **Functies**, en klik op de functie.",
      },
      {
        tekst: "Scrol naar **Bestellen** en vul bij **Welkomstpakket** het eenmalige bedrag in, bijvoorbeeld 150.",
        opname: { view: "bh-functie-paneel", helpId: "functie-welkomst", alt: "Het veld Welkomstpakket in euro" },
        toonMij: { route: ROUTE, helpId: "functie-welkomst" },
      },
      {
        tekst: "Klik op **Opslaan**.",
      },
    ],
    resultaat: "Elke nieuwe medewerker met deze functie krijgt dit bedrag erbij, zichtbaar als \"extra\" in zijn budget. Bestaande medewerkers krijgen het niet.",
    gerelateerd: ["bh-functie-assortiment", "bh-medewerker-toevoegen", "begrip-welkomstpakket"],
    bedoelingen: [
      "welkomstpakket instellen",
      "nieuwe medewerker extra budget",
      "startbudget bij indiensttreding",
      "eenmalig budget voor nieuwe collega",
      "onboarding budget",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-functie-catalogus",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "Bepalen welke categorieën een functie ziet",
    watEnWaarom:
      "Niet iedereen hoeft alles te zien. Reclamemateriaal is bijvoorbeeld alleen voor leidinggevenden. Per functie kies je welke categorieën in de winkel staan. Functies die alle bestellingen mogen zien, zien altijd alles.",
    voorafNodig: ["Het recht \"Kan bestelregels, budgetten en huisstijl beheren\"."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**, tabblad **Functies**, en klik op de functie.",
      },
      {
        tekst: "Scrol naar **Catalogus**. Klik op **Alle categorieën**, of klik de categorieën aan die deze functie mag zien.",
        opname: { view: "bh-functie-paneel", helpId: "functie-catalogus", alt: "De categoriechips Alle categorieën, Kleding, Reclame en Veiligheid" },
        toonMij: { route: ROUTE, helpId: "functie-catalogus" },
      },
      {
        tekst: "Klik op **Opslaan**.",
      },
    ],
    resultaat: "In de winkel van deze functie staan alleen producten uit de gekozen categorieën. Op de functiekaart staat bij Ziet welke dat zijn.",
    alsHetMisgaat: [
      { probleem: "Je kunt geen categorie uitzetten.", oplossing: "Deze functie ziet alle bestellingen van het bedrijf en daarmee altijd de volledige catalogus." },
      { probleem: "Een categorie mag niemand zien.", oplossing: "Dat kan niet; een categorie is altijd zichtbaar voor functies die alles mogen zien. Vraag Alvasi het product op concept te zetten." },
    ],
    gerelateerd: ["bh-persoon-winkel-bekijken", "begrip-catalogus-per-functie", "probleem-geen-prijzen"],
    bedoelingen: [
      "producten verbergen voor medewerkers",
      "welke producten ziet een functie",
      "reclame alleen voor managers",
      "categorie onzichtbaar maken",
      "catalogus per functie",
      "medewerker ziet een product niet",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-functie-assortiment",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "Aanbevolen producten en het starterspakket per functie",
    watEnWaarom:
      "Aanbevolen producten staan bovenaan in de winkel van deze functie. Het starterspakket kan een nieuwe medewerker in één keer in zijn winkelwagen leggen: bijvoorbeeld 1 jas, 3 polo's en 2 broeken, in zijn eigen maat.",
    voorafNodig: ["Het recht \"Kan bestelregels, budgetten en huisstijl beheren\"."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**, tabblad **Functies**, en klik op de functie.",
      },
      {
        tekst: "Scrol naar **Assortiment voor deze functie**. Voeg bij **Aanbevolen** producten toe die bovenaan moeten staan.",
        opname: { view: "bh-functie-paneel", helpId: "functie-assortiment", alt: "Het blok Assortiment met Aanbevolen en Starterspakket" },
        toonMij: { route: ROUTE, helpId: "functie-assortiment" },
      },
      {
        tekst: "Voeg bij **Starterspakket** de producten toe en vul per product het aantal in.",
      },
      {
        tekst: "Klik op **Opslaan**.",
      },
    ],
    resultaat: "In de winkel ziet een medewerker met deze functie de rij \"Aanbevolen voor jouw functie\" en, zolang hij nog niets bestelde, het starterspakket met de knop Alles in winkelwagen.",
    alsHetMisgaat: [
      { probleem: "Er staat een melding bij een product.", oplossing: "Het product zit in een categorie die deze functie niet ziet. Zet de categorie aan bij Catalogus." },
    ],
    gerelateerd: ["bh-functie-welkomstpakket", "bh-functie-catalogus", "begrip-welkomstpakket"],
    bedoelingen: [
      "starterspakket instellen",
      "welke kleding krijgt een nieuwe medewerker",
      "aanbevolen producten per functie",
      "standaardset kleding per functie",
      "basispakket monteur",
      "producten bovenaan zetten in de winkel",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-functie-vergelijken-verwijderen",
    rollen: BH_SA,
    recht: "roles.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "Functies vergelijken, en een functie verwijderen",
    watEnWaarom:
      "Met Functies vergelijken zie je alle rechten en instellingen naast elkaar. Verwijder je een functie, dan verplaats je eerst de medewerkers naar een andere functie, zodat niemand zonder rechten komt te zitten.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**, tabblad **Functies**, en klik op **Functies vergelijken**. Sluit de tabel als je klaar bent.",
        opname: { view: "bh-personeel-functies", helpId: "functie-vergelijken", alt: "De knop Functies vergelijken" },
        toonMij: { route: ROUTE, helpId: "functie-vergelijken" },
      },
      {
        tekst: "Verwijderen: klik op de functie en klik onderaan op **Verwijderen**.",
        opname: { view: "bh-functie-paneel", helpId: "functie-verwijderen", alt: "De knop Verwijderen linksonder in het functiepaneel" },
      },
      {
        tekst: "Kies naar welke functie de medewerkers gaan en bevestig.",
      },
    ],
    resultaat: "De functie is weg; de medewerkers hebben de gekozen functie met het bijbehorende budget en de rechten.",
    alsHetMisgaat: [
      { probleem: "Verwijderen is niet mogelijk.", oplossing: "Standaardfuncties en je eigen functie kun je niet verwijderen." },
    ],
    gerelateerd: ["bh-functie-maken", "bh-functie-rechten"],
    bedoelingen: [
      "functies vergelijken",
      "verschil tussen functies",
      "functie verwijderen",
      "rol weghalen",
      "medewerkers naar andere functie bij verwijderen",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-functie-geschiedenis",
    rollen: BH_SA,
    recht: "roles.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: ROUTE,
    titel: "De geschiedenis van een functie lezen",
    watEnWaarom:
      "Elke wijziging aan een functie wordt vastgelegd: wie, wanneer, wat. Zo zie je waarom een budget veranderde of wie een recht aanzette.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**, tabblad **Functies**, en klik op de functie.",
      },
      {
        tekst: "Scrol helemaal naar beneden naar **Geschiedenis**.",
      },
    ],
    resultaat: "Je ziet de laatste wijzigingen met naam en datum. Op de kaart van een medewerker staat hetzelfde voor die persoon.",
    gerelateerd: ["bh-wijzigingen-lezen"],
    bedoelingen: [
      "wie heeft de functie gewijzigd",
      "geschiedenis van wijzigingen",
      "wanneer is het budget aangepast",
      "logboek functie",
      "wie heeft het budget van de functie veranderd",
    ],
    laatstGecontroleerd: DATUM,
  },
];
