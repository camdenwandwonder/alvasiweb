import type { Sop } from "@/handleiding/schema";

const D = "2026-11-04";

export const sops: Sop[] = [
  {
    id: "sa-productiebord-gebruiken",
    rollen: ["superadmin"],
    sectie: "productie",
    pagina: "admin-productie",
    route: "/admin/orders",
    titel: "Het productiebord gebruiken: fases, slepen en de lijst",
    watEnWaarom:
      "Het productiebord toont elke bestelling als kaart in een van vier fases: wacht op goedkeuring, in productie, verzonden en geleverd. Je ziet in één keer wat er ligt en sleept een kaart naar de volgende fase zodra het werk klaar is.",
    stappen: [
      {
        tekst: "Ga naar **Productie**. Elke kolom is een fase; het getal naast de naam is het aantal bestellingen in die fase.",
        opname: { view: "sa-productie-bord", helpId: "productie-bord", alt: "Het productiebord met vier kolommen en kaarten per bestelling" },
      },
      {
        tekst: "Lees een kaart: bestelnummer, bedrijf, datum, de artikelen met maat, en het totaal. Klik op **Bekijk** om de hele bestelling te openen.",
        opname: { view: "sa-productie-bord", helpId: "productie-kaart", alt: "Eén kaart op het productiebord met artikelen en de knop Bekijk" },
      },
      {
        tekst: "Sleep een kaart aan de greep links naar een andere kolom, bijvoorbeeld van **In productie** naar **Verzonden**. De status wijzigt direct en komt in de tijdlijn van de bestelling.",
        opname: { view: "sa-productie-bord", helpId: "productie-kolom", alt: "De kolom Wacht op goedkeuring waar je kaarten naartoe sleept" },
      },
      {
        tekst: "Liever een tabel? Klik bovenaan op **Lijst**. Daar wijzig je de status met de keuzelijst per rij.",
        opname: { view: "sa-productie-lijst", helpId: "productie-lijstweergave", alt: "De keuze tussen Kanban en Lijst boven het productiebord" },
      },
    ],
    resultaat: "Je overziet alle lopende bestellingen en verplaatst ze met één sleepbeweging naar de volgende fase.",
    alsHetMisgaat: [
      { probleem: "De kaart springt terug na het slepen.", oplossing: "Er staat een foutmelding rechtsboven, bijvoorbeeld omdat de proef nog niet is goedgekeurd. Lees die en los het eerst op." },
      { probleem: "Een bestelling staat in geen enkele kolom.", oplossing: "Afgewezen en geannuleerde bestellingen staan niet op het bord. Zoek ze bij Bestellingen." },
    ],
    gerelateerd: ["sa-bestelling-goedkeuren", "sa-bestelling-verzonden-geleverd", "sa-artikelen-afvinken"],
    bedoelingen: [
      "hoe werkt het productiebord",
      "kanban bestellingen",
      "bestelling naar volgende fase",
      "bestelling slepen",
      "lijstweergave productie",
      "wat ligt er in productie",
      "status wijzigen van een bestelling",
      "overzicht van het werk",
    ],
    laatstGecontroleerd: D,
    populair: true,
  },
  {
    id: "sa-bestelling-goedkeuren",
    rollen: ["superadmin"],
    sectie: "productie",
    pagina: "admin-bestelling",
    route: "/admin/orders",
    titel: "Een bestelling goedkeuren of afwijzen namens een bedrijf",
    watEnWaarom:
      "Normaal keurt de leidinggevende bij de klant een aanvraag goed. Heeft een bedrijf geen goedkeurder, of vraagt de klant het aan jou, dan kun jij het doen. Goedkeuren zet de bestelling direct in productie.",
    voorafNodig: ["De bestelling staat in de fase Wacht op goedkeuring."],
    stappen: [
      {
        tekst: "Ga naar **Productie** en klik bij de kaart in **Wacht op goedkeuring** op **Bekijk**.",
        opname: { view: "sa-productie-bord", helpId: "productie-kaart", alt: "Een kaart in de kolom Wacht op goedkeuring met de knop Bekijk" },
      },
      {
        tekst: "Controleer de artikelen, het totaal en het leveradres.",
        opname: { view: "sa-bestelling-wacht", helpId: "productie-artikelen", alt: "De artikelen van een bestelling met aantallen, prijzen en het leveradres" },
      },
      {
        tekst: "Klik rechtsboven op **Goedkeuren**. De status wordt In productie en, als JamesPRO is gekoppeld, wordt daar een project en taak aangemaakt.",
        opname: { view: "sa-bestelling-wacht", helpId: "productie-goedkeuren", alt: "De knop Goedkeuren naast de status van de bestelling" },
      },
      {
        tekst: "Klopt de bestelling niet, klik dan op **Afwijzen**. De besteller ziet de bestelling als afgewezen en kan hem opnieuw in zijn winkelwagen zetten.",
        opname: { view: "sa-bestelling-wacht", helpId: "productie-afwijzen", alt: "De rode knop Afwijzen naast Goedkeuren" },
      },
    ],
    resultaat: "De bestelling staat in productie (of is afgewezen) en de besteller ziet de nieuwe status bij zijn bestellingen.",
    alsHetMisgaat: [
      { probleem: "Er staan geen knoppen Goedkeuren en Afwijzen.", oplossing: "De bestelling wacht niet op goedkeuring. Kijk naar de status naast de titel." },
      { probleem: "Na goedkeuren verschijnt er niets in JamesPRO.", oplossing: "Open het blok JamesPRO op de bestelling; daar staat de reden en de knop Opnieuw proberen." },
    ],
    gerelateerd: ["sa-productiebord-gebruiken", "sa-jamespro-per-bestelling", "probleem-bestelling-blijft-wachten"],
    bedoelingen: [
      "bestelling goedkeuren",
      "aanvraag goedkeuren voor een klant",
      "bestelling afwijzen",
      "klant heeft geen goedkeurder",
      "bestelling naar productie zetten",
      "goedkeuren namens bedrijf",
      "aanvraag beoordelen",
    ],
    laatstGecontroleerd: D,
    populair: true,
  },
  {
    id: "sa-artikelen-afvinken",
    rollen: ["superadmin"],
    sectie: "productie",
    pagina: "admin-productie",
    route: "/admin/orders",
    titel: "Artikelen afvinken terwijl je een bestelling verwerkt",
    watEnWaarom:
      "Bij een bestelling met meerdere artikelen vink je af wat al gemaakt of ingepakt is. Zo zie jij en je collega's direct wat nog open staat. Het vinkje is alleen voor de productie; de klant ziet het niet.",
    stappen: [
      {
        tekst: "Ga naar **Productie** en zoek de kaart van de bestelling.",
        opname: { view: "sa-productie-bord", helpId: "productie-kaart", alt: "Een kaart op het productiebord met artikelen en vinkvakjes" },
      },
      {
        tekst: "Klik op het vinkvakje voor een artikel zodra het klaar is. Het artikel wordt doorgestreept. Dit wordt direct opgeslagen.",
        opname: { view: "sa-productie-bord", helpId: "productie-artikel-afvinken", alt: "Het vinkvakje voor een artikel op een productiekaart" },
      },
      {
        tekst: "Zijn alle artikelen afgevinkt, sleep de kaart dan naar **Verzonden** of klik op **Bekijk** en kies **Markeer als verzonden**.",
      },
    ],
    resultaat: "Iedereen in de productie ziet welke artikelen van een bestelling al klaar zijn.",
    alsHetMisgaat: [
      { probleem: "Het vinkje springt terug.", oplossing: "Het opslaan is mislukt. Ververs de pagina en probeer het opnieuw." },
    ],
    gerelateerd: ["sa-productiebord-gebruiken", "sa-bestelling-verzonden-geleverd"],
    bedoelingen: [
      "artikelen afvinken",
      "bijhouden wat klaar is",
      "wat is al ingepakt",
      "checklist per bestelling",
      "vinkje bij artikel",
      "voortgang per bestelling bijhouden",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-proef-toevoegen",
    rollen: ["superadmin"],
    sectie: "productie",
    pagina: "admin-bestelling",
    route: "/admin/orders",
    titel: "Een proef toevoegen en wachten op goedkeuring van de klant",
    watEnWaarom:
      "Bij bedrukte artikelen stuur je eerst een proef: een afbeelding van het ontwerp. De besteller keurt de proef goed of vraagt een wijziging. Pas na goedkeuring kan de bestelling naar Verzonden. Zo voorkom je verkeerde opdrukken.",
    voorafNodig: ["Een afbeelding van het ontwerp (PNG of JPG, maximaal 5 MB)."],
    stappen: [
      {
        tekst: "Open de bestelling via **Productie** en klik op **Bekijk**. Scrol naar het blok **Proeven**.",
        opname: { view: "sa-bestelling-productie", helpId: "productie-proef-status", alt: "Het blok Proeven met versie 2 in afwachting en versie 1 met wijziging gevraagd" },
      },
      {
        tekst: "Klik in het uploadvak op **Klik om te uploaden** en kies de afbeelding. Klik daarna op **Proef toevoegen**. De proef krijgt automatisch een versienummer.",
        opname: { view: "sa-bestelling-productie", helpId: "productie-proef-toevoegen", alt: "Het uploadvak en de knop Proef toevoegen onder de lijst met proeven" },
      },
      {
        tekst: "De besteller ziet de proef bij zijn bestelling en kiest **Goedkeuren** of **Wijziging vragen**. Jij ziet de keuze hier terug als **Goedgekeurd** of **Wijziging gevraagd**.",
      },
      {
        tekst: "Bij **Wijziging gevraagd**: pas het ontwerp aan en voeg een nieuwe versie toe. Bij **Goedgekeurd**: ga verder met produceren.",
      },
    ],
    resultaat: "De klant heeft het ontwerp gezien en goedgekeurd voordat jullie produceren; elke versie blijft bewaard bij de bestelling.",
    alsHetMisgaat: [
      { probleem: "De bestelling kan niet naar Verzonden.", oplossing: "De laatste proef is nog niet goedgekeurd. Vraag de klant de proef te beoordelen." },
      { probleem: "Uploaden lukt niet.", oplossing: "Kies een PNG of JPG kleiner dan 5 MB." },
    ],
    gerelateerd: ["begrip-proef-alvasi", "probleem-bestelling-blijft-wachten", "sa-product-regels"],
    bedoelingen: [
      "proef uploaden",
      "drukproef sturen naar klant",
      "ontwerp laten goedkeuren",
      "waar hangt de proef",
      "klant keurt proef af",
      "nieuwe versie van de proef",
      "proefdruk toevoegen",
      "wachten op goedkeuring van het ontwerp",
    ],
    laatstGecontroleerd: D,
    populair: true,
  },
  {
    id: "sa-bestelling-verzonden-geleverd",
    rollen: ["superadmin"],
    sectie: "productie",
    pagina: "admin-bestelling",
    route: "/admin/orders",
    titel: "Een bestelling markeren als verzonden en als geleverd",
    watEnWaarom:
      "De besteller volgt zijn bestelling op de status. Zet hem op Verzonden zodra het pakket de deur uit is, en op Geleverd als het is aangekomen. Dan klopt wat de klant ziet en telt de bestelling mee in de rapportages.",
    stappen: [
      {
        tekst: "Open de bestelling via **Productie** en klik op **Bekijk**. Naast de status staat de knop voor de volgende stap.",
        opname: { view: "sa-bestelling-productie", helpId: "productie-status-volgende", alt: "De knop Markeer als verzonden naast de status In productie" },
      },
      { tekst: "Klik op **Markeer als verzonden**. De status wordt Verzonden en de klant ziet dat bij zijn bestelling." },
      { tekst: "Is het pakket aangekomen, open de bestelling opnieuw en klik op **Markeer als geleverd**." },
      { tekst: "Sneller: sleep op het productiebord de kaart naar de kolom **Verzonden** of **Geleverd**." },
    ],
    resultaat: "De klant ziet de juiste status, en de bestelling schuift op het productiebord naar de juiste kolom.",
    alsHetMisgaat: [
      { probleem: "De knop ontbreekt.", oplossing: "Bij Geleverd is er geen volgende stap; bij Wacht op goedkeuring staan er Goedkeuren en Afwijzen." },
      { probleem: "Verzonden lukt niet vanwege de proef.", oplossing: "Wacht tot de klant de laatste proef heeft goedgekeurd." },
    ],
    gerelateerd: ["sa-productiebord-gebruiken", "sa-proef-toevoegen"],
    bedoelingen: [
      "bestelling op verzonden zetten",
      "bestelling als geleverd markeren",
      "pakket is weg status aanpassen",
      "status verzonden",
      "klant laten zien dat het onderweg is",
      "bestelling afronden",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-bestelling-verwijderen",
    rollen: ["superadmin"],
    sectie: "productie",
    pagina: "admin-productie",
    route: "/admin/orders",
    titel: "Een bestelling definitief verwijderen",
    watEnWaarom:
      "Verwijderen is alleen bedoeld voor testbestellingen of dubbele invoer. Het haalt de bestelling met artikelen, proeven en tijdlijn weg, ook voor de klant, en dat is niet terug te draaien. Wil je een echte bestelling stoppen, wijs hem dan af of laat de klant annuleren.",
    stappen: [
      {
        tekst: "Ga naar **Productie** en zoek de kaart. Klik op het prullenbak-icoon rechtsonder op de kaart.",
        opname: { view: "sa-productie-bord", helpId: "productie-verwijderen", alt: "Het prullenbak-icoon rechtsonder op een productiekaart" },
      },
      { tekst: "Lees de vraag en klik op **OK** om te bevestigen. De bestelling verdwijnt direct van het bord en uit het portaal van de klant." },
    ],
    resultaat: "De bestelling bestaat niet meer, ook niet bij de klant en in de rapportages.",
    alsHetMisgaat: [
      { probleem: "Je verwijderde de verkeerde bestelling.", oplossing: "Dit is niet terug te draaien. Vraag de klant de bestelling opnieuw te plaatsen." },
      { probleem: "Je wilt de bestelling alleen stoppen.", oplossing: "Gebruik Afwijzen (bij Wacht op goedkeuring); de klant houdt dan de geschiedenis." },
    ],
    gerelateerd: ["sa-bestelling-goedkeuren"],
    bedoelingen: [
      "bestelling verwijderen",
      "testbestelling weghalen",
      "dubbele bestelling wissen",
      "bestelling weggooien",
      "kan ik een bestelling verwijderen",
      "prullenbak bestelling",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-pakbon-printen",
    rollen: ["superadmin"],
    sectie: "productie",
    pagina: "admin-bestelling",
    route: "/admin/orders",
    titel: "Een pakbon printen",
    watEnWaarom:
      "Een pakbon is een A4 per bestelling met het leveradres, de artikelen met maat en een vakje per regel om af te tekenen. Leg hem bij het pakket of gebruik hem als paklijst.",
    stappen: [
      {
        tekst: "Open de bestelling via **Productie** en klik op **Bekijk**. Klik rechtsboven op **Pakbon**. De pakbon opent in een nieuw tabblad.",
        opname: { view: "sa-bestelling-wacht", helpId: "productie-pakbon", alt: "De knop Pakbon rechtsboven op de bestelling" },
      },
      { tekst: "Klik op **Afdrukken** en kies je printer, of sla op als PDF." },
      { tekst: "Meerdere pakbonnen tegelijk: ga naar **Bestellingen**, vink de bestellingen aan en klik op **Pakbonnen**." },
    ],
    resultaat: "Een nette pakbon per bestelling, klaar om bij het pakket te leggen.",
    alsHetMisgaat: [
      { probleem: "Het tabblad blijft leeg.", oplossing: "Je browser blokkeerde het nieuwe tabblad. Sta pop-ups toe voor het portaal." },
    ],
    gerelateerd: ["sa-bestellingen-doorzoeken", "sa-bestelling-verzonden-geleverd"],
    bedoelingen: [
      "pakbon printen",
      "paklijst maken",
      "bon bij het pakket",
      "meerdere pakbonnen tegelijk",
      "pakbon als pdf",
      "afdrukken wat in een bestelling zit",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-jamespro-per-bestelling",
    rollen: ["superadmin"],
    sectie: "productie",
    pagina: "admin-bestelling",
    route: "/admin/orders",
    titel: "De JamesPRO-koppeling van een bestelling controleren of opnieuw proberen",
    watEnWaarom:
      "Zodra een bestelling is goedgekeurd, maakt het portaal in JamesPRO een project en een taak aan bij de relatie van het bedrijf. Op de bestelling zie je of dat is gelukt, en zo niet, waarom. Je kunt het daar opnieuw proberen.",
    voorafNodig: ["De koppeling is actief bij Integraties.", "Het bedrijf is gekoppeld aan een JamesPRO-relatie."],
    stappen: [
      {
        tekst: "Open de bestelling en scrol naar het blok **JamesPRO**. Staat er **Project #… en taak #… aangemaakt**, dan is alles goed.",
        opname: { view: "sa-bestelling-productie", helpId: "productie-jamespro", alt: "Het blok JamesPRO met het aangemaakte project- en taaknummer" },
      },
      {
        tekst: "Staat er **Synchronisatie mislukt** met een reden, los die eerst op. Meestal: het bedrijf is nog niet gekoppeld aan een relatie.",
        opname: { view: "sa-bestelling-jamespro-fout", helpId: "productie-jamespro", alt: "Het blok JamesPRO met de melding dat de synchronisatie is mislukt" },
      },
      {
        tekst: "Klik op **Opnieuw proberen**. Lukt het, dan verschijnen de nummers van project en taak.",
        opname: { view: "sa-bestelling-jamespro-fout", helpId: "integraties-opnieuw", alt: "De knop Opnieuw proberen onder de foutmelding" },
      },
      { tekst: "Staat er **In wachtrij**, dan wordt de bestelling binnen een paar minuten verwerkt. Wil je niet wachten, klik dan op **Nu synchroniseren**." },
    ],
    resultaat: "De bestelling staat als project en taak in JamesPRO bij de juiste relatie.",
    alsHetMisgaat: [
      { probleem: "Het blok JamesPRO ontbreekt.", oplossing: "De koppeling staat uit. Zet hem aan bij Integraties." },
      { probleem: "Opnieuw proberen geeft dezelfde fout.", oplossing: "Koppel het bedrijf aan een relatie (tabblad JamesPRO van het bedrijf) en probeer het daarna nog eens." },
    ],
    gerelateerd: ["sa-bedrijf-jamespro-koppelen", "sa-jamespro-koppelen", "probleem-jamespro-sync"],
    bedoelingen: [
      "bestelling staat niet in jamespro",
      "synchronisatie mislukt",
      "opnieuw naar jamespro sturen",
      "project en taak aangemaakt",
      "koppeling per bestelling controleren",
      "wachtrij synchronisatie",
      "jamespro fout bij bestelling",
    ],
    laatstGecontroleerd: D,
  },
];
