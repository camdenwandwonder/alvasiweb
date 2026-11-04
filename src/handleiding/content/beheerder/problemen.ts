import type { Probleem } from "@/handleiding/schema";
import { BH_SA, DATUM } from "./basis";

export const problemen: Probleem[] = [
  {
    id: "probleem-geen-prijzen",
    rollen: BH_SA,
    vraag: "Een medewerker ziet geen prijzen in de winkel",
    oorzaak:
      "De Bestelregels staan op Geen budget met \"Prijs tonen\" uit, of het bedrijf werkt met credits: dan zien medewerkers alleen credits. Beheerders zien altijd de europrijs.",
    oplossing: [
      "Ga naar **Personeel** en lees de balk **Bestelregels**.",
      "Wil je wel prijzen tonen? Klik op **Wijzigen** en zet bij Geen budget het vinkje **Prijs tonen** aan, of kies Budget in euro.",
      "Controleer met **Bekijk de winkel als** op de kaart van de medewerker.",
    ],
    gerelateerd: ["bh-bestelregels-prijzen-verbergen", "bh-persoon-winkel-bekijken"],
    bedoelingen: ["medewerker ziet geen prijzen", "geen bedragen in de winkel", "prijzen ontbreken", "waarom ziet Jan geen prijs"],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "probleem-adres-archiveren",
    rollen: BH_SA,
    vraag: "Een leveradres kan niet gearchiveerd worden",
    oorzaak: "Het is het standaardadres. Er moet altijd één standaardadres zijn.",
    oplossing: [
      "Ga naar **Instellingen**, onderdeel **Leveradressen**.",
      "Klik bij een ander adres op **Maak standaard**.",
      "Klik daarna bij het oude adres op **Archiveren**. Open bestellingen naar dat adres lopen gewoon door.",
    ],
    gerelateerd: ["bh-adres-archiveren"],
    bedoelingen: ["adres kan niet weg", "archiveren lukt niet", "standaardadres verwijderen"],
    laatstGecontroleerd: DATUM,
  },
  {
    id: "probleem-geen-goedkeurder",
    rollen: BH_SA,
    vraag: "Een bestelling wacht op goedkeuring, maar niemand ziet hem",
    oorzaak:
      "Geen enkele actieve medewerker heeft het recht \"Kan bestellingen en budgetaanvragen goedkeuren\", of de goedkeurder is gedeactiveerd of zelf de besteller. Goedkeuringen staan alleen in het menu van wie dat recht heeft.",
    oplossing: [
      "Ga naar **Personeel**, tabblad **Functies**, en klik op **Functies vergelijken**. Kijk welke functie \"Kan bestellingen en budgetaanvragen goedkeuren\" heeft.",
      "Is dat geen enkele functie, of heeft niemand die functie? Zet het recht aan bij de juiste functie en klik op **Opslaan**.",
      "Ga naar **Goedkeuringen**; de bestelling staat er. Of handel hem af via **Bestellingen**, tabblad Wacht op goedkeuring.",
    ],
    gerelateerd: ["bh-functie-rechten", "bh-bestelling-goedkeuren"],
    bedoelingen: ["niemand kan goedkeuren", "bestelling blijft wachten", "geen goedkeurder", "wie krijgt de aanvraag"],
    laatstGecontroleerd: DATUM,
  },
];
