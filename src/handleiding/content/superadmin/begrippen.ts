import type { Begrip, Probleem } from "@/handleiding/schema";

const D = "2026-11-04";

export const begrippen: Begrip[] = [
  {
    id: "begrip-optie-as",
    term: "Optie-as",
    rollen: ["superadmin"],
    uitleg:
      "Een lijst keuzes die bij een categorie hoort, zoals Kledingmaten (S tot XXL), Schoenmaten of Kleuren. Een product kiest uit die lijst welke waarden het heeft. Je beheert optie-assen bij Configuratie, Categorieën.",
    gerelateerd: ["sa-categorie-optie-assen", "begrip-variant"],
    bedoelingen: ["wat is een optie-as", "optie-as", "maatlijst", "keuzes bij een categorie"],
  },
  {
    id: "begrip-variant",
    term: "Variant",
    rollen: ["superadmin"],
    uitleg:
      "Eén combinatie van keuzes bij een product, bijvoorbeeld Softshell jas in maat L en kleur Navy. Het portaal maakt varianten automatisch uit de aangevinkte maten en kleuren. Een bestelling bevat altijd een variant, zodat jullie precies weten wat te maken.",
    gerelateerd: ["sa-product-opties", "begrip-optie-as"],
    bedoelingen: ["wat is een variant", "variant", "maat en kleur combinatie"],
  },
  {
    id: "begrip-maatsysteem",
    term: "Maatsysteem",
    rollen: ["superadmin"],
    uitleg:
      "Een optie-as van het soort Maten, zoals Kledingmaten of Schoenmaten. Medewerkers slaan per maatsysteem hun standaardmaat op in hun profiel; die staat dan in de winkel vooraf klaar. Per maatsysteem kun je een maattabel in centimeters invullen.",
    gerelateerd: ["sa-categorie-maattabel", "begrip-optie-as"],
    bedoelingen: ["wat is een maatsysteem", "maatsysteem", "standaardmaat", "kledingmaten"],
  },
  {
    id: "begrip-proef-alvasi",
    term: "Proef (vanuit Alvasi)",
    rollen: ["superadmin"],
    uitleg:
      "Een afbeelding van het ontwerp die je bij een bestelling uploadt voordat jullie produceren. De besteller keurt de proef goed of vraagt een wijziging; elke versie blijft bewaard. Zolang de laatste proef niet is goedgekeurd, kan de bestelling niet naar Verzonden. Of een product een proef vraagt, stel je in bij het product (Proef vooraf) of als standaard bij de categorie.",
    gerelateerd: ["sa-proef-toevoegen", "sa-product-regels"],
    bedoelingen: ["wat is een proef", "drukproef", "proefdruk", "ontwerp goedkeuren"],
  },
  {
    id: "begrip-jamespro",
    term: "JamesPRO-koppeling",
    rollen: ["superadmin"],
    uitleg:
      "JamesPRO is jullie eigen werkomgeving. Met de koppeling maakt het portaal bij elke goedgekeurde bestelling automatisch een project en een taak aan bij de relatie van het bedrijf, met de tekst uit jouw sjablonen. Je verbindt één keer bij Integraties en koppelt daarna elk bedrijf aan zijn relatie. Mislukt een synchronisatie, dan zie je dat op de bestelling en kun je het opnieuw proberen.",
    gerelateerd: ["sa-jamespro-koppelen", "sa-bedrijf-jamespro-koppelen", "sa-jamespro-per-bestelling"],
    bedoelingen: ["wat is jamespro", "jamespro", "koppeling", "project en taak"],
  },
];

export const problemen: Probleem[] = [
  {
    id: "probleem-jamespro-sync",
    rollen: ["superadmin"],
    vraag: "Een bestelling komt niet in JamesPRO. Hoe los ik dat op?",
    oorzaak:
      "Meestal is het bedrijf nog niet gekoppeld aan een relatie, staat de koppeling uit, of is de verbinding met JamesPRO verlopen. De reden staat op de bestelling in het blok JamesPRO.",
    oplossing: [
      "Open de bestelling via Productie en lees de melding in het blok **JamesPRO**.",
      "Staat er dat het bedrijf niet gekoppeld is: open het bedrijf, tabblad **JamesPRO**, en koppel de relatie.",
      "Ontbreekt het blok helemaal: ga naar **Integraties** en vink **Koppeling actief** aan.",
      "Werkt de verbinding niet: klik bij Integraties op **Test verbinding** en verbind zo nodig opnieuw.",
      "Klik daarna op de bestelling op **Opnieuw proberen**.",
    ],
    gerelateerd: ["sa-jamespro-per-bestelling", "sa-bedrijf-jamespro-koppelen", "sa-jamespro-koppelen"],
    bedoelingen: ["bestelling niet in jamespro", "synchronisatie mislukt", "koppeling werkt niet", "jamespro fout"],
    laatstGecontroleerd: D,
  },
  {
    id: "probleem-bedrijf-ziet-product-niet",
    rollen: ["superadmin"],
    vraag: "Een klant ziet een product niet in de winkel. Waar ligt dat aan?",
    oorzaak:
      "Drie oorzaken komen voor: de status van het product is Concept of Gearchiveerd, de categorie is bij de functie van de medewerker niet zichtbaar, of het bedrijf werkt met maxima en heeft ingesteld dat producten zonder maximum niet bestelbaar zijn.",
    oplossing: [
      "Open het product via **Catalogus** en zet de **Status** op **Actief**.",
      "Open het bedrijf, tabblad **Personeel**, klik op de functie van de medewerker en kijk bij **Catalogus** of de categorie is aangevinkt.",
      "Kijk in de balk **Bestelregels** of maxima aan staan en of producten zonder maximum geblokkeerd zijn; geef het product dan een maximum bij de functie.",
      "Controleer het resultaat met **Bekijk de winkel als** bij de medewerker.",
    ],
    gerelateerd: ["sa-product-status", "sa-winkel-bekijken-als", "sa-bedrijf-personeel"],
    bedoelingen: ["product niet zichtbaar", "klant ziet product niet", "product ontbreekt in de winkel", "medewerker ziet jas niet"],
    laatstGecontroleerd: D,
  },
  {
    id: "probleem-bestelling-blijft-wachten",
    rollen: ["superadmin"],
    vraag: "Een bestelling kan niet naar Verzonden. Waarom?",
    oorzaak:
      "Bij producten met Proef vooraf moet de besteller de laatste proef goedkeuren voordat de bestelling verder mag. Een proef met Wijziging gevraagd of In afwachting houdt de bestelling tegen.",
    oplossing: [
      "Open de bestelling en kijk in het blok **Proeven** naar de status van de laatste versie.",
      "Bij **Wijziging gevraagd**: pas het ontwerp aan en voeg een nieuwe versie toe.",
      "Bij **In afwachting**: vraag de klant de proef te beoordelen bij zijn bestelling.",
      "Na **Goedgekeurd** kun je de bestelling naar Verzonden zetten.",
    ],
    gerelateerd: ["sa-proef-toevoegen", "begrip-proef-alvasi"],
    bedoelingen: ["bestelling blijft hangen", "kan niet op verzonden", "proef niet goedgekeurd", "bestelling vast"],
    laatstGecontroleerd: D,
  },
];
