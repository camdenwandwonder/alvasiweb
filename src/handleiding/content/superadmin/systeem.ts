import type { Sop } from "@/handleiding/schema";

const D = "2026-11-04";

export const sops: Sop[] = [
  {
    id: "sa-rapportages-lezen",
    rollen: ["superadmin"],
    sectie: "systeem",
    pagina: "admin-rapportages",
    route: "/admin/reports",
    titel: "Rapportages lezen en exporteren",
    watEnWaarom:
      "Rapportages toont de omzet en het aantal bestellingen over alle bedrijven, en per bedrijf. Afgewezen en geannuleerde bestellingen tellen niet mee. Voor de administratie exporteer je alles in één CSV.",
    stappen: [
      {
        tekst: "Ga naar **Rapportages**. Bovenaan staan de totale omzet, het aantal bestellingen en wat op goedkeuring wacht.",
        opname: { view: "sa-rapportages", helpId: "rapportages-kaarten", alt: "Drie kaarten met Omzet, Bestellingen en Wacht op goedkeuring" },
      },
      {
        tekst: "Kijk bij **Per bedrijf** welke klant hoeveel bestelde en voor welk bedrag, gesorteerd op omzet.",
        opname: { view: "sa-rapportages", helpId: "rapportages-per-bedrijf", alt: "De lijst Per bedrijf met aantal bestellingen en omzet per klant" },
      },
      {
        tekst: "Klik op **Exporteer CSV** voor alle bestellingen met bedrijf, status, aantal artikelen, totaal en datum.",
        opname: { view: "sa-rapportages", helpId: "rapportages-export", alt: "De knop Exporteer CSV rechtsboven" },
      },
      { tekst: "Wil je filteren op periode, medewerker of product, of exporteren naar Excel? Gebruik dan **Bestellingen**; de link staat onderaan." },
    ],
    resultaat: "Je weet de omzet per klant en hebt een bestand voor de administratie.",
    alsHetMisgaat: [
      { probleem: "De omzet lijkt te laag.", oplossing: "Alleen goedgekeurde bestellingen tellen mee. Wat wacht op goedkeuring, staat apart." },
    ],
    gerelateerd: ["sa-bestellingen-doorzoeken"],
    bedoelingen: [
      "omzet per klant",
      "rapportage bekijken",
      "cijfers exporteren",
      "hoeveel is er besteld",
      "csv export van alle bestellingen",
      "statistieken",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-jamespro-koppelen",
    rollen: ["superadmin"],
    sectie: "systeem",
    pagina: "admin-integraties",
    route: "/admin/integrations",
    titel: "JamesPRO verbinden, instellen en testen",
    watEnWaarom:
      "Met de koppeling maakt het portaal bij elke goedgekeurde bestelling automatisch een project en een taak aan in JamesPRO, bij de relatie van het bedrijf. Je verbindt één keer met je JamesPRO-account; het portaal bewaart alleen een sleutel, niet je wachtwoord.",
    voorafNodig: ["Je JamesPRO-gebruikersnaam (e-mail) en wachtwoord."],
    stappen: [
      {
        tekst: "Ga naar **Integraties**. Vul bij **JamesPRO-verbinding** je gebruikersnaam en wachtwoord in en klik op **Verbinden**.",
        opname: { view: "sa-integraties-verbinden", helpId: "integraties-sleutel", alt: "Het blok JamesPRO-verbinding met gebruikersnaam, wachtwoord en de knop Verbinden" },
      },
      {
        tekst: "Na het verbinden zie je een groene melding met je naam. Klik op **Test verbinding** om te controleren of het werkt.",
        opname: { view: "sa-integraties", helpId: "integraties-sleutel", alt: "Het blok met de groene melding Verbonden en de knoppen Test verbinding en Ontkoppelen" },
      },
      {
        tekst: "Vink bij **Instellingen** **Koppeling actief** aan. Pas zo nodig de sjablonen voor de projecttitel, de briefing en de taak aan; onder elk veld staat een voorbeeld. Klik op **Instellingen opslaan**.",
        opname: { view: "sa-integraties", helpId: "integraties-sjablonen", alt: "Het blok Instellingen met het vinkje Koppeling actief en de sjablonen" },
      },
      {
        tekst: "Test met een echte bestelling: kies bij **Test met een bestelling** een veilige testbestelling en klik op **Verstuur naar JamesPRO**. Er wordt echt een project en taak aangemaakt.",
        opname: { view: "sa-integraties", helpId: "integraties-test", alt: "Het blok Test met een bestelling met de keuzelijst en de knop Verstuur naar JamesPRO" },
      },
      { tekst: "Koppel daarna elk bedrijf aan zijn relatie (zie **Een bedrijf koppelen aan een relatie in JamesPRO**)." },
    ],
    resultaat: "Elke goedgekeurde bestelling verschijnt als project en taak in JamesPRO, met de gegevens uit je sjablonen.",
    alsHetMisgaat: [
      { probleem: "Verbinden mislukt.", oplossing: "Controleer gebruikersnaam en wachtwoord in JamesPRO zelf. Het portaal gebruikt dezelfde gegevens." },
      { probleem: "De test geeft: bedrijf niet gekoppeld.", oplossing: "Koppel het bedrijf van die bestelling eerst aan een relatie." },
      { probleem: "Taken komen bij de verkeerde persoon.", oplossing: "Kies bij Toegewezen JamesPRO-gebruiker een specifieke gebruiker met zijn ID." },
    ],
    gerelateerd: ["sa-bedrijf-jamespro-koppelen", "sa-jamespro-per-bestelling", "begrip-jamespro", "probleem-jamespro-sync"],
    bedoelingen: [
      "jamespro koppelen",
      "integratie instellen",
      "koppeling werkt niet",
      "verbinden met jamespro",
      "sjablonen voor projecten aanpassen",
      "koppeling testen",
      "koppeling uitzetten",
      "wie krijgt de taak in jamespro",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-account",
    rollen: ["superadmin"],
    sectie: "systeem",
    pagina: "admin-account",
    route: "/admin/account",
    titel: "Je Alvasi-account bekijken en uitloggen",
    watEnWaarom:
      "Op Account zie je met welk e-mailadres je bent ingelogd. Het Alvasi-beheeraccount ziet en mag alles; deel het wachtwoord daarom met niemand.",
    stappen: [
      {
        tekst: "Klik linksonder op je naam. Je ziet je naam, e-mailadres en de rol Superadmin.",
        opname: { view: "sa-account", helpId: "account-gegevens", alt: "Het blok Gegevens met naam, e-mail en rol" },
      },
      {
        tekst: "Klik op **Uitloggen** als je klaar bent, zeker op een gedeelde computer.",
        opname: { view: "sa-account", helpId: "account-uitloggen", alt: "De knop Uitloggen onder de gegevens" },
      },
      { tekst: "Je wachtwoord wijzigen doe je op **Alvasi-team**: klik bij je eigen naam op **Wachtwoord**." },
    ],
    resultaat: "Je weet met welk account je werkt en je bent veilig uitgelogd.",
    alsHetMisgaat: [
      { probleem: "Je bent je wachtwoord kwijt.", oplossing: "Vraag een collega van het Alvasi-team om via **Alvasi-team** een nieuw wachtwoord voor je in te stellen; de inlogpagina heeft geen eigen herstelknop." },
    ],
    bedoelingen: [
      "uitloggen",
      "mijn account",
      "wachtwoord wijzigen alvasi",
      "met welk account ben ik ingelogd",
      "wachtwoord vergeten",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-winkel-bekijken-als",
    rollen: ["superadmin"],
    sectie: "systeem",
    pagina: "admin-bedrijf",
    route: "/admin/companies",
    titel: "De winkel bekijken zoals een medewerker van een bedrijf die ziet",
    watEnWaarom:
      "Wat een medewerker ziet, hangt af van zijn functie, budget en maxima. Met het winkelvoorbeeld kijk je mee zonder in te loggen als die persoon. Handig om te controleren of een product zichtbaar is of hoe een creditprijs eruitziet.",
    stappen: [
      {
        tekst: "Open het bedrijf via **Bedrijven** en klik op het tabblad **Personeel**.",
        opname: { view: "sa-bedrijf-tabs", helpId: "bedrijf-tabs", alt: "De tabbladen van een bedrijf met Personeel" },
      },
      { tekst: "Klik op de medewerker. In het paneel staat de link **Bekijk de winkel als …**. Klik erop." },
      { tekst: "Je ziet de winkel met het budget, de maxima, de catalogus en de maten van die medewerker. Bestellen is uitgeschakeld." },
      { tekst: "Klik op **Terug naar personeel** om verder te gaan." },
    ],
    resultaat: "Je weet zeker wat deze medewerker in de winkel ziet, zonder zijn wachtwoord te gebruiken.",
    alsHetMisgaat: [
      { probleem: "De medewerker ziet geen producten.", oplossing: "Kijk bij zijn functie onder Catalogus welke categorieën zichtbaar zijn, en of de producten Actief zijn." },
    ],
    gerelateerd: ["probleem-bedrijf-ziet-product-niet", "sa-bedrijf-personeel"],
    bedoelingen: [
      "winkel bekijken als medewerker",
      "wat ziet een medewerker",
      "meekijken met een klant",
      "controleren of een product zichtbaar is",
      "winkelvoorbeeld",
      "inloggen als een medewerker",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-handleiding-andere-rol",
    rollen: ["superadmin"],
    sectie: "systeem",
    route: "/admin/handleiding",
    titel: "De handleiding bekijken zoals een beheerder of medewerker die ziet",
    watEnWaarom:
      "De handleiding past zich aan de rol aan: een medewerker ziet alleen wat hij zelf kan doen. Als Alvasi wissel je van rol om de uitleg te zien die een klant krijgt, bijvoorbeeld om iemand telefonisch te helpen of een pagina door te sturen.",
    stappen: [
      { tekst: "Ga naar **Handleiding** in het menu." },
      { tekst: "Kies rechtsboven bij **Je leest als** de rol **Beheerder** of **Medewerker**. De secties en taken wisselen mee." },
      { tekst: "Zoek de taak en stuur de klant de link van de pagina, of kies **Afdrukken** voor een nette PDF per rol." },
    ],
    resultaat: "Je ziet precies de uitleg die de klant ziet en kunt hem er direct naartoe sturen.",
    bedoelingen: [
      "handleiding voor beheerders bekijken",
      "wat ziet een medewerker in de handleiding",
      "handleiding doorsturen naar een klant",
      "rol wisselen in de handleiding",
      "handleiding afdrukken",
    ],
    laatstGecontroleerd: D,
  },
];
