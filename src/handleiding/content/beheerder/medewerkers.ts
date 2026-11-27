import type { Sop } from "@/handleiding/schema";
import { ALVASI_PERSONEEL, BH_SA, DATUM } from "./basis";

const PAGINA = "pagina-personeel";

export const sops: Sop[] = [
  {
    id: "bh-medewerker-toevoegen",
    rollen: BH_SA,
    recht: "users.invite",
    sectie: "personeel",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Een medewerker toevoegen",
    watEnWaarom:
      "Elke medewerker krijgt een eigen account met een functie. De functie bepaalt wat hij mag bestellen en met welk budget. Jij maakt het account en geeft het wachtwoord door; er gaat geen e-mail uit.",
    voorafNodig: ["Het recht \"Kan medewerkers toevoegen\".", "De functie bestaat al (zie Een functie maken)."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik rechtsboven op **Nieuwe medewerker**.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-nieuwe-medewerker", alt: "De knop Nieuwe medewerker rechtsboven op Personeel" },
        toonMij: { route: "/personeel", helpId: "personeel-nieuwe-medewerker" },
      },
      {
        tekst: "Vul de **naam** en het **e-mailadres** in. Het e-mailadres is ook de inlognaam.",
      },
      {
        tekst: "Kies de **functie**, bijvoorbeeld Monteur.",
      },
      {
        tekst: "Laat het portaal een **wachtwoord** maken of typ er zelf een, en klik op **Medewerker toevoegen**.",
      },
      {
        tekst: "Geef het e-mailadres en het wachtwoord persoonlijk door. Vraag de medewerker eerst zijn maten in te vullen bij Mijn profiel.",
      },
    ],
    resultaat:
      "De medewerker staat in de lijst en kan inloggen. Heeft zijn functie een welkomstpakket, dan krijgt hij dat eenmalige extra budget meteen.",
    alsHetMisgaat: [
      { probleem: "Het e-mailadres bestaat al.", oplossing: "Zoek de medewerker in de lijst; mogelijk is hij gedeactiveerd. Activeer hem dan opnieuw." },
      { probleem: "De medewerker kan niet inloggen.", oplossing: "Open zijn kaart, kies onder Account \"Wachtwoord\" en stel een nieuw wachtwoord in." },
    ],
    gerelateerd: ["bh-medewerker-bewerken", "bh-functie-maken", "bh-functie-welkomstpakket", "mw-maten-invullen"],
    bedoelingen: [
      "nieuwe medewerker toevoegen",
      "account aanmaken voor een collega",
      "iemand toegang geven tot het portaal",
      "nieuwe collega registreren",
      "gebruiker aanmaken",
      "hoe krijgt een nieuwe medewerker een login",
      "wachtwoord voor nieuwe medewerker",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-medewerker-bewerken",
    rollen: BH_SA,
    recht: "users.update",
    sectie: "personeel",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Een medewerker bewerken, deactiveren of verwijderen",
    watEnWaarom:
      "Op de kaart van een medewerker wijzig je zijn gegevens, functie en wachtwoord. Gaat iemand uit dienst, dan deactiveer je hem: hij kan niet meer inloggen en je kunt hem later weer activeren. Verwijderen is definitief. Zijn eerdere bestellingen blijven ook dan bewaard, onder zijn naam en functie van toen.",
    voorafNodig: ["Het recht \"Kan medewerkers bewerken\"; voor verwijderen \"Kan medewerkers verwijderen\"."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik op de medewerker. Zijn kaart opent rechts.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-rij", alt: "Een rij in de medewerkerslijst" },
        toonMij: { route: "/personeel", helpId: "personeel-rij" },
      },
      {
        tekst: "Wijzig de **functie** bovenaan in de keuzelijst. Dat geldt meteen.",
        opname: { view: "bh-personeel-persoon", helpId: "persoon-functie", alt: "De functiekeuze bovenaan de medewerkerskaart" },
      },
      {
        tekst: "Scrol naar **Account**. Kies **Bewerken** voor naam en e-mail, **Wachtwoord** voor een nieuw wachtwoord, of **Deactiveren**.",
        opname: { view: "bh-personeel-persoon", helpId: "persoon-account", alt: "Het blok Account met de knoppen Bewerken, Wachtwoord, Deactiveren en Verwijderen" },
      },
      {
        tekst: "Wil je het account helemaal weghalen? Klik op **Verwijderen** en bevestig. Dit kan niet ongedaan worden gemaakt.",
      },
    ],
    resultaat: "De wijziging is direct zichtbaar in de lijst. Een gedeactiveerde medewerker staat onder het filter Gedeactiveerd en kan weer worden geactiveerd.",
    alsHetMisgaat: [
      { probleem: "Je twijfelt of iemand terugkomt.", oplossing: "Deactiveer in plaats van verwijderen. Dan kun je hem later met één klik weer activeren." },
      { probleem: "Je zoekt de bestellingen van een verwijderde medewerker.", oplossing: "Ze staan nog in Bestellingen. Zoek op zijn naam; per medewerker staat hij als Verwijderd." },
      { probleem: "Je kunt je eigen functie niet wijzigen.", oplossing: "Dat is bewust, zodat je jezelf niet buitensluit. Vraag een andere beheerder." },
    ],
    gerelateerd: ["bh-medewerker-toevoegen", "bh-medewerkers-bulk"],
    bedoelingen: [
      "medewerker bewerken",
      "wachtwoord van een medewerker resetten",
      "iemand uit dienst",
      "medewerker deactiveren",
      "account verwijderen",
      "medewerker verwijderen met bestellingen",
      "gebruiker definitief weghalen",
      "functie van een medewerker wijzigen",
      "e-mailadres van collega aanpassen",
      "collega kan niet inloggen",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-persoon-maten",
    rollen: BH_SA,
    recht: "users.update",
    sectie: "personeel",
    pagina: PAGINA,
    route: "/personeel",
    titel: "De maten van een medewerker invullen",
    watEnWaarom:
      "Met ingevulde maten staat in de winkel de juiste maat vooraf klaar en kan de medewerker met één klik bestellen. Medewerkers vullen ze zelf in bij Mijn profiel, maar jij kunt het ook voor ze doen.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**. Gebruik het filter **Maat ontbreekt** om te zien bij wie de maten nog leeg zijn.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-filters", alt: "De filterchips boven de medewerkerslijst, met Maat ontbreekt" },
      },
      {
        tekst: "Klik op de medewerker en scrol naar **Standaardmaten**. Klik op **Bewerken**.",
        opname: { view: "bh-personeel-persoon", helpId: "persoon-maten", alt: "Het blok Standaardmaten op de medewerkerskaart" },
        toonMij: { route: "/personeel", helpId: "persoon-maten" },
      },
      {
        tekst: "Kies per maatsysteem de maat en klik op **Opslaan**.",
      },
    ],
    resultaat: "In de winkel ziet de medewerker \"Jouw maat: L\" en de knop Toevoegen bestelt direct in die maat.",
    gerelateerd: ["mw-maten-invullen", "bh-medewerker-toevoegen"],
    bedoelingen: [
      "maten van een medewerker invullen",
      "kledingmaat instellen voor een collega",
      "wie heeft zijn maten nog niet ingevuld",
      "maat ontbreekt",
      "standaardmaten",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-persoon-wat-kan",
    rollen: BH_SA,
    recht: "users.view",
    sectie: "personeel",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Zien wat een medewerker mag en nog over heeft",
    watEnWaarom:
      "Het blok \"Wat kan Jan?\" vertelt in gewone taal wat een medewerker mag bestellen, uit welke catalogus, met welk budget of maximum, en of zijn bestellingen goedkeuring nodig hebben. Bij elke regel staat waar hij vandaan komt: de functie of een uitzondering.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik op de medewerker.",
      },
      {
        tekst: "Lees het blok **Wat kan …?** Een groen vinkje is in orde, een oranje driehoek vraagt aandacht, een kruisje betekent \"niet\".",
        opname: { view: "bh-personeel-persoon", helpId: "persoon-wat-kan", alt: "Het blok Wat kan Jan met regels over winkel, budget, maxima en goedkeuring" },
        toonMij: { route: "/personeel", helpId: "persoon-wat-kan" },
      },
      {
        tekst: "Scrol naar **Budget** en **Maximum per product** voor de exacte stand: gebruikt, over, en wanneer het vernieuwt.",
        opname: { view: "bh-personeel-persoon", helpId: "persoon-budget", alt: "Het blok Budget met de balk en het resterende bedrag" },
      },
    ],
    resultaat: "Je kunt de vraag \"kan Jan een jas bestellen?\" beantwoorden zonder te rekenen of te zoeken.",
    gerelateerd: ["bh-persoon-winkel-bekijken", "bh-persoon-uitzondering", "begrip-functie"],
    bedoelingen: [
      "wat mag een medewerker bestellen",
      "hoeveel budget heeft Jan nog",
      "kan Jan een jas bestellen",
      "rechten van een medewerker bekijken",
      "wat ziet een medewerker in de winkel",
      "resterend budget van een collega",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-persoon-uitzondering",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "personeel",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Een uitzondering maken voor één medewerker",
    watEnWaarom:
      "Budget en maxima stel je per functie in. Heeft één medewerker meer of minder nodig, dan geef je hem een uitzondering: een eigen budget of een eigen maximum voor een product. De uitzondering gaat vóór de functie en is altijd zichtbaar.",
    voorafNodig: ["Het recht \"Kan bestelregels, budgetten en huisstijl beheren\"."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik op de medewerker.",
      },
      {
        tekst: "Scrol naar **Budget** en klik op **Uitzondering**. Vul het bedrag en de periode in en klik op **Opslaan**.",
        opname: { view: "bh-personeel-persoon", helpId: "persoon-budget", alt: "Het blok Budget met de knop voor een uitzondering" },
        toonMij: { route: "/personeel", helpId: "persoon-budget" },
      },
      {
        tekst: "Voor een maximum: scrol naar **Maximum per product**, klik op **Eigen maximum voor een product**, kies het product, het aantal en de periode, en klik op **Opslaan**.",
        opname: { view: "bh-personeel-persoon", helpId: "persoon-maxima", alt: "Het blok Maximum per product met de knop Eigen maximum voor een product" },
      },
      {
        tekst: "Wil je de uitzondering weghalen? Klik op het prullenbakje erachter. De functie geldt dan weer.",
      },
    ],
    resultaat: "In de lijst krijgt de medewerker het label Uitzondering, en bij \"Wat kan …?\" staat \"persoonlijke uitzondering\" als herkomst.",
    alsHetMisgaat: [
      { probleem: "Je ziet geen Maximum per product.", oplossing: "Zet \"Maximum per product\" eerst aan in de Bestelregels." },
      { probleem: "Veel medewerkers hebben dezelfde uitzondering nodig.", oplossing: "Maak dan een aparte functie, of pas het budget van de functie aan." },
    ],
    gerelateerd: ["bh-functie-budget", "bh-functie-maximum-per-product", "begrip-uitzondering"],
    bedoelingen: [
      "één medewerker meer budget geven",
      "uitzondering op het budget",
      "Jan mag maar twee jassen per jaar",
      "eigen maximum voor een medewerker",
      "iemand apart meer laten bestellen",
      "persoonlijke limiet",
      "afwijkend budget voor een collega",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-persoon-winkel-bekijken",
    rollen: BH_SA,
    recht: "users.view",
    sectie: "personeel",
    pagina: PAGINA,
    route: "/personeel",
    titel: "De winkel bekijken als een medewerker",
    watEnWaarom:
      "Wil je zeker weten wat een medewerker ziet, met zijn catalogus, prijzen, maat en maxima? Open de winkel als hem. Je kunt er niets bestellen; het is een voorbeeld.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik op de medewerker.",
      },
      {
        tekst: "Klik onder \"Wat kan …?\" op **Bekijk de winkel als …**.",
        opname: { view: "bh-personeel-persoon", helpId: "persoon-winkel-bekijken", alt: "De knop Bekijk de winkel als Jan" },
        toonMij: { route: "/personeel", helpId: "persoon-winkel-bekijken" },
      },
      {
        tekst: "Bekijk de winkel. Bovenaan staat een balk met **Terug naar personeel**.",
      },
    ],
    resultaat: "Je ziet exact de winkel van die medewerker, inclusief wat hij níet ziet.",
    gerelateerd: ["bh-persoon-wat-kan", "bh-functie-catalogus", "probleem-geen-prijzen"],
    bedoelingen: [
      "winkel bekijken als medewerker",
      "wat ziet Jan in de winkel",
      "controleren wat een medewerker ziet",
      "inloggen als medewerker",
      "voorbeeld van de winkel",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-medewerkers-bulk",
    rollen: BH_SA,
    recht: "users.update",
    sectie: "personeel",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Meerdere medewerkers tegelijk een functie geven, deactiveren of verwijderen",
    watEnWaarom:
      "Verandert er iets voor een hele groep, dan hoef je niet elke kaart te openen. Selecteer de medewerkers en pas de functie of de status in één keer aan, of verwijder ze allemaal tegelijk.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en vink de medewerkers aan. Jezelf kun je niet aanvinken.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-rij", alt: "De medewerkerslijst met selectievakjes" },
      },
      {
        tekst: "Kies in de balk **Functie wijzigen naar…** en klik op **Toepassen**, of klik op **Deactiveren** of **Activeren**.",
      },
      {
        tekst: "Wil je ze definitief weghalen? Klik op **Verwijderen**. Je ziet wie er weggaat en hoeveel bestellingen ieder heeft. Bevestig met **Verwijderen**.",
      },
    ],
    resultaat: "Alle geselecteerde medewerkers zijn aangepast; de balk verdwijnt.",
    gerelateerd: ["bh-medewerker-bewerken"],
    bedoelingen: [
      "meerdere medewerkers tegelijk aanpassen",
      "hele groep een andere functie geven",
      "meerdere accounts deactiveren",
      "meerdere medewerkers verwijderen",
      "oud personeel opruimen",
      "bulk wijzigen personeel",
      "team verplaatsen naar andere functie",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-medewerkers-filteren",
    rollen: BH_SA,
    recht: "users.view",
    sectie: "personeel",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Medewerkers filteren op aandachtspunten",
    watEnWaarom:
      "De filterchips boven de lijst laten meteen zien wie aandacht nodig heeft: budget bijna op, maat ontbreekt, nog nooit besteld, een uitzondering, gedeactiveerd of zonder functie.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**. Boven de lijst staan de chips met aantallen.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-filters", alt: "De filterchips Iedereen, Budget bijna op, Maat ontbreekt, Nog nooit besteld, Uitzondering" },
        toonMij: { route: "/personeel", helpId: "personeel-filters" },
      },
      {
        tekst: "Klik op een chip, bijvoorbeeld **Nog nooit besteld**. Combineer met het zoekvak of de keuzelijst **Alle functies**.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-zoek", alt: "Het zoekvak en de functiekeuze boven de medewerkerslijst" },
      },
    ],
    resultaat: "De lijst toont alleen die medewerkers; klik op **Iedereen** om terug te gaan.",
    gerelateerd: ["bh-persoon-maten", "bh-maandoverzicht-lezen"],
    bedoelingen: [
      "wie heeft nog nooit besteld",
      "wie heeft zijn budget bijna op",
      "medewerkers zonder functie",
      "gedeactiveerde medewerkers zien",
      "personeel filteren",
      "medewerker zoeken",
    ],
    laatstGecontroleerd: DATUM,
  },
];
