import type { Sop } from "@/handleiding/schema";
import { BH, DATUM } from "./basis";

export const sops: Sop[] = [
  {
    id: "bh-namens-bestellen",
    rollen: BH,
    recht: "orders.order_for_others",
    sectie: "namens",
    pagina: "pagina-personeel",
    route: "/products",
    titel: "Bestellen namens een medewerker",
    watEnWaarom:
      "Soms bestel jij voor een medewerker: hij is nieuw, of hij heeft geen tijd. Kies dan in de winkel voor wie je bestelt. Dan gelden zijn maat, budget en maxima, krijgt hij een eigen winkelwagen, en komt de bestelling op zijn naam met jou als plaatser.",
    voorafNodig: ["Het recht \"Kan bestellen namens medewerkers\". Standaard hebben alleen beheerders dat."],
    stappen: [
      {
        tekst: "Ga naar **Winkel** en klik rechtsboven op **Bestellen voor: mezelf**.",
        opname: { view: "bh-namens", helpId: "namens-kiezen", alt: "De knop Bestellen voor rechtsboven in de winkel" },
        toonMij: { route: "/products", helpId: "namens-kiezen" },
      },
      {
        tekst: "Zoek de medewerker en klik op zijn naam. Bovenaan elke pagina staat nu een balk: \"Je bestelt nu namens …\".",
      },
      {
        tekst: "Bestel zoals gewoonlijk. De winkelwagen en de afrondpagina tonen zijn budget en maxima.",
      },
      {
        tekst: "Klaar? Klik in de balk op **Stoppen**, of kies bij Bestellen voor weer **Mezelf**.",
      },
    ],
    resultaat:
      "De bestelling staat op naam van de medewerker, met \"geplaatst door\" jou erbij. Hij ziet hem bij zijn eigen bestellingen; jullie beiden zien hem in het overzicht.",
    alsHetMisgaat: [
      { probleem: "Je ziet de knop Bestellen voor niet.", oplossing: "Je functie mist het recht \"Kan bestellen namens medewerkers\". Een beheerder zet het aan bij de functie." },
      { probleem: "Een product is niet beschikbaar voor de medewerker.", oplossing: "Zijn functie ziet die categorie niet, of hij heeft geen maximum voor dat product terwijl dat verplicht is." },
    ],
    gerelateerd: ["bh-namens-maatmatrix", "begrip-bestellen-namens", "bh-persoon-maten"],
    bedoelingen: [
      "bestellen voor een medewerker",
      "namens iemand anders bestellen",
      "bestelling plaatsen voor een collega",
      "ik wil voor Jan bestellen",
      "nieuwe medewerker kleding bestellen voor hem",
      "uit naam van een medewerker",
      "bestellen voor een ander",
    ],
    laatstGecontroleerd: DATUM,
    populair: true,
  },
  {
    id: "bh-namens-maatmatrix",
    rollen: BH,
    recht: "orders.create",
    sectie: "namens",
    pagina: "pagina-personeel",
    route: "/products",
    titel: "Meerdere maten tegelijk bestellen en de lijstweergave",
    watEnWaarom:
      "Bestel je voor de hele werkplaats, dan wil je in één keer 3× M en 5× L. Beheerders en leidinggevenden hebben daarvoor de maatmatrix in het productpaneel, en een lijstweergave voor snel bestellen van bijvoorbeeld reclamemateriaal.",
    stappen: [
      {
        tekst: "Ga naar **Winkel** en klik op een product met maten.",
      },
      {
        tekst: "Klik onderaan het paneel op **Meerdere maten tegelijk**. Vul per maat het aantal in. Onderaan staan het totaal en de prijs.",
      },
      {
        tekst: "Klik op **N in winkelwagen**. Elke maat wordt een eigen regel in de winkelwagen.",
      },
      {
        tekst: "Voor een lijst: klik rechts in de filterbalk op het **lijst-icoon**. Per rij kies je maat en aantal en klik je op **Toevoegen**.",
      },
    ],
    resultaat: "Alle maten staan in de winkelwagen; je rondt af zoals gewoonlijk.",
    gerelateerd: ["bh-namens-bestellen"],
    bedoelingen: [
      "meerdere maten tegelijk bestellen",
      "3 keer M en 5 keer L",
      "voor de hele afdeling bestellen",
      "maatmatrix",
      "lijstweergave in de winkel",
      "snel veel bestellen",
      "bulk bestelling kleding",
    ],
    laatstGecontroleerd: DATUM,
  },
];
