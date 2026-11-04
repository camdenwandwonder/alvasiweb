import type { Sop } from "@/handleiding/schema";
import { ALVASI_INSTELLINGEN, BH_SA, DATUM } from "./basis";

export const sops: Sop[] = [
  {
    id: "bh-bedrijfsgegevens",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "instellingen",
    pagina: "pagina-instellingen-algemeen",
    route: "/settings/algemeen",
    titel: "Bedrijfsgegevens en contactpersonen bijwerken",
    watEnWaarom:
      "Onder Algemeen staan de naam van je portaal, de korte naam voor het menu, en wie Alvasi kan benaderen bij vragen. Ook staat hier je contactpersoon bij Alvasi; die vult Alvasi zelf in.",
    voorafNodig: ["Het recht \"Kan bestelregels, budgetten en huisstijl beheren\"."],
    stappen: [
      { ...ALVASI_INSTELLINGEN },
      {
        tekst: "Ga naar **Instellingen**. Je komt op **Algemeen**.",
        opname: { view: "bh-instellingen-algemeen", helpId: "instellingen-menu", alt: "Het menu links met Algemeen, Huisstijl, Startpagina, Leveradressen en Wijzigingen" },
        toonMij: { route: "/settings/algemeen", helpId: "instellingen-menu" },
      },
      {
        tekst: "Klik bij een regel in **Bedrijfsgegevens** op **Wijzig**, pas de tekst aan en klik op **Opslaan**.",
        opname: { view: "bh-instellingen-algemeen", helpId: "algemeen-gegevens", alt: "Het blok Bedrijfsgegevens met per regel een knop Wijzig" },
      },
      {
        tekst: "Lees onder **Je contactpersoon bij Alvasi** wie je kunt bellen of mailen. Staat er \"Nog niet ingevuld\"? Vraag het Alvasi.",
      },
    ],
    resultaat: "De naam staat meteen in de zijbalk en op pakbonnen. Elke wijziging komt in het onderdeel Wijzigingen.",
    gerelateerd: ["bh-bestelvoorkeuren", "bh-wijzigingen-lezen"],
    bedoelingen: [
      "bedrijfsnaam wijzigen",
      "contactpersoon instellen",
      "wie is mijn contact bij Alvasi",
      "naam in het menu aanpassen",
      "bedrijfsgegevens",
      "telefoonnummer bedrijf",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestelvoorkeuren",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "instellingen",
    pagina: "pagina-instellingen-algemeen",
    route: "/settings/algemeen",
    titel: "Bestelreferentie en kostenplaatsen instellen",
    watEnWaarom:
      "Wil je op elke bestelling een PO-nummer of een kostenplaats voor je administratie? Stel dat hier in. Je kiest per veld: uit, vragen (optioneel) of verplicht. Het komt op de afrondpagina, de bestelling, de pakbon en in de export, en je kunt erop zoeken.",
    stappen: [
      { ...ALVASI_INSTELLINGEN },
      {
        tekst: "Ga naar **Instellingen**, onderdeel **Algemeen**, en scrol naar **Bestelvoorkeuren**.",
        opname: { view: "bh-instellingen-algemeen", helpId: "algemeen-bestelvoorkeuren", alt: "Het blok Bestelvoorkeuren met bestelreferentie en kostenplaats" },
        toonMij: { route: "/settings/algemeen", helpId: "algemeen-bestelvoorkeuren" },
      },
      {
        tekst: "Kies bij **Bestelreferentie** uit, vragen of verplicht, en geef het veld een naam, bijvoorbeeld PO-nummer.",
      },
      {
        tekst: "Kies bij **Kostenplaats** uit, vragen of verplicht, en vul de lijst met kostenplaatsen, bijvoorbeeld per vestiging.",
      },
      {
        tekst: "Klik op **Bestelvoorkeuren opslaan**.",
      },
    ],
    resultaat: "Bij het afronden verschijnt het blok Bestelgegevens. Verplichte velden blokkeren de knop Bestelling plaatsen tot ze zijn ingevuld.",
    gerelateerd: ["bh-bestellingen-exporteren", "begrip-kostenplaats"],
    bedoelingen: [
      "po-nummer bij bestelling",
      "kostenplaats instellen",
      "referentie verplicht maken",
      "inkoopnummer op de bestelling",
      "afdeling doorbelasten",
      "extra veld bij bestellen",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-huisstijl-logo",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "instellingen",
    pagina: "pagina-instellingen-huisstijl",
    route: "/settings/huisstijl",
    titel: "Logo en icoon uploaden",
    watEnWaarom:
      "Het logo staat in de zijbalk, op pakbonnen en in de kop. Het vierkante icoon wordt gebruikt als de zijbalk is ingeklapt en in het tabblad van de browser. Je ziet direct hoe het eruitziet op ware grootte, op een lichte en een donkere achtergrond.",
    stappen: [
      { ...ALVASI_INSTELLINGEN },
      {
        tekst: "Ga naar **Instellingen**, onderdeel **Huisstijl**.",
      },
      {
        tekst: "Klik bij **Logo (liggend)** op het vak en kies een bestand: PNG, SVG of JPG, minimaal 400 px breed, maximaal 2 MB.",
        opname: { view: "bh-instellingen-huisstijl", helpId: "huisstijl-logo", alt: "Het blok Logo met het liggende logo, het vierkante icoon en de voorbeelden op ware grootte" },
        toonMij: { route: "/settings/huisstijl", helpId: "huisstijl-logo" },
      },
      {
        tekst: "Upload bij **Icoon (vierkant)** een vierkant bestand van minimaal 128 px.",
      },
      {
        tekst: "Controleer de voorbeelden eronder en klik op **Huisstijl opslaan**.",
        opname: { view: "bh-instellingen-huisstijl", helpId: "huisstijl-opslaan", alt: "De knop Huisstijl opslaan" },
      },
    ],
    resultaat: "Het logo staat linksboven voor iedereen van je bedrijf. Pakbonnen krijgen het logo in de kop.",
    alsHetMisgaat: [
      { probleem: "Het logo is onscherp.", oplossing: "Upload een groter bestand (liefst SVG of een PNG van 800 px breed)." },
      { probleem: "Het logo staat op een witte achtergrond en valt weg.", oplossing: "Kijk in het voorbeeld op donkere achtergrond en kies zo nodig een versie met transparante achtergrond." },
    ],
    gerelateerd: ["bh-huisstijl-kleuren"],
    bedoelingen: [
      "logo uploaden",
      "logo wijzigen",
      "icoon instellen",
      "favicon",
      "logo in de zijbalk",
      "welke afmeting moet het logo hebben",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-huisstijl-kleuren",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "instellingen",
    pagina: "pagina-instellingen-huisstijl",
    route: "/settings/huisstijl",
    titel: "Kleuren kiezen met de contrastcontrole",
    watEnWaarom:
      "De hoofdkleur gebruikt het portaal voor knoppen, het actieve menu-item en labels; er staat altijd witte tekst op. De contrastcontrole zegt of die tekst leesbaar blijft. Is de kleur te licht, dan stelt het portaal een donkerdere tint van dezelfde kleur voor.",
    stappen: [
      { ...ALVASI_INSTELLINGEN },
      {
        tekst: "Ga naar **Instellingen**, onderdeel **Huisstijl**, en scrol naar **Kleuren**.",
      },
      {
        tekst: "Klik op het kleurvak of typ de kleurcode (bijvoorbeeld #1F2A44). Lees de regel eronder: groen is goed, oranje is te weinig contrast.",
        opname: { view: "bh-instellingen-huisstijl", helpId: "huisstijl-kleuren", alt: "Het blok Kleuren met de hoofdkleur, de contrastcontrole en de tweede kleur" },
        toonMij: { route: "/settings/huisstijl", helpId: "huisstijl-kleuren" },
      },
      {
        tekst: "Staat er een voorstel? Klik op **Gebruik voorstel** voor een leesbare tint.",
      },
      {
        tekst: "Bekijk het **Voorbeeld** eronder en klik op **Huisstijl opslaan**.",
        opname: { view: "bh-instellingen-huisstijl", helpId: "huisstijl-voorbeeld", alt: "Het mini-portaal dat de gekozen kleuren toont" },
      },
    ],
    resultaat: "Knoppen, het menu en labels krijgen de nieuwe kleur voor iedereen van je bedrijf.",
    alsHetMisgaat: [
      { probleem: "Je bedrijfskleur wordt afgekeurd.", oplossing: "Gebruik de voorgestelde tint voor knoppen; je echte kleur blijft zichtbaar in het logo en als tweede kleur." },
    ],
    gerelateerd: ["bh-huisstijl-logo"],
    bedoelingen: [
      "kleuren instellen",
      "huisstijl kleur wijzigen",
      "knopkleur aanpassen",
      "tekst is niet leesbaar op de kleur",
      "contrast van de kleur",
      "bedrijfskleur in het portaal",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-startpagina-aankleden",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "instellingen",
    pagina: "pagina-instellingen-startpagina",
    route: "/settings/startpagina",
    titel: "Welkomsttekst, sfeerbeelden en een mededeling instellen",
    watEnWaarom:
      "Hier kleed je het portaal aan. De welkomsttekst staat op de startpagina, sfeerbeelden wisselen bovenaan de startpagina, en een mededeling staat bovenaan de winkel, bijvoorbeeld een deadline voor de winterjassen.",
    stappen: [
      { ...ALVASI_INSTELLINGEN },
      {
        tekst: "Ga naar **Instellingen**, onderdeel **Startpagina**. Typ een **welkomsttekst** van maximaal 140 tekens en klik op **Opslaan**.",
        opname: { view: "bh-instellingen-startpagina", helpId: "startpagina-welkom", alt: "Het blok Welkomsttekst met de teller en het voorbeeld" },
        toonMij: { route: "/settings/startpagina", helpId: "startpagina-welkom" },
      },
      {
        tekst: "Typ bij **Mededeling in de winkel** de tekst en kies vanaf en tot en met welke datum hij zichtbaar is. Klik op **Opslaan**.",
        opname: { view: "bh-instellingen-startpagina", helpId: "startpagina-mededeling", alt: "Het blok Mededeling met tekst, datums en voorbeeld" },
      },
      {
        tekst: "Upload bij **Sfeerbeelden** liggende foto's van minimaal 1600 px breed. Orden ze met de pijltjes of verwijder ze. Dat geldt meteen.",
        opname: { view: "bh-instellingen-startpagina", helpId: "startpagina-beelden", alt: "Het blok Sfeerbeelden met twee foto's" },
      },
    ],
    resultaat: "Beheerders zien de tekst en beelden op Start; iedereen ziet de mededeling in de winkel zolang de datums lopen.",
    gerelateerd: ["bh-start-gebruiken"],
    bedoelingen: [
      "welkomsttekst instellen",
      "mededeling in de winkel plaatsen",
      "bericht bovenaan de winkel",
      "sfeerbeelden uploaden",
      "foto's op de startpagina",
      "deadline melden aan medewerkers",
      "banner in de winkel",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-adres-toevoegen",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "instellingen",
    pagina: "pagina-instellingen-leveradressen",
    route: "/settings/leveradressen",
    titel: "Een leveradres toevoegen of bewerken",
    watEnWaarom:
      "Bestellingen gaan naar een van de vaste leveradressen van je bedrijf; het standaardadres staat bij het afronden voorgeselecteerd. Met postcode en huisnummer vult het portaal straat en plaats automatisch in. Kiest een medewerker een ander adres, dan vraagt dat goedkeuring.",
    stappen: [
      { ...ALVASI_INSTELLINGEN },
      {
        tekst: "Ga naar **Instellingen**, onderdeel **Leveradressen**, en klik op **Adres toevoegen**. Of klik bij een adres op **Bewerken**.",
        opname: { view: "bh-instellingen-leveradressen", helpId: "adres-toevoegen", alt: "De knop Adres toevoegen boven de adreskaartjes" },
        toonMij: { route: "/settings/leveradressen", helpId: "adres-toevoegen" },
      },
      {
        tekst: "Geef het adres een naam, typ de **postcode** en het **huisnummer** en klik op **Zoek**. Straat en plaats worden ingevuld.",
        opname: { view: "bh-adres-dialoog", helpId: "adres-postcode-zoek", alt: "Het venster Adres toevoegen met postcode, huisnummer en de knop Zoek" },
      },
      {
        tekst: "Vul zo nodig de contactpersoon, het telefoonnummer en een afleverinstructie in.",
      },
      {
        tekst: "Vink **Maak dit het standaard leveradres** aan als dat zo is, en klik op **Adres toevoegen**.",
      },
    ],
    resultaat: "Het adres staat als kaartje in de lijst en is te kiezen bij het afronden van een bestelling.",
    alsHetMisgaat: [
      { probleem: "Zoeken vindt het adres niet.", oplossing: "Controleer de postcode (vier cijfers en twee letters) of vul straat en plaats zelf in." },
    ],
    gerelateerd: ["bh-adres-archiveren"],
    bedoelingen: [
      "leveradres toevoegen",
      "nieuw afleveradres",
      "adres wijzigen",
      "standaardadres instellen",
      "vestiging toevoegen",
      "postcode zoeken",
      "waar wordt er geleverd",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-adres-archiveren",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "instellingen",
    pagina: "pagina-instellingen-leveradressen",
    route: "/settings/leveradressen",
    titel: "Een leveradres archiveren of terugzetten",
    watEnWaarom:
      "Een adres dat niet meer in gebruik is, archiveer je. Het is dan niet meer te kiezen, maar bestellingen die ernaartoe gingen houden het adres. Het standaardadres kun je niet archiveren; maak eerst een ander adres standaard.",
    stappen: [
      { ...ALVASI_INSTELLINGEN },
      {
        tekst: "Ga naar **Instellingen**, onderdeel **Leveradressen**. Is het adres standaard? Klik bij een ander adres eerst op **Maak standaard**.",
        opname: { view: "bh-instellingen-leveradressen", helpId: "adres-kaart", alt: "Een adreskaartje met de knoppen Bewerken, Maak standaard en Archiveren" },
      },
      {
        tekst: "Klik op **Archiveren**. Het venster zegt hoeveel open bestellingen nog naar dit adres gaan. Bevestig.",
        opname: { view: "bh-instellingen-leveradressen", helpId: "adres-archiveren", alt: "De knop Archiveren op een adreskaartje" },
        toonMij: { route: "/settings/leveradressen", helpId: "adres-archiveren" },
      },
      {
        tekst: "Terugzetten: klap **Gearchiveerd** open en klik bij het adres op **Terugzetten**.",
      },
    ],
    resultaat: "Het adres verdwijnt uit de keuze bij het afronden; lopende bestellingen veranderen niet.",
    gerelateerd: ["bh-adres-toevoegen", "probleem-adres-archiveren"],
    bedoelingen: [
      "adres verwijderen",
      "oud adres weghalen",
      "vestiging gesloten",
      "adres archiveren",
      "adres terugzetten",
      "adres kan niet weg",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-wijzigingen-lezen",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "instellingen",
    pagina: "pagina-instellingen-wijzigingen",
    route: "/settings/wijzigingen",
    titel: "Zien wie wat aanpaste in de instellingen",
    watEnWaarom:
      "Elke wijziging aan de huisstijl, de startpagina, de bestelvoorkeuren en de leveradressen wordt vastgelegd met naam en tijd. Zo zie je wie de kleur veranderde of een adres archiveerde.",
    stappen: [
      { ...ALVASI_INSTELLINGEN },
      {
        tekst: "Ga naar **Instellingen**, onderdeel **Wijzigingen**.",
        opname: { view: "bh-instellingen-wijzigingen", helpId: "wijzigingen-lijst", alt: "De lijst met wijzigingen: wie, wat en wanneer" },
        toonMij: { route: "/settings/wijzigingen", helpId: "wijzigingen-lijst" },
      },
      {
        tekst: "Klik op **Meer laden** voor oudere wijzigingen.",
      },
    ],
    resultaat: "Je weet wie wat wanneer aanpaste. Wijzigingen aan functies en medewerkers staan op hun eigen kaart op Personeel.",
    gerelateerd: ["bh-functie-geschiedenis"],
    bedoelingen: [
      "wie heeft de instellingen gewijzigd",
      "logboek instellingen",
      "wanneer is het logo veranderd",
      "geschiedenis van wijzigingen",
      "wie heeft het adres gearchiveerd",
    ],
    laatstGecontroleerd: DATUM,
  },
];
