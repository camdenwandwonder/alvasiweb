import type { Sop } from "@/handleiding/schema";
import { ALVASI_PERSONEEL, BH_SA, DATUM } from "./basis";

const PAGINA = "pagina-bestelregels";

export const sops: Sop[] = [
  {
    id: "bh-bestelregels-betaling",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "bestelregels",
    pagina: PAGINA,
    route: "/personeel",
    titel: "De bestelwijze kiezen: geen budget, euro of credits",
    watEnWaarom:
      "De bestelwijze bepaalt wat medewerkers zien en hoe hun budget werkt. Bij **Geen budget** betaalt het bedrijf alles, eventueel met een maximum per product. Bij **Euro** zien medewerkers europrijzen en een eurobudget. Bij **Credits** zien ze alleen credits; jij bepaalt wat één credit waard is.",
    voorafNodig: ["Het recht \"Kan bestelregels, budgetten en huisstijl beheren\"."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel**. Bovenaan staat de balk **Bestelregels** met de huidige instelling. Klik op **Wijzigen**.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-bestelregels", alt: "De balk Bestelregels bovenaan Personeel met de knop Wijzigen" },
        toonMij: { route: "/personeel", helpId: "personeel-bestelregels-wijzigen" },
      },
      {
        tekst: "Kies bij **1. Hoe betalen medewerkers?** een van de drie kaarten.",
        opname: { view: "bh-bestelregels-dialoog", helpId: "bestelregels-betaling", alt: "De drie keuzes Geen budget, Budget in euro en Budget in credits" },
      },
      {
        tekst: "Lees de **impact** onderaan: bij een wissel tussen euro en credits worden bestaande budgetten omgerekend.",
      },
      {
        tekst: "Klik op **Opslaan**.",
        opname: { view: "bh-bestelregels-dialoog", helpId: "bestelregels-opslaan", alt: "De knop Opslaan in het venster Bestelregels" },
      },
    ],
    resultaat: "De balk toont de nieuwe bestelwijze. Medewerkers zien bij hun volgende bezoek de prijzen in de nieuwe eenheid.",
    alsHetMisgaat: [
      { probleem: "Medewerkers moeten geen prijzen zien.", oplossing: "Kies Geen budget en zet \"Prijs tonen\" uit (zie Prijzen verbergen)." },
    ],
    gerelateerd: ["bh-bestelregels-credits", "bh-bestelregels-maxima", "bh-bestelregels-prijzen-verbergen", "begrip-budget", "begrip-credits"],
    bedoelingen: [
      "bestelwijze instellen",
      "overstappen op credits",
      "budget in euro of punten",
      "hoe betalen medewerkers",
      "bedrijf betaalt alles",
      "bestelregels wijzigen",
      "tokens in plaats van euro",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-bestelregels-credits",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "bestelregels",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Credits: de koers kiezen en budgetten omrekenen",
    watEnWaarom:
      "Bij credits kost een product een rond aantal credits, afgeleid van de europrijs die Alvasi instelt: creditprijs = europrijs ÷ koers, naar boven afgerond. De koers is wat één credit waard is. Wissel je de koers, dan worden budgetten meegeschaald zodat niemand er iets bij of af krijgt.",
    voorafNodig: ["De bestelwijze staat op credits, of je zet hem nu op credits."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik in de balk Bestelregels op **Wijzigen**. Kies **Budget in credits**.",
      },
      {
        tekst: "Vul bij **2. Wat is één credit waard?** de koers in, bijvoorbeeld € 5,00. Klik op **Gebruik voorstel** voor een koers die bij jullie prijzen past.",
        opname: { view: "bh-bestelregels-credits", helpId: "bestelregels-koers", alt: "Het veld voor de koers met een voorbeeld en de knop Gebruik voorstel" },
        toonMij: { route: "/personeel", helpId: "personeel-bestelregels-wijzigen" },
      },
      {
        tekst: "Lees het **voorbeeld** met jullie eigen producten en de waarschuwing als de afronding te grof wordt.",
      },
      {
        tekst: "Klik op **Opslaan**. De creditprijzen worden vastgezet; ze veranderen niet meer vanzelf.",
      },
    ],
    resultaat: "Medewerkers zien alleen credits. Jij ziet in de balk \"1 credit = € 5,00\" en de knop Creditprijzen.",
    alsHetMisgaat: [
      { probleem: "Goedkope producten kosten relatief veel credits.", oplossing: "Kies een kleinere koers (bijvoorbeeld € 1,00) of zet voor dat product een vaste creditprijs." },
    ],
    gerelateerd: ["bh-creditprijzen-beheren", "bh-bestelregels-betaling", "begrip-koers", "begrip-credits"],
    bedoelingen: [
      "koers van credits instellen",
      "wat is een credit waard",
      "hoeveel credits kost een product",
      "berekening credits",
      "punten waarde",
      "budget omrekenen naar credits",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-creditprijzen-beheren",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "bestelregels",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Creditprijzen per product vastzetten of bijwerken",
    watEnWaarom:
      "Elk product volgt de koers, maar je kunt per product een vaste creditprijs instellen. Wijzigt Alvasi later een europrijs, dan verandert de creditprijs niet vanzelf: je krijgt een waarschuwing en kiest zelf of je bijwerkt.",
    voorafNodig: ["De bestelwijze staat op credits."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik in de balk Bestelregels op **Creditprijzen**.",
        opname: { view: "bh-bestelregels-credits", helpId: "personeel-creditprijzen", alt: "De knop Creditprijzen in de balk Bestelregels" },
        toonMij: { route: "/personeel", helpId: "personeel-creditprijzen" },
      },
      {
        tekst: "Klik bij een product op **Aanpassen**, typ de creditprijs en klik op **Opslaan**. Het product krijgt het label **Vast**.",
        opname: { view: "bh-creditprijzen", alt: "De tabel Creditprijzen met per product de europrijs, credits en de instelling" },
      },
      {
        tekst: "Staat er een oranje waarschuwing? Klik op **Bijwerken** bij het product, of op **Alle voorstellen overnemen**.",
      },
      {
        tekst: "Wil je een vaste prijs loslaten? Klik op **Volg koers**.",
      },
    ],
    resultaat: "De creditprijzen kloppen weer met de europrijzen, of staan bewust vast.",
    gerelateerd: ["bh-bestelregels-credits", "begrip-koers"],
    bedoelingen: [
      "creditprijs aanpassen",
      "vaste prijs in credits",
      "europrijs is gewijzigd",
      "creditprijzen bijwerken",
      "product kost te veel credits",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestelregels-maxima",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "bestelregels",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Maximum per product aanzetten",
    watEnWaarom:
      "Een maximum per product beperkt het aantal stuks per periode, los van het budget. Je zet het hier aan voor het hele bedrijf en stelt de aantallen daarna per functie in. Je kiest ook wat er gebeurt met producten zonder maximum: vrij bestellen, of niet bestelbaar.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik in de balk Bestelregels op **Wijzigen**.",
      },
      {
        tekst: "Vink bij **Maximaal aantal per product** het vakje **Maximum per product gebruiken** aan.",
        opname: { view: "bh-bestelregels-dialoog", helpId: "bestelregels-maxima", alt: "Het vinkje Maximum per product gebruiken met de keuze voor producten zonder maximum" },
        toonMij: { route: "/personeel", helpId: "personeel-bestelregels-wijzigen" },
      },
      {
        tekst: "Kies voor **producten zonder maximum**: vrij te bestellen, of niet bestelbaar.",
      },
      {
        tekst: "Klik op **Opslaan** en stel daarna per functie de aantallen in.",
      },
    ],
    resultaat: "Bij functies verschijnt het blok Maximum per product, en medewerkers zien bij producten \"Nog 2 van 3 dit jaar\".",
    gerelateerd: ["bh-functie-maximum-per-product", "begrip-maximum"],
    bedoelingen: [
      "maximum per product aanzetten",
      "aantal per product beperken",
      "limiet per artikel",
      "producten zonder maximum blokkeren",
      "alleen vaste aantallen bestellen",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestelregels-prijzen-verbergen",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "bestelregels",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Prijzen verbergen voor medewerkers",
    watEnWaarom:
      "Betaalt het bedrijf alles, dan hoeven medewerkers de prijzen niet te zien. Bij Geen budget kies je of de prijs naast het maximum staat. Beheerders zien de prijzen altijd.",
    voorafNodig: ["De bestelwijze staat op Geen budget."],
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik in de balk Bestelregels op **Wijzigen**. Kies **Geen budget**.",
      },
      {
        tekst: "Zet onder Maximaal aantal per product het vinkje **Prijs tonen** uit.",
        toonMij: { route: "/personeel", helpId: "personeel-bestelregels-wijzigen" },
      },
      {
        tekst: "Klik op **Opslaan**.",
      },
    ],
    resultaat: "Medewerkers zien geen bedragen meer in de winkel, de winkelwagen en hun bestellingen. In de kop staat alleen hun aantal artikelen.",
    gerelateerd: ["bh-bestelregels-betaling", "probleem-geen-prijzen"],
    bedoelingen: [
      "prijzen verbergen",
      "medewerkers mogen geen prijzen zien",
      "zonder bedragen bestellen",
      "prijs tonen uitzetten",
      "geen euro's in de winkel",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-bestelregels-drempel",
    rollen: BH_SA,
    recht: "settings.manage",
    sectie: "bestelregels",
    pagina: PAGINA,
    route: "/personeel",
    titel: "Een goedkeuringsdrempel instellen",
    watEnWaarom:
      "Boven een bepaald bedrag wil je bestellingen eerst zien. De drempel geldt voor het hele bedrijf en wordt vergeleken met het totaal van een bestelling, in euro of credits. Per functie kun je daarnaast \"altijd goedkeuren\" instellen.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en klik in de balk Bestelregels op **Wijzigen**.",
      },
      {
        tekst: "Vul bij **Goedkeuring** het bedrag in waarboven goedkeuring nodig is, bijvoorbeeld 250. Leeg betekent geen drempel.",
        opname: { view: "bh-bestelregels-dialoog", helpId: "bestelregels-drempel", alt: "Het veld Bestellingen boven … moeten worden goedgekeurd" },
        toonMij: { route: "/personeel", helpId: "personeel-bestelregels-wijzigen" },
      },
      {
        tekst: "Klik op **Opslaan**.",
      },
    ],
    resultaat: "Bestellingen boven het bedrag worden een aanvraag; de medewerker ziet dat al bij het afronden.",
    gerelateerd: ["bh-functie-goedkeuring", "bh-waarom-aanvraag", "begrip-drempel"],
    bedoelingen: [
      "drempel voor goedkeuring",
      "boven een bedrag goedkeuren",
      "grote bestellingen controleren",
      "vanaf welk bedrag goedkeuring",
      "goedkeuringsgrens",
    ],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "bh-maandoverzicht-lezen",
    rollen: BH_SA,
    recht: "users.view",
    sectie: "bestelregels",
    pagina: "pagina-maandoverzicht",
    route: "/personeel?tab=overzicht",
    titel: "Het maandoverzicht lezen",
    watEnWaarom:
      "Het maandoverzicht vat een maand samen: bestellingen, besteding, per functie, meest besteld, budgetaanvragen en nieuwe medewerkers. Het blok Aandacht nodig toont altijd de stand van vandaag: wie bijna door zijn budget is, wie nooit bestelde, bij wie maten ontbreken.",
    stappen: [
      { ...ALVASI_PERSONEEL },
      {
        tekst: "Ga naar **Personeel** en open het tabblad **Maandoverzicht**.",
        opname: { view: "bh-personeel-medewerkers", helpId: "personeel-tabs", alt: "De tabbladen op Personeel" },
        toonMij: { route: "/personeel?tab=overzicht", helpId: "personeel-tabs" },
      },
      {
        tekst: "Blader met de pijltjes naar een andere maand. **Deze maand** brengt je terug.",
        opname: { view: "bh-personeel-maandoverzicht", helpId: "maandoverzicht-maand", alt: "De maandkiezer bovenaan het maandoverzicht" },
      },
      {
        tekst: "Lees onderaan **Aandacht nodig** en klik op een naam om de medewerker te openen.",
        opname: { view: "bh-personeel-maandoverzicht", helpId: "maandoverzicht-aandacht", alt: "Het blok Aandacht nodig met namen per aandachtspunt" },
      },
    ],
    resultaat: "Je weet hoe de maand verliep en wie je moet aanspreken, zonder te zoeken.",
    gerelateerd: ["bh-bestellingen-samenvatting", "bh-medewerkers-filteren"],
    bedoelingen: [
      "maandoverzicht",
      "hoe ging het deze maand",
      "wie heeft aandacht nodig",
      "maandrapport bestellingen",
      "samenvatting per maand",
      "budget bijna op",
    ],
    laatstGecontroleerd: DATUM,
  },
];
