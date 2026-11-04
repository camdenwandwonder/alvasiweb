import type { Begrip } from "@/handleiding/schema";
import { BH_SA } from "./basis";

export const begrippen: Begrip[] = [
  {
    id: "begrip-koers",
    term: "Koers",
    rollen: BH_SA,
    uitleg:
      "Wat één credit waard is in euro. De creditprijs van een product is de europrijs gedeeld door de koers, naar boven afgerond op hele credits. Bij een koers van € 5,00 kost een jas van € 99,00 dus 20 credits. Wissel je de koers, dan worden budgetten meegeschaald.",
    gerelateerd: ["bh-bestelregels-credits", "begrip-credits"],
    bedoelingen: ["wat is de koers", "waarde van een credit", "hoe worden credits berekend", "wisselkoers credits"],
  },
  {
    id: "begrip-periode",
    term: "Periode en reset",
    rollen: BH_SA,
    uitleg:
      "Budgetten en maxima gelden per periode: per maand, kwartaal, jaar of eenmalig. Aan het begin van een nieuwe periode begint de teller opnieuw; wat over was, vervalt. Bij medewerkers staat wanneer het vernieuwt.",
    gerelateerd: ["bh-functie-budget", "begrip-budget"],
    bedoelingen: ["wanneer vernieuwt het budget", "per jaar of per maand", "reset van het budget", "periode van het maximum"],
  },
  {
    id: "begrip-drempel",
    term: "Goedkeuringsdrempel",
    rollen: BH_SA,
    uitleg:
      "Een bedrag in de Bestelregels. Is het totaal van een bestelling hoger, dan wordt hij een aanvraag die een goedkeurder beoordeelt. De drempel geldt voor het hele bedrijf, in euro of credits. Per functie kun je daarnaast altijd goedkeuring vragen.",
    gerelateerd: ["bh-bestelregels-drempel", "bh-functie-goedkeuring", "begrip-aanvraag"],
    bedoelingen: ["wat is de drempel", "vanaf welk bedrag goedkeuring", "goedkeuringsgrens"],
  },
  {
    id: "begrip-catalogus-per-functie",
    term: "Catalogus per functie",
    rollen: BH_SA,
    uitleg:
      "Per functie kies je welke categorieën in de winkel staan. Een monteur ziet dan wel kleding maar geen reclamemateriaal. Functies die alle bestellingen van het bedrijf mogen zien, zien altijd de volledige catalogus.",
    gerelateerd: ["bh-functie-catalogus", "bh-persoon-winkel-bekijken"],
    bedoelingen: ["waarom ziet een medewerker een product niet", "zichtbaarheid per functie", "catalogus beperken"],
  },
  {
    id: "begrip-welkomstpakket",
    term: "Welkomstpakket en starterspakket",
    rollen: BH_SA,
    uitleg:
      "Het welkomstpakket is eenmalig extra budget dat een nieuwe medewerker krijgt zodra zijn account met die functie wordt aangemaakt. Het starterspakket is de lijst producten die bij de functie hoort; een nieuwe medewerker legt die in één keer in zijn winkelwagen.",
    gerelateerd: ["bh-functie-welkomstpakket", "bh-functie-assortiment"],
    bedoelingen: ["welkomstpakket", "starterspakket", "wat krijgt een nieuwe medewerker", "basisset kleding"],
  },
  {
    id: "begrip-uitzondering",
    term: "Uitzondering",
    rollen: BH_SA,
    uitleg:
      "Een eigen budget of een eigen maximum voor één medewerker, anders dan zijn functie. De uitzondering gaat vóór de functie en is overal zichtbaar: als label in de lijst en als herkomst bij \"Wat kan …?\".",
    gerelateerd: ["bh-persoon-uitzondering"],
    bedoelingen: ["wat is een uitzondering", "persoonlijk budget", "afwijkende regel voor één persoon"],
  },
  {
    id: "begrip-pakbon",
    term: "Pakbon",
    rollen: BH_SA,
    uitleg:
      "Een afdruk per bestelling met het logo, de besteller, het leveradres, de artikelen met maat en aantal, en vakjes om af te vinken. Te printen vanuit een bestelling of voor meerdere bestellingen tegelijk.",
    gerelateerd: ["bh-bestelling-openen", "bh-bestellingen-bulk"],
    bedoelingen: ["pakbon", "paklijst printen", "afdruk van de bestelling"],
  },
  {
    id: "begrip-bestellen-namens",
    term: "Bestellen namens",
    rollen: BH_SA,
    uitleg:
      "Een beheerder bestelt voor een medewerker. De maat, het budget en de maxima van de medewerker gelden, hij krijgt een eigen winkelwagen, en de bestelling komt op zijn naam met de beheerder als plaatser. Vereist het recht \"Kan bestellen namens medewerkers\".",
    gerelateerd: ["bh-namens-bestellen"],
    bedoelingen: ["bestellen namens", "voor iemand anders bestellen", "geplaatst door"],
  },
  {
    id: "begrip-kostenplaats",
    term: "Bestelreferentie en kostenplaats",
    rollen: BH_SA,
    uitleg:
      "Extra gegevens bij een bestelling voor jullie administratie. De bestelreferentie is een vrij veld, bijvoorbeeld een PO-nummer. De kostenplaats kies je uit een lijst die het bedrijf zelf vult. Beide staan op de bestelling, de pakbon en in de export.",
    gerelateerd: ["bh-bestelvoorkeuren"],
    bedoelingen: ["kostenplaats", "po-nummer", "bestelreferentie", "inkoopnummer"],
  },
];
