import type { Sop } from "@/handleiding/schema";

const D = "2026-11-04";

export const sops: Sop[] = [
  {
    id: "sa-categorie-aanmaken",
    rollen: ["superadmin"],
    sectie: "configuratie",
    pagina: "admin-categorieen",
    route: "/admin/config/categories",
    titel: "Een categorie aanmaken",
    watEnWaarom:
      "Categorieën zoals Kleding, Veiligheid en Reclame ordenen de winkel en bepalen welke maten en kleuren producten kunnen hebben. Ook kan een bedrijf per functie instellen welke categorieën medewerkers zien. Categorieën gelden voor alle bedrijven.",
    stappen: [
      {
        tekst: "Ga naar **Configuratie** (dat opent Categorieën) en klik rechtsboven op **Nieuwe categorie**.",
        opname: { view: "sa-categorieen", helpId: "categorie-nieuw", alt: "De knop Nieuwe categorie rechtsboven op de pagina Categorieën" },
      },
      { tekst: "Vul de **Naam** en een korte **Omschrijving** in en klik op **Categorie aanmaken**. Je komt op de pagina van de categorie." },
      {
        tekst: "Voeg onder **Opties en maten** de optie-assen toe die producten in deze categorie nodig hebben, bijvoorbeeld Kledingmaten en Kleuren.",
        opname: { view: "sa-categorie-bewerken", helpId: "categorie-optie-as", alt: "Het formulier Nieuwe optie-as met naam, soort en de knop Optie-as toevoegen" },
      },
      { tekst: "Vink **Actief** aan bij Gegevens zodat je de categorie kunt kiezen bij een nieuw product, en klik op **Wijzigingen opslaan**." },
    ],
    resultaat: "De categorie staat in de lijst en is te kiezen bij nieuwe producten; haar maten en kleuren verschijnen bij Opties en varianten.",
    alsHetMisgaat: [
      { probleem: "De categorie staat niet in de keuzelijst bij een nieuw product.", oplossing: "Vink Actief aan bij de categorie." },
    ],
    gerelateerd: ["sa-categorie-optie-assen", "sa-categorie-standaarden", "sa-product-aanmaken"],
    bedoelingen: [
      "categorie aanmaken",
      "nieuwe productgroep",
      "winkel indelen in categorieën",
      "kleding als categorie",
      "waar maak ik categorieën",
      "categorie inactief",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-categorie-optie-assen",
    rollen: ["superadmin"],
    sectie: "configuratie",
    pagina: "admin-categorieen",
    route: "/admin/config/categories",
    titel: "Maten en kleuren (optie-assen) van een categorie beheren",
    watEnWaarom:
      "Een optie-as is een lijst keuzes: Kledingmaten (S tot XXL), Schoenmaten (40 tot 46) of Kleuren. Producten in de categorie bieden die keuzes als varianten aan, en medewerkers slaan hun standaardmaat per maatsysteem op. Houd de lijsten compleet en in de juiste volgorde.",
    stappen: [
      {
        tekst: "Ga naar **Configuratie**, klik op de categorie en scrol naar **Opties en maten**.",
        opname: { view: "sa-categorie-bewerken", helpId: "categorie-opties", alt: "Het blok Opties en maten met de optie-assen Kledingmaten, Broekmaten en Kleuren" },
      },
      {
        tekst: "Typ bij **Nieuwe optie-as** de naam, kies **Maten**, **Kleuren** of **Ander kenmerk** en klik op **Optie-as toevoegen**.",
        opname: { view: "sa-categorie-bewerken", helpId: "categorie-optie-as", alt: "Het formulier Nieuwe optie-as onderaan het blok" },
      },
      {
        tekst: "Voeg per optie-as de waarden toe: typ de waarde (bijvoorbeeld M), eventueel een label, bij kleuren ook de kleur, en klik op **Toevoegen**. Voeg ze toe in de volgorde waarin ze moeten staan.",
        opname: { view: "sa-categorie-bewerken", helpId: "categorie-waarde-toevoegen", alt: "De invoervelden en de knop Toevoegen om een waarde aan een optie-as toe te voegen" },
      },
      {
        tekst: "Haal een waarde weg met het kruisje op het label. Haal een hele optie-as weg met het prullenbak-icoon rechts van de naam.",
        opname: { view: "sa-categorie-bewerken", helpId: "categorie-waarden", alt: "De waarden S tot XXL als labels met een kruisje" },
      },
    ],
    resultaat: "Producten in de categorie kunnen deze maten en kleuren aanbieden; medewerkers kiezen hun standaardmaat uit dezelfde lijst.",
    alsHetMisgaat: [
      { probleem: "Een waarde staat op de verkeerde plek.", oplossing: "Verwijder hem en voeg hem opnieuw toe; nieuwe waarden komen achteraan." },
      { probleem: "Je haalde een maat weg die al besteld is.", oplossing: "Bestaande bestellingen blijven kloppen; alleen nieuwe producten missen de maat. Voeg hem opnieuw toe." },
    ],
    gerelateerd: ["sa-product-opties", "sa-categorie-maattabel", "begrip-optie-as", "begrip-maatsysteem"],
    bedoelingen: [
      "maten toevoegen aan een categorie",
      "nieuwe maat toevoegen",
      "kleur toevoegen",
      "optie-as aanmaken",
      "maatsysteem instellen",
      "schoenmaten toevoegen",
      "maat 3xl toevoegen",
      "volgorde van maten",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-categorie-standaarden",
    rollen: ["superadmin"],
    sectie: "configuratie",
    pagina: "admin-categorieen",
    route: "/admin/config/categories",
    titel: "Standaard levertijd, proef, goedkeuring en maximum per categorie instellen",
    watEnWaarom:
      "Standaardregels gelden voor elk product in de categorie, zodat je ze niet per product hoeft in te vullen. Een product kan ze nog overschrijven. Zo krijgt alles in Reclame automatisch een proef vooraf en een levertijd van 15 dagen.",
    stappen: [
      {
        tekst: "Ga naar **Configuratie**, klik op de categorie en kijk bij **Standaardregels**.",
        opname: { view: "sa-categorie-bewerken", helpId: "categorie-standaarden", alt: "Het blok Standaardregels met vinkjes voor goedkeuring en proef, en velden voor maximum en levertijd" },
      },
      { tekst: "Vink **Bestellingen vereisen standaard goedkeuring** aan als elke bestelling in deze categorie langs een goedkeurder moet." },
      { tekst: "Vink **Ontwerp-proef goedkeuren vóór productie vereist** aan bij bedrukte artikelen." },
      { tekst: "Vul **Standaard max. aantal per bestelling** en **Standaard levertijd** in en klik op **Wijzigingen opslaan**." },
    ],
    resultaat: "Nieuwe producten in deze categorie starten met deze instellingen; per product kun je ze nog aanpassen.",
    alsHetMisgaat: [
      { probleem: "Een bestaand product volgt de nieuwe standaard niet.", oplossing: "Standaarden gelden bij het aanmaken. Pas het product zelf aan bij Basisgegevens." },
    ],
    gerelateerd: ["sa-product-regels", "sa-categorie-aanmaken"],
    bedoelingen: [
      "standaard levertijd per categorie",
      "proef verplicht voor alle reclame",
      "standaardregels categorie",
      "goedkeuring voor een hele categorie",
      "maximum per bestelling standaard",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-categorie-maattabel",
    rollen: ["superadmin"],
    sectie: "configuratie",
    pagina: "admin-categorieen",
    route: "/admin/config/categories",
    titel: "Een maattabel per maatsysteem invullen",
    watEnWaarom:
      "Een maattabel helpt medewerkers de juiste maat te kiezen: per maat de borstomvang, lengte of voetlengte. Je vult hem één keer per maatsysteem in; alle producten met die maten tonen hem in de winkel. Een product kan een eigen tabel krijgen als het anders valt.",
    stappen: [
      {
        tekst: "Ga naar **Configuratie**, klik op de categorie en scrol naar de optie-as met maten. Onder de waarden staat **Maattabel**.",
        opname: { view: "sa-categorie-bewerken", helpId: "categorie-maattabel", alt: "Het blok Maattabel onder de optie-as Kledingmaten, met de ingevulde tabel" },
      },
      { tekst: "Klik op **Maattabel maken**. De rijen zijn alvast gevuld met de maten; de kolommen zijn Borstomvang en Lengte. Pas de kolomnamen aan of voeg er een toe met het plusje." },
      { tekst: "Vul per maat de waarden in, bijvoorbeeld 96–100. Zet onderaan een korte toelichting." },
      {
        tekst: "Klik op **Opslaan**. De tabel staat nu bij elk product met deze maten, via de link **Maattabel bekijken** in de winkel.",
        opname: { view: "sa-categorie-bewerken", helpId: "maattabel-opslaan", alt: "De knop Opslaan onder de maattabel" },
      },
    ],
    resultaat: "Medewerkers zien de maattabel bij de maatkeuze, en de rij van hun eigen maat is gemarkeerd.",
    alsHetMisgaat: [
      { probleem: "Een nieuwe maat staat niet in de tabel.", oplossing: "Voeg de rij toe met Maat toevoegen en sla opnieuw op." },
      { probleem: "Eén product valt anders.", oplossing: "Geef dat product een eigen maattabel op de productpagina." },
    ],
    gerelateerd: ["sa-product-maattabel", "sa-categorie-optie-assen", "begrip-maatsysteem"],
    bedoelingen: [
      "maattabel invullen",
      "maattabel per maatsysteem",
      "maten in centimeters",
      "welke borstomvang hoort bij maat l",
      "maatadvies voor medewerkers",
      "maattabel aanpassen",
    ],
    laatstGecontroleerd: D,
  },
];
