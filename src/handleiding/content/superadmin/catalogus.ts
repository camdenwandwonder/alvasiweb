import type { Sop } from "@/handleiding/schema";

const D = "2026-11-04";

export const sops: Sop[] = [
  {
    id: "sa-product-aanmaken",
    rollen: ["superadmin"],
    sectie: "catalogus",
    pagina: "admin-catalogus",
    route: "/admin/catalog/new",
    titel: "Een product aanmaken voor een bedrijf",
    watEnWaarom:
      "Elk product hoort bij één bedrijf en één categorie. De categorie bepaalt welke maten en kleuren je kunt kiezen. Je maakt eerst een concept aan en vult daarna de rest in op de productpagina.",
    voorafNodig: ["De categorie bestaat al bij Configuratie, met de juiste maten en kleuren."],
    stappen: [
      {
        tekst: "Ga naar **Catalogus** en klik rechtsboven op **Nieuw product**.",
        opname: { view: "sa-catalogus", helpId: "catalogus-nieuw", alt: "De knop Nieuw product rechtsboven in de catalogus" },
      },
      {
        tekst: "Vul de **Naam** in zoals medewerkers hem in de winkel zien, bijvoorbeeld Softshell jas.",
        opname: { view: "sa-product-nieuw", helpId: "product-nieuw-naam", alt: "Het veld Naam op het formulier Nieuw product" },
      },
      {
        tekst: "Kies het **Bedrijf** en de **Categorie**. Klik op **Aanmaken en bewerken**. Je komt op de productpagina.",
        opname: { view: "sa-product-nieuw", helpId: "product-nieuw-formulier", alt: "Het formulier met de velden Naam, Bedrijf en Categorie" },
      },
      {
        tekst: "Vul bij **Basisgegevens** de prijs, omschrijving, levertijd en het maximum per bestelling in. Alles wordt automatisch opgeslagen.",
        opname: { view: "sa-product-bewerken", helpId: "product-basis", alt: "Het blok Basisgegevens van een product met naam, categorie, status, prijs en levertijd" },
      },
      {
        tekst: "Kies bij **Opties en varianten** de maten en kleuren die dit product heeft. Het portaal maakt daar automatisch de varianten van.",
        opname: { view: "sa-product-bewerken", helpId: "product-opties", alt: "Het blok Opties en varianten met maatknoppen en kleurknoppen" },
      },
      { tekst: "Voeg foto's toe (zie **Foto's toevoegen**) en zet de **Status** op **Actief** zodra alles klopt. Nu staat het product in de winkel." },
    ],
    resultaat: "Het product staat in de winkel van het bedrijf, met prijs, maten en foto's.",
    alsHetMisgaat: [
      { probleem: "Bij Opties en varianten staat: kies eerst een categorie.", oplossing: "Kies een categorie bij Basisgegevens; daarna verschijnen de maten en kleuren." },
      { probleem: "De categorie heeft geen maten.", oplossing: "Voeg bij Configuratie, Categorieën een optie-as Maten toe aan die categorie." },
    ],
    gerelateerd: ["sa-product-fotos", "sa-product-opties", "sa-product-status", "sa-categorie-aanmaken"],
    bedoelingen: [
      "product aanmaken",
      "nieuw product toevoegen",
      "product online zetten",
      "artikel toevoegen aan de catalogus",
      "jas toevoegen voor een klant",
      "product in de winkel zetten",
      "nieuw artikel",
    ],
    laatstGecontroleerd: D,
    populair: true,
  },
  {
    id: "sa-product-regels",
    rollen: ["superadmin"],
    sectie: "catalogus",
    pagina: "admin-product",
    route: "/admin/catalog",
    titel: "Levertijd, proef vooraf, altijd goedkeuring en maximum per bestelling instellen",
    watEnWaarom:
      "Deze vier velden bepalen wat de medewerker ziet en wat er na het bestellen gebeurt. De levertijd staat in de winkel. Proef vooraf stuurt eerst een ontwerp. Altijd goedkeuring maakt elke bestelling met dit product een aanvraag. Het maximum per bestelling begrenst het aantal in één keer.",
    stappen: [
      {
        tekst: "Ga naar **Catalogus**, klik op het product en kijk bij **Basisgegevens**.",
        opname: { view: "sa-product-bewerken", helpId: "product-basis", alt: "Het blok Basisgegevens van een product" },
      },
      {
        tekst: "Vul **Levertijd in werkdagen** in. Medewerkers zien dit in het productpaneel als Levertijd ongeveer 10 werkdagen.",
        opname: { view: "sa-product-bewerken", helpId: "product-levertijd", alt: "Het veld Levertijd in werkdagen" },
      },
      {
        tekst: "Vink **Proef vooraf** aan bij bedrukte artikelen. De besteller krijgt dan eerst een proef ter goedkeuring voordat jullie produceren.",
        opname: { view: "sa-product-bewerken", helpId: "product-proef", alt: "Het vinkje Proef vooraf" },
      },
      {
        tekst: "Vink **Altijd goedkeuring nodig** aan als een leidinggevende elke bestelling met dit product moet beoordelen, ook binnen budget.",
        opname: { view: "sa-product-bewerken", helpId: "product-goedkeuring", alt: "Het vinkje Altijd goedkeuring nodig" },
      },
      {
        tekst: "Vul **Maximaal per bestelling** in om het aantal in één bestelling te begrenzen. Leeg betekent geen grens. Alles wordt automatisch opgeslagen.",
        opname: { view: "sa-product-bewerken", helpId: "product-max-per-bestelling", alt: "Het veld Maximaal per bestelling" },
      },
    ],
    resultaat: "Medewerkers zien de levertijd en de labels Proef vooraf en Goedkeuring nodig op de productkaart, en kunnen niet meer dan het maximum per keer bestellen.",
    alsHetMisgaat: [
      { probleem: "Het maximum per jaar wil je instellen.", oplossing: "Dat is iets anders: dat regelt de beheerder per functie op Personeel (maximum per product per periode)." },
    ],
    gerelateerd: ["sa-proef-toevoegen", "bh-functie-maximum-per-product", "begrip-proef-alvasi"],
    bedoelingen: [
      "levertijd instellen",
      "proef verplicht maken",
      "product altijd laten goedkeuren",
      "maximaal aantal per bestelling",
      "hoeveel mag iemand in een keer bestellen",
      "ontwerp eerst goedkeuren",
      "levertijd in de winkel tonen",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-product-fotos",
    rollen: ["superadmin"],
    sectie: "catalogus",
    pagina: "admin-product",
    route: "/admin/catalog",
    titel: "Foto's toevoegen, de hoofdfoto kiezen en een foto verwijderen",
    watEnWaarom:
      "Goede foto's maken de winkel. De hoofdfoto staat op de productkaart; de andere foto's kun je in het productpaneel doorbladeren. De winkel toont foto's staand (4:5) zonder bij te snijden, dus een lichte egale achtergrond werkt het best.",
    voorafNodig: ["Foto's als PNG of JPG, maximaal 5 MB per stuk, liefst drie of meer per product."],
    stappen: [
      {
        tekst: "Open het product via **Catalogus** en scrol naar **Afbeeldingen**.",
        opname: { view: "sa-product-bewerken", helpId: "product-fotos", alt: "Het blok Afbeeldingen met twee foto's en het uploadvak" },
      },
      {
        tekst: "Sleep de foto's in het vak of klik erop en kies ze. Je kunt meerdere tegelijk kiezen. Ze worden direct geüpload en opgeslagen.",
        opname: { view: "sa-product-bewerken", helpId: "product-foto-upload", alt: "Het uploadvak: sleep afbeeldingen hierheen of klik" },
      },
      {
        tekst: "Beweeg over een foto en klik op het ster-icoon om hem **hoofdfoto** te maken. De hoofdfoto heeft het label Hoofd.",
        opname: { view: "sa-product-bewerken", helpId: "product-foto-hoofd", alt: "Het ster-icoon op een foto om hem hoofdfoto te maken" },
      },
      { tekst: "Klik op het kruisje op een foto om hem te verwijderen." },
    ],
    resultaat: "De productkaart toont de hoofdfoto; in het productpaneel bladert de medewerker door alle foto's.",
    alsHetMisgaat: [
      { probleem: "De foto staat scheef of met veel witruimte.", oplossing: "Snij hem zelf bij tot een staande foto met het product in het midden en upload opnieuw." },
      { probleem: "Uploaden mislukt.", oplossing: "Controleer het bestandstype (PNG of JPG) en de grootte (maximaal 5 MB)." },
    ],
    gerelateerd: ["sa-product-aanmaken"],
    bedoelingen: [
      "foto toevoegen aan product",
      "hoofdfoto kiezen",
      "productfoto verwijderen",
      "meerdere foto's uploaden",
      "welke foto staat op de kaart",
      "foto's in de winkel",
      "afbeelding uploaden",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-product-opties",
    rollen: ["superadmin"],
    sectie: "catalogus",
    pagina: "admin-product",
    route: "/admin/catalog",
    titel: "Maten en kleuren van een product kiezen (varianten)",
    watEnWaarom:
      "Een product met maten en kleuren bestaat uit varianten: Softshell jas in L en Navy is er één. Je kiest per optie-as welke waarden dit product heeft; het portaal maakt de varianten automatisch. Medewerkers kiezen hun maat in de winkel uit precies deze lijst.",
    voorafNodig: ["Het product heeft een categorie met optie-assen (Configuratie, Categorieën)."],
    stappen: [
      {
        tekst: "Open het product en scrol naar **Opties en varianten**. Per optie-as, bijvoorbeeld Kledingmaten en Kleuren, staan knoppen met de mogelijke waarden.",
        opname: { view: "sa-product-bewerken", helpId: "product-opties", alt: "Het blok Opties en varianten met maat- en kleurknoppen" },
      },
      { tekst: "Klik de maten aan die dit product heeft. Een aangevinkte maat heeft een vinkje. Klik nog eens om hem weer weg te halen." },
      {
        tekst: "Kijk onderaan het blok: daar staat hoeveel varianten er worden gemaakt, bijvoorbeeld 5 maten × 1 kleur = 5 varianten.",
        opname: { view: "sa-product-bewerken", helpId: "product-varianten", alt: "De regel die het aantal varianten toont" },
      },
      { tekst: "Klik bovenaan op **Opslaan**. De varianten worden opnieuw gemaakt. Een maat weghalen kan niet als die al in bestellingen zit; dan blijft de variant bestaan." },
    ],
    resultaat: "In de winkel kiest de medewerker uit precies deze maten en kleuren; zijn standaardmaat staat vooraf klaar.",
    alsHetMisgaat: [
      { probleem: "Er staat: deze categorie heeft nog geen optie-assen.", oplossing: "Voeg bij Configuratie, Categorieën een optie-as toe aan de categorie van dit product." },
      { probleem: "Een maat ontbreekt in de lijst.", oplossing: "Voeg de waarde toe aan de optie-as bij Configuratie; daarna kun je hem hier aanvinken." },
    ],
    gerelateerd: ["sa-categorie-optie-assen", "begrip-variant", "begrip-optie-as"],
    bedoelingen: [
      "maten toevoegen aan een product",
      "kleuren kiezen voor een product",
      "varianten aanmaken",
      "welke maten heeft dit product",
      "maat ontbreekt in de winkel",
      "product in meerdere kleuren",
      "maat weghalen bij een product",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-product-maattabel",
    rollen: ["superadmin"],
    sectie: "catalogus",
    pagina: "admin-product",
    route: "/admin/catalog",
    titel: "Een eigen maattabel voor één product invullen",
    watEnWaarom:
      "Normaal gebruikt een product de maattabel van zijn maatsysteem (bijvoorbeeld Kledingmaten). Valt een model anders, dan geef je het een eigen tabel. Medewerkers zien de tabel in het productpaneel bij de maatkeuze.",
    stappen: [
      {
        tekst: "Open het product en scrol naar **Eigen maattabel**. Klik op **Maattabel maken**.",
        opname: { view: "sa-product-bewerken", helpId: "product-maattabel", alt: "Het blok Eigen maattabel met de knop Maattabel maken" },
      },
      {
        tekst: "Vul per maat de kolommen in, bijvoorbeeld borstomvang en lengte in centimeters. Voeg met het plusje een kolom toe, of haal er een weg met het kruisje.",
        opname: { view: "sa-product-maattabel", helpId: "product-maattabel", alt: "Een ingevulde maattabel met borstomvang en lengte per maat" },
      },
      { tekst: "Zet in het veld onderaan een korte toelichting, bijvoorbeeld: valt klein, kies bij twijfel een maat groter." },
      {
        tekst: "Klik op **Opslaan**. Wil je terug naar de tabel van het maatsysteem, klik dan op **Verwijderen**.",
        opname: { view: "sa-product-maattabel", helpId: "maattabel-opslaan", alt: "De knop Opslaan onder de maattabel" },
      },
    ],
    resultaat: "Medewerkers zien bij dit product de eigen maattabel in plaats van de algemene.",
    alsHetMisgaat: [
      { probleem: "Het blok Eigen maattabel ontbreekt.", oplossing: "Het product heeft geen maten. Kies een categorie met een optie-as Maten en vink de maten aan." },
    ],
    gerelateerd: ["sa-categorie-maattabel", "sa-product-opties", "begrip-maatsysteem"],
    bedoelingen: [
      "maattabel bij een product",
      "product valt klein",
      "maten in centimeters tonen",
      "eigen maattabel",
      "afwijkende maatvoering",
      "maatadvies bij een jas",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-product-status",
    rollen: ["superadmin"],
    sectie: "catalogus",
    pagina: "admin-product",
    route: "/admin/catalog",
    titel: "Een product activeren, archiveren, dupliceren of verwijderen",
    watEnWaarom:
      "De status bepaalt of een product in de winkel staat: Concept en Gearchiveerd zijn onzichtbaar, Actief is te bestellen. Dupliceren kopieert een product met al zijn instellingen, handig voor een variant of voor een ander bedrijf. Verwijderen is definitief.",
    stappen: [
      {
        tekst: "Open het product via **Catalogus**. Kies bij **Basisgegevens** de **Status**: Concept, Actief of Gearchiveerd. Dit wordt automatisch opgeslagen.",
        opname: { view: "sa-product-bewerken", helpId: "product-status", alt: "De keuzelijst Status met Concept, Actief en Gearchiveerd" },
      },
      {
        tekst: "Klik rechtsboven op **Dupliceren** om een kopie te maken. De kopie heeft de status Concept, zodat hij nog niet in de winkel staat.",
        opname: { view: "sa-product-bewerken", helpId: "product-dupliceren", alt: "De knop Dupliceren rechtsboven op de productpagina" },
      },
      {
        tekst: "Klik op **Archiveren** om een product uit de winkel te halen maar te bewaren. Oude bestellingen blijven kloppen.",
        opname: { view: "sa-product-bewerken", helpId: "product-archiveren", alt: "De knop Archiveren naast Dupliceren" },
      },
      {
        tekst: "Klik op **Verwijderen** en bevestig alleen als het product nooit is besteld. Verwijderen haalt ook de varianten en foto's weg.",
        opname: { view: "sa-product-bewerken", helpId: "product-verwijderen", alt: "De rode knop Verwijderen rechtsboven" },
      },
    ],
    resultaat: "Het product staat wel of niet in de winkel, precies zoals bedoeld, en oude bestellingen blijven leesbaar.",
    alsHetMisgaat: [
      { probleem: "Verwijderen mislukt.", oplossing: "Het product zit in bestellingen. Archiveer het in plaats van verwijderen." },
      { probleem: "Een product staat op Actief maar een medewerker ziet het niet.", oplossing: "Kijk naar de catalogus per functie bij het bedrijf (Personeel, functie, Catalogus)." },
    ],
    gerelateerd: ["sa-product-aanmaken", "probleem-bedrijf-ziet-product-niet"],
    bedoelingen: [
      "product uit de winkel halen",
      "product archiveren",
      "product kopiëren",
      "product dupliceren naar ander bedrijf",
      "product verwijderen",
      "product tijdelijk verbergen",
      "concept product activeren",
    ],
    laatstGecontroleerd: D,
  },
  {
    id: "sa-credits-uitleg",
    rollen: ["superadmin"],
    sectie: "catalogus",
    pagina: "admin-product",
    route: "/admin/catalog",
    titel: "Begrijpen wat jij instelt (europrijs) en wat het bedrijf regelt (credits)",
    watEnWaarom:
      "Jij vult per product alleen de europrijs in. Werkt een bedrijf met credits, dan rekent het portaal die om met de koers die de beheerder van dat bedrijf kiest, bijvoorbeeld 1 credit = € 3. De beheerder kan per product een vaste creditprijs instellen. Zo blijft jouw prijs de bron en bepaalt de klant zelf hoe hij het aan medewerkers toont.",
    stappen: [
      {
        tekst: "Vul bij het product alleen **Prijs (€)** in. Dat is de prijs die jullie met de klant hebben afgesproken.",
        opname: { view: "sa-product-bewerken", helpId: "product-prijs", alt: "Het veld Prijs in euro bij Basisgegevens" },
      },
      { tekst: "Wil een klant credits? Dan zet de beheerder bij **Personeel**, in de balk **Bestelregels**, de bestelwijze op **Budget in credits** en kiest de koers. Jij kunt dat ook voor hem doen in het tabblad Personeel van het bedrijf." },
      { tekst: "Wijzig je later de europrijs, dan ziet de beheerder bij **Creditprijzen** een voorstel om de creditprijs bij te werken. Creditprijzen veranderen nooit vanzelf." },
    ],
    resultaat: "Jij beheert prijzen in euro; het bedrijf beslist of medewerkers euro of credits zien, en de rekenregel is voor iedereen hetzelfde.",
    alsHetMisgaat: [
      { probleem: "Een klant ziet een andere creditprijs dan jij verwacht.", oplossing: "De beheerder heeft een vaste creditprijs ingesteld voor dat product. Dat zie je bij Personeel, Bestelregels, Creditprijzen." },
    ],
    gerelateerd: ["begrip-credits", "sa-bedrijf-personeel"],
    bedoelingen: [
      "hoe werken credits",
      "credits versus euro",
      "wie bepaalt de creditprijs",
      "koers van credits",
      "prijs in euro invullen",
      "klant wil punten in plaats van prijzen",
    ],
    laatstGecontroleerd: D,
  },
];
