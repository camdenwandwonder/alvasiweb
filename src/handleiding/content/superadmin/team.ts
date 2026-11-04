import type { PaginaUitleg, Sop } from "@/handleiding/schema";

const D = "2026-11-04";

export const sops: Sop[] = [
  {
    id: "sa-team-collega-toevoegen",
    rollen: ["superadmin"],
    sectie: "systeem",
    pagina: "admin-team",
    route: "/admin/team",
    titel: "Een collega toevoegen aan het Alvasi-team",
    watEnWaarom:
      "Een collega van Alvasi krijgt een eigen beheeraccount. Daarmee ziet hij alle bedrijven, bestellingen en instellingen, net als jij. Deel daarom nooit één account met meerdere mensen: zo blijft zichtbaar wie wat deed.",
    voorafNodig: ["Het e-mailadres van je collega."],
    stappen: [
      {
        tekst: "Ga naar **Alvasi-team** (onder Systeem) en klik rechtsboven op **Collega toevoegen**.",
        opname: { view: "sa-team", helpId: "team-toevoegen", alt: "De knop Collega toevoegen rechtsboven op de pagina Alvasi-team" },
        toonMij: { route: "/admin/team", helpId: "team-toevoegen" },
      },
      {
        tekst: "Vul de naam en het e-mailadres in. Klik op **Genereer** voor een sterk wachtwoord, of typ er zelf een van minimaal 8 tekens.",
        opname: { view: "sa-team-formulier", helpId: "team-formulier", alt: "Het formulier Collega toevoegen met naam, e-mailadres en wachtwoord" },
      },
      {
        tekst: "Kopieer het wachtwoord en klik op **Toevoegen**. De collega staat nu in de lijst als Actief.",
        opname: { view: "sa-team", helpId: "team-rij", alt: "Een rij in de lijst van het Alvasi-team met naam, status Actief en de acties" },
      },
      {
        tekst: "Geef het e-mailadres en het wachtwoord zelf door, bijvoorbeeld mondeling of via een veilig kanaal. Het portaal verstuurt geen e-mail.",
      },
    ],
    resultaat: "Je collega logt in op de inlogpagina en komt direct in het beheer van Alvasi.",
    alsHetMisgaat: [
      { probleem: "Er bestaat al een account met dit e-mailadres.", oplossing: "Het adres is al in gebruik, misschien als medewerker van een bedrijf. Gebruik een ander adres of kijk bij dat bedrijf onder Personeel." },
      { probleem: "Je collega kan niet inloggen.", oplossing: "Controleer of het e-mailadres precies klopt en stel via **Wachtwoord** een nieuw wachtwoord in." },
    ],
    gerelateerd: ["sa-team-collega-beheren", "sa-account"],
    bedoelingen: [
      "nieuwe superadmin toevoegen",
      "collega toegang geven tot het beheer",
      "een beheerder van alvasi aanmaken",
      "extra admin account",
      "iemand van alvasi laten inloggen",
      "teamlid toevoegen",
      "nieuw beheeraccount",
      "collega aanmaken",
    ],
    laatstGecontroleerd: D,
    populair: true,
  },
  {
    id: "sa-team-collega-beheren",
    rollen: ["superadmin"],
    sectie: "systeem",
    pagina: "admin-team",
    route: "/admin/team",
    titel: "Gegevens, wachtwoord of toegang van een collega wijzigen",
    watEnWaarom:
      "Bij elke collega kun je de naam en het e-mailadres aanpassen, een nieuw wachtwoord instellen, en de toegang stopzetten. Deactiveren is meestal beter dan verwijderen: de collega kan niet meer inloggen, maar zijn naam blijft in de geschiedenis staan.",
    voorafNodig: ["Je kunt je eigen account niet deactiveren of verwijderen; vraag dat aan een collega."],
    stappen: [
      {
        tekst: "Ga naar **Alvasi-team**. Achter elke collega staan de knoppen **Bewerken**, **Wachtwoord** en **Verwijderen**.",
        opname: { view: "sa-team", helpId: "team-acties", alt: "De knoppen Bewerken, Wachtwoord en Verwijderen achter een collega" },
        toonMij: { route: "/admin/team", helpId: "team-acties" },
      },
      {
        tekst: "Klik op **Bewerken** om de naam of het e-mailadres te wijzigen. Zet **Status** op Gedeactiveerd om de toegang te stoppen en klik op **Opslaan**.",
      },
      {
        tekst: "Klik op **Wachtwoord** om een nieuw wachtwoord in te stellen. Geef het zelf door; het wordt niet gemaild.",
      },
      {
        tekst: "Klik op **Verwijderen** alleen als het account echt weg moet. Bevestig met **Verwijderen**. Het laatste actieve account van het team kan nooit worden verwijderd.",
      },
    ],
    resultaat: "De collega heeft de nieuwe gegevens, een nieuw wachtwoord of geen toegang meer.",
    alsHetMisgaat: [
      { probleem: "De knop Verwijderen is grijs.", oplossing: "Dit is het laatste actieve account van het team. Voeg eerst een andere collega toe of activeer er een." },
      { probleem: "Je wilt je eigen wachtwoord wijzigen.", oplossing: "Klik bij je eigen naam op **Wachtwoord**; dat mag wel. Deactiveren of verwijderen van jezelf kan niet." },
    ],
    gerelateerd: ["sa-team-collega-toevoegen"],
    bedoelingen: [
      "collega deactiveren",
      "toegang van een collega stoppen",
      "wachtwoord van een collega resetten",
      "mijn eigen wachtwoord wijzigen als alvasi",
      "superadmin verwijderen",
      "e-mailadres van een collega aanpassen",
      "collega is uit dienst",
      "beheeraccount uitzetten",
    ],
    laatstGecontroleerd: D,
  },
];

export const paginas: PaginaUitleg[] = [
  {
    id: "admin-team",
    rollen: ["superadmin"],
    titel: "Alvasi-team",
    route: "/admin/team",
    watIsHet: "De lijst van collega's bij Alvasi die het beheer mogen gebruiken, met hun status.",
    waaromBestaatHet:
      "Ieder teamlid werkt met een eigen account. Zo zie je in de geschiedenis wie wat deed, en kun je iemand die vertrekt direct de toegang afnemen zonder een gedeeld wachtwoord te hoeven veranderen.",
    watKunJe: ["sa-team-collega-toevoegen", "sa-team-collega-beheren"],
    naslag: [
      { naam: "Collega", uitleg: "Naam en e-mailadres. Achter je eigen naam staat (jij)." },
      { naam: "Status", uitleg: "Actief kan inloggen; Gedeactiveerd niet meer, maar blijft in de geschiedenis." },
      { naam: "Sinds", uitleg: "De dag waarop het account is aangemaakt." },
      { naam: "Bewerken", uitleg: "Naam, e-mailadres en status wijzigen." },
      { naam: "Wachtwoord", uitleg: "Een nieuw wachtwoord instellen; ook voor jezelf." },
      { naam: "Verwijderen", uitleg: "Het account weghalen. Grijs als dit het laatste actieve account is." },
    ],
    overzichtOpname: { view: "sa-team", alt: "De pagina Alvasi-team met de lijst van collega's" },
    bedoelingen: ["wie heeft toegang tot het beheer", "alvasi accounts", "teamleden", "superadmins bekijken"],
    laatstGecontroleerd: D,
  },
];
