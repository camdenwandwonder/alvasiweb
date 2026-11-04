import type { Sop } from "@/handleiding/schema";

const DATUM = "2026-11-04";

export const winkelwagen: Sop[] = [
  {
    id: "mw-winkelwagen-openen-wijzigen",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkelwagen",
    pagina: "pagina-winkelwagen",
    route: "/products",
    titel: "Je winkelwagen openen, aantallen wijzigen en producten verwijderen",
    watEnWaarom:
      "Je winkelwagen opent als paneel aan de rechterkant, op elke pagina. Daar pas je aantallen aan en haal je producten weg zonder de winkel te verlaten. Je winkelwagen wordt bewaard, ook als je op een ander apparaat inlogt.",
    stappen: [
      {
        tekst: "Klik rechtsboven op de **winkelwagen**. Het paneel opent met je producten.",
        opname: { view: "mw-wagen-paneel", helpId: "wagen-paneel", alt: "Het winkelwagenpaneel rechts met twee producten, een budgetbalk en de knop Bestelling afronden" },
      },
      {
        tekst: "Gebruik per product **−** en **+** om het aantal te wijzigen. Het totaal onderaan rekent direct mee.",
        opname: { view: "mw-wagen-paneel", helpId: "wagen-regel-aantal", alt: "De knoppen min en plus naast het aantal van een product in de winkelwagen" },
      },
      {
        tekst: "Klik op **Verwijderen** om een product weg te halen. Per ongeluk? Klik meteen op **Ongedaan maken** in de melding.",
        opname: { view: "mw-wagen-paneel", helpId: "wagen-regel-verwijderen", alt: "De link Verwijderen onder een product in de winkelwagen" },
      },
      {
        tekst: "Lees onderaan de **budgetbalk**: 'daarna nog € 232 over' betekent dat deze bestelling binnen je budget past.",
      },
      {
        tekst: "Klik op **Bestelling afronden** om verder te gaan, of op **Verder winkelen** om het paneel te sluiten.",
        opname: { view: "mw-wagen-paneel", helpId: "wagen-afronden", alt: "De knoppen Bestelling afronden en Verder winkelen onder in het paneel" },
      },
    ],
    resultaat: "Je winkelwagen bevat precies wat je wilt bestellen, met de juiste aantallen.",
    alsHetMisgaat: [
      { probleem: "Onder een product staat een gele melding.", oplossing: "Lees hem: bijvoorbeeld 'boven je maximum' of 'prijs aangepast'. Je kunt gewoon doorgaan; bij een maximum wordt het een aanvraag." },
      { probleem: "Een product staat in het rood: niet meer beschikbaar.", oplossing: "Verwijder het product. Alvasi heeft het uit het assortiment gehaald." },
    ],
    gerelateerd: ["mw-in-winkelwagen", "mw-bestelling-afronden", "mw-later-bestellen"],
    bedoelingen: [
      "winkelwagen openen",
      "aantal wijzigen in mandje",
      "product uit winkelwagen halen",
      "per ongeluk verwijderd",
      "wat zit er in mijn winkelwagen",
      "mandje bekijken",
      "winkelwagen legen",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "mw-later-bestellen",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkelwagen",
    pagina: "pagina-winkelwagen",
    route: "/cart",
    titel: "Een product bewaren voor later",
    watEnWaarom:
      "Wil je een product nu nog niet bestellen, bijvoorbeeld omdat je maximum voor dit jaar op is? Zet het dan in 'Bewaard voor later'. Het blijft staan tot je het terug in de winkelwagen zet.",
    stappen: [
      {
        tekst: "Klik rechtsboven op de **winkelwagen** en daarna op **Bestelling afronden**.",
      },
      {
        tekst: "Klik bij het product op **Later bestellen**. Het product verhuist naar het lijstje **Bewaard voor later** onder de producten.",
        opname: { view: "mw-afronden", helpId: "afronden-later", alt: "De link Later bestellen onder een product op de afrondpagina" },
      },
      {
        tekst: "Wil je het weer bestellen? Klik in het lijstje op **Terug in winkelwagen**. Met **Weg** haal je het definitief weg.",
      },
    ],
    resultaat: "Het product telt niet mee in je bestelling, maar je raakt het niet kwijt.",
    alsHetMisgaat: [
      { probleem: "Je ziet 'Later bestellen' niet in het zijpaneel.", oplossing: "Die knop staat alleen op de afrondpagina. Klik eerst op Bestelling afronden." },
    ],
    gerelateerd: ["mw-winkelwagen-openen-wijzigen", "mw-maximum-begrijpen"],
    bedoelingen: [
      "product bewaren voor later",
      "later bestellen",
      "even apart zetten",
      "niet nu bestellen maar niet weggooien",
      "bewaard voor later terugzetten",
      "volgend jaar bestellen",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-bestelling-afronden",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkelwagen",
    pagina: "pagina-winkelwagen",
    route: "/cart",
    titel: "Een bestelling afronden en plaatsen",
    watEnWaarom:
      "Op de afrondpagina controleer je alles vóór je bestelt: de producten en maten, het leveradres, een opmerking en eventueel een bestelreferentie. Rechts zie je wat de bestelling met je budget doet en of hij goedkeuring nodig heeft. Er wordt niets verstuurd tot je op de knop drukt.",
    voorafNodig: ["Er zit minstens één product in je winkelwagen."],
    stappen: [
      {
        tekst: "Klik rechtsboven op de **winkelwagen** en daarna op **Bestelling afronden**.",
        opname: { view: "mw-wagen-paneel", helpId: "wagen-afronden", alt: "De knop Bestelling afronden in het winkelwagenpaneel" },
      },
      {
        tekst: "Controleer bij **Producten** de maat per regel. Een andere maat kies je in de keuzelijst; jouw maat staat erbij.",
        opname: { view: "mw-afronden", helpId: "afronden-regel-maat", alt: "De keuzelijst met maten naast een product op de afrondpagina" },
      },
      {
        tekst: "Kies bij **Levering** het leveradres. Kies **Ander adres** alleen als het echt anders moet; dat vraagt goedkeuring.",
        opname: { view: "mw-afronden", helpId: "afronden-adres", alt: "Het blok Levering met de adreskaartjes Hoofdkantoor Zwolle en Werkplaats Meppel" },
      },
      {
        tekst: "Vul als je bedrijf dat vraagt de **bestelreferentie** of **kostenplaats** in, en eventueel een **opmerking**.",
        opname: { view: "mw-afronden", helpId: "afronden-referentie", alt: "Het blok Bestelgegevens met het veld PO-nummer" },
      },
      {
        tekst: "Lees rechts het **Overzicht**: het totaal, de budgetbalk met 'daarna nog … over', en of de bestelling direct doorgaat of ter goedkeuring gaat.",
        opname: { view: "mw-afronden", helpId: "afronden-overzicht", alt: "Het overzicht met totaal, budgetbalk en de regel Gaat direct door" },
      },
      {
        tekst: "Klik op **Bestelling plaatsen**. Heet de knop **Aanvraag indienen**, dan beoordeelt je leidinggevende hem eerst.",
        opname: { view: "mw-afronden", helpId: "afronden-plaatsen", alt: "De knop Bestelling plaatsen onder het overzicht" },
      },
      {
        tekst: "Je komt op de bevestigingspagina met het bestelnummer en de stappen die volgen. Je winkelwagen is weer leeg.",
      },
    ],
    resultaat: "Je bestelling is geplaatst (of ingediend als aanvraag) en staat bij Mijn bestellingen.",
    alsHetMisgaat: [
      { probleem: "De knop is grijs.", oplossing: "Lees de melding erboven: een product is niet meer beschikbaar, het afwijkende adres is niet ingevuld, of een verplicht veld is leeg." },
      { probleem: "Je ziet 'Vul een reden in'.", oplossing: "Je bestelling gaat boven je budget. Vul de reden in; zonder reden kun je de aanvraag niet indienen." },
      { probleem: "Je klikte twee keer.", oplossing: "Dat geeft geen dubbele bestelling; het portaal herkent een tweede klik." },
    ],
    gerelateerd: ["mw-budget-vooraf", "mw-reden-aanvraag", "mw-bevestiging-lezen", "begrip-bestelreferentie"],
    bedoelingen: [
      "bestelling plaatsen",
      "afrekenen",
      "bestelling afronden",
      "leveradres kiezen",
      "ander adres opgeven",
      "opmerking bij bestelling",
      "po-nummer invullen",
      "bestellen voltooien",
      "hoe rond ik mijn bestelling af",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "mw-budget-vooraf",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkelwagen",
    pagina: "pagina-winkelwagen",
    route: "/cart",
    titel: "Vooraf zien wat je bestelling met je budget doet en of hij goedkeuring nodig heeft",
    watEnWaarom:
      "Je hoeft niet te gokken. Het overzicht op de afrondpagina rekent je bestelling vooraf na met dezelfde regels als bij het plaatsen. Zo weet je of je binnen je budget blijft en of een leidinggevende moet meekijken.",
    stappen: [
      {
        tekst: "Open de afrondpagina en kijk rechts in het **Overzicht**.",
        opname: { view: "mw-afronden", helpId: "afronden-overzicht", alt: "Het overzicht rechts op de afrondpagina" },
      },
      {
        tekst: "Lees de **budgetbalk**: het grijze deel is al gebruikt, het gekleurde deel is deze bestelling. Eronder staat 'daarna nog … over'.",
      },
      {
        tekst: "Lees het blok daaronder: **Gaat direct door** (groen) of **Gaat ter goedkeuring** (geel) met de redenen, bijvoorbeeld 'Boven je budget' of 'Ander adres'.",
        opname: { view: "mw-afronden-aanvraag", helpId: "afronden-overzicht", alt: "Het overzicht met de gele melding Gaat ter goedkeuring en de redenen Boven je budget en Boven je maximum" },
      },
      {
        tekst: "Pas zo nodig je bestelling aan: minder stuks, een ander product, of het standaardadres. Het overzicht rekent direct opnieuw.",
      },
    ],
    resultaat: "Je weet vóór het plaatsen precies wat er gaat gebeuren.",
    alsHetMisgaat: [
      { probleem: "Het overzicht blijft laden.", oplossing: "Wacht even; de controle gebeurt op de server. Blijft het hangen, ververs de pagina. Je winkelwagen blijft bewaard." },
    ],
    gerelateerd: ["begrip-budget", "begrip-aanvraag", "mw-reden-aanvraag", "mw-kop-begrijpen"],
    bedoelingen: [
      "past dit binnen mijn budget",
      "heeft mijn bestelling goedkeuring nodig",
      "wat gebeurt er als ik bestel",
      "hoeveel houd ik over na bestellen",
      "waarom wordt het een aanvraag",
      "budget vooraf controleren",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-reden-aanvraag",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkelwagen",
    pagina: "pagina-winkelwagen",
    route: "/cart",
    titel: "Een reden opgeven als je boven je budget bestelt",
    watEnWaarom:
      "Ga je boven je budget, dan mag je toch bestellen, maar dan als aanvraag. Je leidinggevende wil weten waarom. Het redenveld staat meteen in het overzicht zodra dat nodig is.",
    stappen: [
      {
        tekst: "Kijk in het **Overzicht** op de afrondpagina. Bij 'Boven je budget' verschijnt het veld **Waarom heb je meer nodig dan je budget?**",
        opname: { view: "mw-afronden-aanvraag", helpId: "afronden-reden", alt: "Het redenveld in het overzicht met de vraag Waarom heb je meer nodig dan je budget?" },
      },
      {
        tekst: "Schrijf kort en concreet waarom, bijvoorbeeld 'Nieuwe werkzaamheden in de werkplaats, extra jas nodig'.",
      },
      {
        tekst: "Klik op **Aanvraag indienen**. Je leidinggevende ziet je reden bij de aanvraag.",
        opname: { view: "mw-afronden-aanvraag", helpId: "afronden-plaatsen", alt: "De knop Aanvraag indienen onder het overzicht" },
      },
    ],
    resultaat: "Je aanvraag staat bij Goedkeuringen van je leidinggevende en bij jou onder Mijn bestellingen met 'Wacht op goedkeuring'.",
    alsHetMisgaat: [
      { probleem: "Je wilt liever niet aanvragen.", oplossing: "Verlaag het aantal tot het binnen je budget past, of zet een product bij Bewaard voor later." },
      { probleem: "Je krijgt vaker te weinig budget.", oplossing: "Vraag extra budget aan via Mijn profiel, met uitleg. Je beheerder kan je budget of functie aanpassen." },
    ],
    gerelateerd: ["begrip-aanvraag", "mw-meer-budget-aanvragen", "mw-bestelling-annuleren"],
    bedoelingen: [
      "reden opgeven",
      "ik zit boven mijn budget",
      "aanvraag indienen",
      "toch bestellen zonder budget",
      "meer bestellen dan mag",
      "waarom moet ik een reden invullen",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "mw-bevestiging-lezen",
    rollen: ["medewerker", "beheerder"],
    sectie: "winkelwagen",
    pagina: "pagina-winkelwagen",
    route: "/orders",
    titel: "De bevestiging lezen: wat gebeurt er nu met je bestelling?",
    watEnWaarom:
      "Direct na het plaatsen zie je een bevestigingspagina. Daar staat het bestelnummer, de stappen die volgen en wie je aanvraag beoordeelt als dat nodig is. De pagina blijft bereikbaar via Mijn bestellingen.",
    stappen: [
      {
        tekst: "Lees bovenaan **'Bestelling … is geplaatst'** of **'Je aanvraag … is ingediend'**. Het nummer, zoals VB-2026-00012, gebruik je bij vragen.",
      },
      {
        tekst: "Bekijk de vier stappen: **Geplaatst** (of **Wacht op goedkeuring**), **In productie**, **Verzonden**, **Geleverd**. De huidige stap is gemarkeerd.",
        toonMij: { route: "/orders", helpId: "bevestiging-stappen" },
      },
      {
        tekst: "Bij een aanvraag staat erbij wie hem beoordeelt. Tot die beoordeling kun je de aanvraag nog **annuleren**.",
      },
      {
        tekst: "Controleer onder **Wat je bestelde** de producten en maten, en onder **Wordt geleverd op** het adres.",
      },
      {
        tekst: "Klik op **Bekijk bestelling** voor alle details, **Mijn bestellingen** voor het overzicht, of **Verder winkelen**.",
      },
    ],
    resultaat: "Je weet wat je hebt besteld, wat de volgende stap is en waar je de bestelling terugvindt.",
    alsHetMisgaat: [
      { probleem: "Je ziet een fout in je bestelling.", oplossing: "Wacht hij op goedkeuring, annuleer hem dan en bestel opnieuw. Is hij al in productie, neem dan contact op met je beheerder." },
    ],
    gerelateerd: ["mw-status-volgen", "mw-bestelling-annuleren"],
    bedoelingen: [
      "wat gebeurt er na het bestellen",
      "bevestiging van mijn bestelling",
      "bestelnummer",
      "waar is mijn bevestiging",
      "wie keurt mijn aanvraag goed",
      "volgende stap na bestellen",
    ],
    laatstGecontroleerd: DATUM,
  },
];
