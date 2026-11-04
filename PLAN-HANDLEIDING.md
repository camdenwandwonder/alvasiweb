# Plan: een handleiding in het portaal, per rol, met visuele stappen

Status: **gebouwd** (4-11-2026), volgens de besluiten: opnamemodus, inhoud in de code, zoeken lokaal (betekeniszoeken en Claude-antwoorden later), Toon mij, "?"-paneel en afdrukken wel; geen feedbackmeting, geen ongevraagde meldingen.

Doel: iedereen die het portaal gebruikt, vindt binnen een paar seconden hoe hij iets doet,
en kan dat stap voor stap nadoen. Drie versies: voor **Alvasi** (superadmin), voor de
**bedrijfsbeheerder** (manager) en voor de **medewerker**. Per pagina staat wat het is,
wat je ermee kunt, waarom, en hoe. Elke handeling is een visuele SOP: genummerde stappen
met een uitsnede van het scherm en één gemarkeerde plek per stap. Een zoekvak begrijpt
wat iemand *wil* ("Jan mag maar 2 jassen per jaar") en brengt de juiste SOP naar voren.

---

## 1. Wat er nu is en wat ontbreekt

| Onderdeel | Nu | Gevolg |
|---|---|---|
| Uitleg in het portaal | Alleen korte regels onder paginatitels en een paar hints bij rechten | Niemand weet wat "aanvraag", "maximum" of "credits" precies doen |
| Introductie van een nieuwe medewerker | Beheerder maakt het account en zegt het mondeling | Maten worden niet ingevuld, eerste bestelling wordt onbedoeld een aanvraag |
| Hulp voor beheerders | Geen | Bestelregels, functies en budgetten zijn krachtig maar onuitgelegd |
| Hulp voor Alvasi | Geen | Nieuwe collega's bij Alvasi kunnen het systeem niet overdragen |
| Zoeken | Alleen producten (winkel) en bestellingen; het commandopalet (Ctrl/Cmd+K) kent alleen menu-items | "Hoe annuleer ik mijn bestelling?" levert niets op |

Wat al bruikbaar is als fundament:

- **Het commandopalet** (`src/components/command-palette.tsx`, cmdk) bestaat al; daar kan
  "Hoe doe ik…" bij.
- **Rechten zijn in gewone taal** beschreven (`src/lib/permissions.ts`), met uitleg per
  recht. De handleiding kan daar op aansluiten, zodat de teksten nooit uit elkaar lopen.
- **Alle grote schermen zijn losse onderdelen met gegevens als invoer** (de winkel,
  Personeel, Bestellingen, de afrondpagina, Instellingen). Daardoor kunnen ze ook met
  voorbeeldgegevens worden getoond, zonder database. Dat is de sleutel voor actuele,
  nette afbeeldingen (zie §6).

---

## 2. Onderzoek: wat goede handleidingen en SOP's doen

| Bron | Patroon | Overnemen? |
|---|---|---|
| Nielsen Norman Group (hulp en documentatie) | Hulp moet **doorzoekbaar en taakgericht** zijn; concrete stappen; groeperen per onderwerp; populaire onderwerpen vooraan; hulp die de gebruiker zelf opvraagt werkt beter dan opgedrongen rondleidingen | Ja |
| Diátaxis | Strikt onderscheid tussen **uitleg** (wat en waarom), **naslag** (elk veld), **hoe-doe-ik** (alleen handelingen) en **tutorial** (voor beginners). Uitleg in stappen mengen is de grootste bron van slechte documentatie | Ja: per pagina een korte uitleg, een naslagblok, en losse SOP's |
| Microsoft en Google (schrijfwijzers voor procedures) | **Eén handeling per stap**, eerst de plek dan de handeling ("Ga naar **Personeel**, tab **Functies**"), werkwoord voorop, resultaat erbij, knopnamen vet, maximaal zeven tot negen stappen per SOP; menupaden niet als `A > B > C` (schermlezers slaan dat over) | Ja |
| Help Scout (anatomie van een artikel) | Titel = de taak, korte inleiding, vooraf nodig, genummerde stappen met per stap een afbeelding, verwacht resultaat, gerelateerde artikelen | Ja, zie §4 |
| Tango, Scribe, Guidde (automatische SOP's) | Per stap een **uitsnede** van het scherm met één markering; alleen een afbeelding als die echt helpt; bijschrift van één zin | Ja |
| GitHub Docs, Fern | Eén bron per artikel met **rolvarianten** via een kenmerk op artikel én op stap; de lezer ziet alleen zijn versie, met een rolkiezer bovenaan | Ja |
| Algolia DocSearch | Zoekindex per **kop/stap**, niet per artikel, zodat je direct bij de juiste stap landt | Ja |
| Supabase (hybride zoeken) | Tekstzoeken (Postgres, Nederlands) plus betekeniszoeken (vectoren) samengevoegd; betekeniszoeken vangt omschrijvingen in eigen woorden | Ja, in fasen (§5) |
| Nielsen Norman Group, Baymard (geen resultaten) | Zeg het gewoon, laat de zoekterm staan, geef "bedoelde je…", stel alternatieven voor; nooit grappig of leeg | Ja |
| WalkMe, Userpilot | Een hulpmenu met zowel artikelen als **"toon mij"**: de echte pagina opent met de juiste plek gemarkeerd | Ja, fase 2 |
| Google (afbeeldingen in documentatie) | Uitsnede tot het relevante deel, **genummerde markeringen** in plaats van tekst in de afbeelding, persoonsgegevens afdekken met een dekkend vlak (vervagen is omkeerbaar), alt-tekst van maximaal 155 tekens | Ja |
| Microsoft (onderhoud) | Datum "laatst gecontroleerd" per artikel; markeren wat ouder is dan 90 dagen; checklist bij elke functiewijziging | Ja |
| IPLO en Taalunie (B1-Nederlands) | Zinnen van 15 tot 20 woorden, actieve vorm, werkwoorden in plaats van zelfstandige naamwoorden, kopjes die iets zeggen | Ja |

Valkuilen uit hetzelfde onderzoek:

- schermafbeeldingen met echte klantgegevens, of schermafbeeldingen van tekst;
- afbeeldingen die niet meer kloppen na een wijziging;
- een medewerker een SOP tonen waarvoor hij geen rechten heeft, zonder dat te zeggen;
- zoeken op alleen trefwoorden (Nederlandse samenstellingen en typefouten vallen erbuiten);
- rondleidingen die opgedrongen worden bij het inloggen;
- te veel niveaus: meer dan twee lagen openklappen raakt mensen kwijt.

Bronnen: nngroup.com, diataxis.fr, learn.microsoft.com (style guide), developers.google.com
(style guide), helpscout.com, tango.ai, docs.github.com, buildwithfern.com,
docsearch.algolia.com, supabase.com/docs (hybride zoeken), platform.claude.com (embeddings
via Voyage), baymard.com, support.walkme.com, docs.userpilot.com, iplo.nl, taalunie.org
(onderzoek 4-11-2026). Niet bereikbaar: de hulpcentra van Notion en Linear; die zijn niet
gebruikt.

---

## 3. Het idee in één zin

> Eén bron met zo'n 110 SOP's, elk met rol, pagina, stappen en "dat wil ik"-zinnen.
> Daaruit komen de handleidingspagina per rol, het hulppaneel per pagina, het zoekvak
> dat bedoelingen begrijpt, en een afdrukbare versie.

De inhoud staat **in de code** (versiebeheer, controle bij de build, altijd gelijk aan de
app). Alvasi leest mee en geeft feedback; wijzigen gaat via mij, net als de app zelf.

---

## 4. De anatomie van één SOP

```
┌──────────────────────────────────────────────────────────────────────┐
│ Hoe doe ik…                                       Voor: Beheerder    │
│ Een maximum per product instellen voor een functie                   │
│                                                                      │
│ Wat en waarom                                                        │
│ Met een maximum bepaal je hoeveel stuks een medewerker per periode   │
│ mag bestellen, bijvoorbeeld 2 jassen per jaar. Gaat iemand erover,   │
│ dan wordt zijn bestelling een aanvraag die jij beoordeelt.           │
│                                                                      │
│ Vooraf nodig                                                         │
│ - Het recht "Kan bestelregels, budgetten en huisstijl beheren".      │
│ - Bij Bestelregels staat "Maximum per product" aan.                  │
│                                                                      │
│ Stappen                                                              │
│ 1  Ga naar Personeel en open het tabblad Functies.      [uitsnede]   │
│ 2  Klik op de functie, bijvoorbeeld Monteur.            [uitsnede]   │
│ 3  Scrol naar Bestellen en klik op Product toevoegen    [uitsnede]   │
│    onder Maximum per product.                                        │
│ 4  Kies het product, vul het aantal in en kies de       [uitsnede]   │
│    periode, bijvoorbeeld 2 per jaar.                                 │
│ 5  Klik op Opslaan. Het maximum staat nu bij de         [uitsnede]   │
│    functie en op elke productkaart van deze functie.                 │
│                                                                      │
│ Resultaat                                                            │
│ Medewerkers met deze functie zien bij het product "Nog 2 van 2 dit   │
│ jaar". Bij de derde wordt het een aanvraag.                          │
│                                                                      │
│ Als het misgaat                                                      │
│ - Je ziet geen "Maximum per product": zet het aan bij Bestelregels.  │
│ - Eén medewerker moet meer mogen: geef hem een uitzondering (link).  │
│                                                                      │
│ Gerelateerd: Een uitzondering per medewerker · Bestelregels kiezen   │
│ Laatst gecontroleerd op 4 november 2026 · Was dit nuttig? [Ja] [Nee] │
└──────────────────────────────────────────────────────────────────────┘
```

Regels voor elke SOP:

- **Titel is de taak**, werkwoord achteraan zoals mensen het zeggen ("… instellen").
- **Wat en waarom** in twee tot drie zinnen; nooit in de stappen.
- **Vooraf nodig**: het recht (met de exacte tekst uit het rechtenoverzicht) en de
  voorwaarden ("de functie bestaat al").
- **Stappen**: één handeling per stap, eerst de plek dan de handeling, knopnamen vet,
  het resultaat in dezelfde stap. Maximaal zeven stappen; langer wordt gesplitst.
- **Per stap één afbeelding**: een uitsnede van het echte scherm met één genummerde
  markering, en een bijschrift van één zin. Geen afbeelding als die niets toevoegt.
- **Resultaat** en **Als het misgaat** staan er altijd.
- **Rolvarianten** binnen dezelfde SOP: een stap of zin kan "alleen voor beheerders" of
  "alleen bij bestellen namens iemand" zijn; de lezer ziet alleen zijn versie.
- **Laatst gecontroleerd** met datum; ouder dan 90 dagen wordt intern gemarkeerd.
- **B1-Nederlands**, "je", korte zinnen, geen jargon zonder uitleg.

---

## 5. De handleidingspagina

### 5.1 Indeling

```
Handleiding                                   Je leest als: Beheerder ▾ (alleen Alvasi kan wisselen)

[ Wat wil je doen? bijv. "Jan mag maar 2 jassen per jaar"                        ]

Beginnen                       Per pagina                      Hoe doe ik…
- In 5 minuten op weg           Start · Winkel · Winkelwagen     Bestellen (12)
- Begrippen: budget, credits,   Bestellingen · Goedkeuringen     Personeel (18)
  maximum, aanvraag, functie    Personeel · Instellingen         Bestelregels (9)
- Wat is nieuw                  Mijn profiel                     Instellingen (11)
                                                                 Mijn account (6)

Meest gelezen                                 Problemen oplossen
- Mijn maten invullen                         - Mijn bestelling werd een aanvraag, waarom?
- Een bestelling goedkeuren                   - Ik zie een product niet in de winkel
- Bestellen namens een medewerker             - Ik kan niet inloggen
```

- **Rol automatisch**: de handleiding kijkt naar de rechten van wie is ingelogd. Een
  leidinggevende zonder "bestelregels beheren" ziet die SOP's wel in de lijst, maar
  grijs, met "Vraag dit aan je bedrijfsbeheerder". Alvasi kan van rol wisselen om te
  zien wat een klant ziet.
- **Per pagina** (de uitleg): wat de pagina is, waarom hij er is, wat je er kunt (een
  lijst met links naar de SOP's), en een naslagblok met elk veld, filter en label. Eén
  overzichtsafbeelding van de hele pagina met genummerde markeringen.
- **Hoe doe ik…** (de SOP's) per onderwerp; elke SOP toont ook "Andere taken op deze
  pagina", zodat wie via zoeken binnenkomt niet vastloopt.
- **Beginnen**: een korte tutorial per rol ("In 5 minuten op weg": inloggen, maten,
  eerste bestelling, waar zie ik de status) en een begrippenlijst.
- **Problemen oplossen**: de vragen die in de praktijk komen (zie §8 voor de lijst).
- Hooguit twee niveaus openklappen; alles binnen twee klikken bereikbaar.

### 5.2 Zoeken op bedoeling

Het zoekvak moet "ik wil dat Jan maar 2 jassen per jaar mag" begrijpen en "Een maximum
per product instellen" bovenaan zetten, met de stap erbij. Daarvoor drie lagen, die elk
voor zich al werken:

1. **Rijk verwoorde inhoud** (de basis, zonder techniek). Elke SOP krijgt vijf tot
   vijftien **"dat wil ik"-zinnen** in gewone woorden, zoals mensen het zeggen:
   "iemand mag maar twee jassen per jaar", "beperken hoeveel iemand bestelt",
   "Jan bestelt te veel". Plus een **synoniemenlijst** voor het hele portaal:
   functie = rol, budget = tegoed = saldo, credits = punten = tokens, medewerker =
   gebruiker = collega = personeelslid, maximum = limiet = quotum, aanvraag = verzoek =
   wacht op goedkeuring, leidinggevende = manager = beheerder, kleding = jas/polo/trui.
2. **Slim tekstzoeken in de browser**: MiniSearch (klein, zonder server) over titel,
   bedoelingszinnen, stappen en synoniemen, met tolerantie voor typefouten ("budgeten"),
   woordbegin ("jas" vindt "jassen") en Nederlandse stopwoorden. Elke **stap** is een
   eigen zoekresultaat: "Open bij stap 3". Direct, gratis en altijd beschikbaar; ook in
   het commandopalet (Ctrl/Cmd+K).
3. **Betekeniszoeken** (beslispunt 3): de tekst van elke SOP en elke bedoelingszin wordt
   één keer omgezet naar een vector en opgeslagen in de database (pgvector); een
   zoekopdracht wordt op dezelfde manier omgezet en vergeleken. Dan vindt "mijn collega
   krijgt een nieuwe jas maar ik niet" ook "Ik zie een product niet in de winkel". Dit
   vraagt een sleutel voor een embeddings-dienst (Voyage AI, de door Anthropic
   aanbevolen partij, of OpenAI); kosten: centen per maand bij dit volume. Laag 2 en 3
   worden samengevoegd (hybride), zodat exacte knopnamen én omschrijvingen beide winnen.
   Optioneel daarbovenop: **"Vraag het de handleiding"**, waarbij Claude de vijf beste
   SOP's leest en in twee zinnen antwoordt met een link; vraagt een Anthropic-sleutel.

Gedrag van het zoekvak:

- resultaten gefilterd op jouw rol, met een schakelaar "ook andere rollen";
- de gevonden woorden gemarkeerd, en de stap als fragment;
- bij niets gevonden: de zoekterm blijft staan, "Bedoelde je…", drie suggesties die wel
  resultaten geven, en een knop "Dit mis ik" die de vraag vastlegt voor Alvasi;
- elke zoekopdracht zonder resultaat wordt geteld, zodat de inhoud daarop groeit.

### 5.3 Hulp op de plek zelf

- In de kop van elke pagina een knop **"?"** (en de toets `?`): een zijpaneel met de
  uitleg van díe pagina en haar SOP's, zonder de pagina te verlaten. Onderaan:
  "Volledige handleiding".
- **"Toon mij"** bij een SOP (fase 2): de echte pagina opent en de plek van de huidige
  stap licht op, met het paneel ernaast. Daarvoor krijgen knoppen en velden een vast
  kenmerk (`data-help-id`), zodat de markering meebeweegt als de pagina verandert.
- Lege toestanden verwijzen naar de bijbehorende SOP ("Nog geen functies? Lees: Een
  functie maken").
- Geen rondleidingen bij het inloggen. Wel een rustige melding voor nieuwe medewerkers:
  "Vul je maten in, dan staan ze in de winkel klaar", met een link naar de SOP.

### 5.4 Afdrukken

Per rol een afdrukbare bundel (`/handleiding/afdrukken/medewerker`) met nette paginering,
rol en datum in de voettekst, en per artikel "Opslaan als PDF". Alvasi geeft zo een
handleiding mee bij het inrichten van een nieuw bedrijf.

---

## 6. Afbeeldingen: altijd actueel, nooit klantgegevens

Handmatige schermafbeeldingen verouderen bij elke wijziging en tonen echte namen. Daarom:

**Opnamemodus.** Een verborgen route (alleen in de ontwikkelomgeving) toont de echte
onderdelen van het portaal met **vaste voorbeeldgegevens**: het fictieve bedrijf
"Voorbeeldbedrijf" met medewerkers als Jan de Vries en Fatima El Amrani, functies
Monteur en Receptie, producten als Softshell jas en Polo. Geen database nodig; dezelfde
onderdelen als in het echte portaal, dus altijd gelijk aan wat de gebruiker ziet.

**Automatisch vastleggen.** Een script (Playwright) opent elke opname, markeert per stap
het juiste element (op `data-help-id`), snijdt uit tot het relevante deel en slaat de
afbeelding op onder `public/handleiding/<rol>/<sop>/<stap>.png`, met een manifest
(commit, datum, formaat). De genummerde markeringen worden **niet in de afbeelding
gebakken** maar als laag eroverheen getekend; zo blijven ze scherp en meebewegend.

**Wat echt een hele pagina moet tonen** (de overzichtsafbeelding per pagina) komt uit
dezelfde opnamemodus, zodat ook daar geen klantgegevens in staan.

**Controle.** `npm run handleiding:check` faalt bij de build als:

- een SOP naar een route of `data-help-id` verwijst die niet bestaat;
- een afbeelding ouder is dan de laatste wijziging van het bijbehorende onderdeel;
- een SOP langer dan 90 dagen niet is gecontroleerd.

Bij elke wijziging aan het portaal hoort daardoor automatisch: SOP's nalezen, opnames
opnieuw draaien, datum bijwerken. Dat wordt een vast punt in mijn werkwijze.

Waarom geen lokale Supabase met proefdata: daar is Docker voor nodig en dat staat niet
op deze Mac. De opnamemodus heeft dat niet nodig.

---

## 7. De volledige inventaris: wat elke rol kan

Dit is de lijst waar de handleiding uit bestaat. Elke regel wordt één SOP; de pagina's
krijgen daarnaast elk een uitleg- en naslagblok.

### 7.1 Medewerker (functie Personeel: winkel bekijken, bestellen, eigen bestellingen)

**Beginnen**

1. Inloggen met de gegevens van je beheerder; wat te doen als het niet lukt.
2. Je maten invullen (en waarom dat helpt).
3. Begrijpen wat je rechtsboven ziet: budget, credits of maxima, en de winkelwagen.
4. In 5 minuten op weg: van winkel tot bestelling geplaatst.

**Winkel** (`/products`)

5. Een product zoeken (zoekvak met suggesties).
6. Filteren op categorie en op maat; raster of lijst kiezen; sorteren.
7. Een product bekijken: foto's, maattabel, levertijd, "proef vooraf", "goedkeuring nodig".
8. Een maat kiezen en het product in de winkelwagen leggen; snel toevoegen in jouw maat.
9. Begrijpen wat "Nog 2 van 3 dit jaar" betekent en wat er gebeurt bij "Maximum bereikt".
10. Een product als favoriet bewaren en favorieten terugvinden.
11. Het starterspakket in één keer in de winkelwagen leggen.
12. Iets nogmaals bestellen uit "Eerder besteld".
13. Begrijpen waarom je een product niet ziet (catalogus per functie).

**Winkelwagen en afronden** (`/cart`)

14. De winkelwagen openen vanuit de kop, aantallen wijzigen, verwijderen en ongedaan maken.
15. Een product bewaren voor later en terugzetten.
16. Een bestelling afronden: maat per regel wijzigen, leveradres kiezen, ander adres,
    opmerking, bestelreferentie en kostenplaats.
17. Vooraf zien wat je bestelling met je budget doet en of hij goedkeuring nodig heeft.
18. Een reden opgeven als je boven je budget bestelt; wat een "aanvraag" is.
19. De bevestiging lezen: wat gebeurt er nu, wie beoordeelt mijn aanvraag.

**Mijn bestellingen** (`/orders`)

20. De status van een bestelling volgen (wacht op goedkeuring, in productie, verzonden,
    geleverd, afgewezen).
21. Een bestelling annuleren zolang hij op goedkeuring wacht.
22. Een proef goedkeuren of een wijziging vragen.
23. Een bestelling opnieuw bestellen, ook na afwijzing ("Opnieuw in winkelwagen").
24. Zoeken, filteren op periode en status, exporteren van je eigen bestellingen.

**Mijn profiel** (`/profile`)

25. Maten wijzigen en de maattabel bekijken.
26. Je budget, maxima en rechten bekijken; wie keurt goed.
27. Meer budget aanvragen.
28. Naam en telefoon wijzigen; e-mail wijzigen gaat via de beheerder.
29. Je wachtwoord wijzigen; overal uitloggen.

### 7.2 Bedrijfsbeheerder en leidinggevende (alle rechten uit "Team" en "Instellingen")

Alles van de medewerker, plus:

**Start** (`/dashboard`)

30. Wat de startpagina toont (producten, bestellingen) en waar je heen kunt.

**Goedkeuringen** (`/approvals`)

31. Een bestelling goedkeuren of afwijzen; wat de aanvrager daarna ziet.
32. Een budgetaanvraag beoordelen, met een toelichting.
33. Begrijpen waarom iets een aanvraag werd (budget, maximum, adres, functie, drempel,
    product met "altijd goedkeuring").

**Bestellingen** (`/orders`, hele bedrijf)

34. Zoeken op bestelnummer, naam, product of maat; filteren op periode, status,
    medewerker, functie, product, leveradres; meer filters.
35. De samenvatting lezen (bestellingen, besteed, besteld door, wacht op goedkeuring).
36. Per medewerker: wie wat bestelde, wie niets bestelde, budgetverbruik.
37. Per product: aantallen per maat, wie welke maat kreeg.
38. Een bestelling openen in het zijpaneel; goedkeuren, afwijzen, pakbon.
39. Meerdere bestellingen tegelijk goedkeuren of als pakbon printen.
40. Exporteren naar Excel of CSV (bestellingen, regels, per medewerker, per product).
41. Een weergave bewaren en delen via de link.

**Personeel: Medewerkers** (`/personeel`)

42. Een medewerker toevoegen (account, functie, wachtwoord doorgeven).
43. Een medewerker bewerken, functie wijzigen, wachtwoord instellen, deactiveren,
    verwijderen; wat er met bestellingen gebeurt.
44. Maten van een medewerker invullen.
45. "Wat kan Jan?" lezen: budget, maxima, catalogus, goedkeuring.
46. Een uitzondering op het budget of een eigen maximum voor één medewerker.
47. De winkel bekijken als een medewerker.
48. Meerdere medewerkers tegelijk een functie geven of deactiveren.
49. Filteren: budget bijna op, maat ontbreekt, nooit besteld, uitzondering, geen functie.

**Personeel: Functies**

50. Een functie maken vanuit een sjabloon (Medewerker, Leidinggevende, Beheerder).
51. Rechten aan- en uitzetten; wat elk recht betekent; afhankelijkheden.
52. Altijd goedkeuring voor een functie.
53. Budget per functie (euro of credits) en periode.
54. Maximum per product voor een functie.
55. Welkomstpakket (eenmalig extra budget) bij indiensttreding.
56. Catalogus per functie: welke categorieën zichtbaar zijn.
57. Assortiment per functie: aanbevolen producten en het starterspakket.
58. Functies vergelijken; een functie verwijderen en medewerkers verplaatsen.
59. De geschiedenis van een functie lezen.

**Personeel: Bestelregels en Maandoverzicht**

60. De bestelwijze kiezen: geen budget, euro of credits; wat medewerkers dan zien.
61. Credits: de koers kiezen, het voorstel, en wat er met budgetten gebeurt bij een
    wissel.
62. Creditprijzen per product vastzetten, bijwerken na een prijswijziging, of de koers
    laten volgen.
63. Maximum per product aanzetten; producten zonder maximum vrij of geblokkeerd.
64. Prijzen verbergen voor medewerkers.
65. Een goedkeuringsdrempel instellen.
66. Het maandoverzicht lezen: bestellingen, besteding, per functie, meest besteld,
    "aandacht nodig".

**Bestellen namens een medewerker**

67. "Bestellen voor" kiezen in de winkel; wat er dan geldt (maat, budget, maxima);
    stoppen.
68. Meerdere maten tegelijk bestellen (maatmatrix) en de lijstweergave.

**Instellingen** (`/settings/*`)

69. Bedrijfsgegevens en contactpersonen; je contactpersoon bij Alvasi.
70. Bestelreferentie (PO-nummer) en kostenplaatsen instellen.
71. Logo en icoon uploaden; wat de eisen zijn; waar ze verschijnen.
72. Kleuren kiezen met de contrastcontrole en het voorstel.
73. Welkomsttekst, sfeerbeelden en een mededeling in de winkel.
74. Een leveradres toevoegen met postcode-zoeken; bewerken; standaard maken.
75. Een adres archiveren en terugzetten; wat er met open bestellingen gebeurt.
76. De wijzigingsgeschiedenis lezen.

### 7.3 Alvasi (superadmin)

**Overzicht** (`/admin`)

77. Wat het overzicht toont en hoe je snel bij een bedrijf of bestelling komt.

**Bestellingen** (`/admin/bestellingen`)

78. Alle bestellingen van alle bedrijven doorzoeken; het filter Bedrijf; exporteren.

**Productie** (`/admin/orders`)

79. Het productiebord: de fases, kaarten slepen of de lijst gebruiken.
80. Een bestelling openen: artikelen afvinken, een proef toevoegen, wachten op
    goedkeuring van de proef, markeren als verzonden en geleverd.
81. Een bestelling goedkeuren of afwijzen namens een bedrijf.
82. Een bestelling verwijderen (wanneer wel en niet).
83. Pakbonnen printen.
84. De JamesPRO-koppeling per bestelling (project en taak, opnieuw synchroniseren).

**Bedrijven** (`/admin/companies`)

85. Een nieuw bedrijf aanmaken en inrichten: naam, huisstijl, eerste beheerder.
86. Tab Instellingen en huisstijl: gegevens, contactpersoon bij Alvasi,
    bestelvoorkeuren, huisstijl, gevarenzone.
87. Tab Producten: producten van dit bedrijf, nieuw product.
88. Tab Personeel: dezelfde werkruimte als de beheerder (medewerkers, functies,
    bestelregels), inclusief winkel bekijken als.
89. Tab Bestellingen, Leveradressen, Startpagina.
90. Tab JamesPRO: het bedrijf koppelen aan een relatie.
91. Een bedrijf verwijderen (gevolgen).

**Catalogus** (`/admin/catalog`)

92. Een product aanmaken: bedrijf, categorie, naam, prijs, omschrijving.
93. Levertijd, proef vooraf, altijd goedkeuring, maximaal per bestelling.
94. Foto's toevoegen, volgorde, hoofdfoto; de fotorichtlijn.
95. Opties en varianten (maten, kleuren) kiezen; prijs per variant.
96. Een eigen maattabel voor een product.
97. Status (concept, actief, gearchiveerd), dupliceren, verwijderen.
98. Credits: wat Alvasi instelt (europrijs) en wat het bedrijf zelf regelt.

**Configuratie** (`/admin/config/categories`)

99. Een categorie maken; optie-assen (maatsystemen, kleuren) en hun waarden.
100. Standaard levertijd en standaard maximum per bestelling per categorie.
101. Een maattabel per maatsysteem invullen.

**Rapportages, Integraties, Account**

102. Rapportages lezen en exporteren.
103. JamesPRO koppelen: sleutel, sjablonen voor project en taak, de wachtrij en
     mislukte synchronisaties opnieuw proberen.
104. Je Alvasi-account; wachtwoord.
105. De winkel bekijken als een medewerker van een bedrijf.
106. De handleiding bekijken zoals een beheerder of medewerker die ziet.

### 7.4 Begrippen (voor alle rollen)

Budget, credits en koers, maximum per product, periode en reset, aanvraag, goedkeuring
en drempel, functie en rechten, catalogus per functie, starterspakket en welkomstpakket,
uitzondering, proef, bestelreferentie en kostenplaats, pakbon, bestellen namens.

### 7.5 Problemen oplossen

- Ik kan niet inloggen / mijn wachtwoord is vergeten.
- Mijn bestelling werd een aanvraag, waarom?
- Ik zie een product niet in de winkel.
- Ik kan een product niet bestellen ("er is voor jou geen maximum ingesteld").
- Mijn maat staat niet bij het product.
- Mijn budget klopt niet / is niet vernieuwd.
- Een medewerker ziet geen prijzen.
- Een adres kan niet gearchiveerd worden.
- De bestelling staat op "wacht op goedkeuring" maar niemand ziet hem (geen goedkeurder).
- Alvasi: een bestelling komt niet in JamesPRO.

---

## 8. Techniek

**Inhoud als code.** Map `src/handleiding/content/` met per SOP één TypeScript-module
volgens een vast schema:

```
id: "functie-maximum-per-product"
rollen: ["beheerder", "superadmin"]
recht: "settings.manage"
pagina: "personeel"            route: "/personeel?tab=functies"
titel, watEnWaarom, voorafNodig[]
stappen: [{ tekst, helpId, opname: "...png", alleenVoor?: rol }]
resultaat, alsHetMisgaat[], gerelateerd[]
bedoelingen: ["iemand mag maar twee jassen per jaar", ...]
laatstGecontroleerd: "2026-11-04"
```

De build controleert het schema, de routes, de `helpId`'s en de opnames. Pagina-uitleg
en naslag staan in hetzelfde formaat per pagina.

**Pagina's.**

- `/handleiding` en `/handleiding/[sectie]/[id]` voor beheerders en medewerkers; rol uit
  de rechten.
- `/admin/handleiding` voor Alvasi, met een rolkiezer.
- `/handleiding/afdrukken/[rol]` voor de afdrukbundel.
- Een zijpaneel-onderdeel `HelpPanel` voor de "?" in de kop, dat de SOP's van de huidige
  route toont.

**Zoeken.** Fase 1: een zoekindex (MiniSearch) opgebouwd bij de build uit titels,
bedoelingen, stappen en synoniemen, geladen in de browser (ongeveer 100 tot 200 kB).
Fase 3: tabel `help_chunks` met tekst en vector per stap (pgvector), een serverroute
die de zoekopdracht omzet en hybride zoekt, samengevoegd met de lokale resultaten.

**Markeringen.** Knoppen en velden in de app krijgen `data-help-id`. Dezelfde kenmerken
gebruikt de opnamemodus voor de uitsneden, en "Toon mij" voor de markering op de echte
pagina.

**Feedback en meting.** Tabel `help_feedback` (SOP, nuttig ja/nee, opmerking) en
`help_searches` (zoekterm, aantal resultaten). Alvasi ziet onder Rapportages: meest
gelezen, minst nuttig, zoekopdrachten zonder resultaat.

**Opnames.** Map `scripts/handleiding/` met de opnamelijst en het Playwright-script;
uitvoer in `public/handleiding/`. Playwright komt als ontwikkelafhankelijkheid; het
draait alleen op mijn machine en in de controle bij de build.

---

## 9. Bouwvolgorde

**Fase 1: de handleiding zelf** (het grootste verschil)

1. Schema, opnamemodus met voorbeeldgegevens, opnamescript en controle bij de build.
2. `data-help-id` op de knoppen en velden die in SOP's voorkomen.
3. Inhoud medewerker: alle 29 SOP's, uitleg per pagina, begrippen, problemen oplossen.
4. Inhoud beheerder: 47 SOP's en uitleg per pagina.
5. De handleidingspagina met rol, secties, "meest gelezen" en lokaal zoeken op
   bedoeling (lagen 1 en 2), ook in het commandopalet.
6. Het "?"-paneel per pagina en de verwijzingen vanuit lege toestanden.

**Fase 2: Alvasi, toon mij, afdrukken**

7. Inhoud Alvasi: 30 SOP's en de rolkiezer.
8. "Toon mij" met markering op de echte pagina.
9. Afdrukbundel per rol.
10. Feedback per SOP en meting van zoekopdrachten, zichtbaar voor Alvasi.

**Fase 3: betekeniszoeken**

11. Vectoren per stap, hybride zoeken, "bedoelde je".
12. Optioneel "Vraag het de handleiding" met een antwoord in twee zinnen.

Doorlopend: bij elke wijziging aan het portaal de SOP's nalopen, opnames vernieuwen en
de datum bijwerken; de controle bij de build dwingt dat af.

---

## 10. Beslispunten

1. **Afbeeldingen uit de opnamemodus met voorbeeldgegevens, of handmatige
   schermafbeeldingen van het echte portaal?**
   Advies: **opnamemodus**. Altijd actueel, geen klantgegevens, automatisch te
   vernieuwen. Handmatig veroudert bij elke wijziging.
2. **Inhoud in de code (via mij), of een editor in het portaal voor Alvasi?**
   Advies: **in de code**. Eén bron, gecontroleerd bij de build, altijd gelijk aan de app.
   Alvasi stuurt via de feedbackknop en "Dit mis ik".
3. **Betekeniszoeken (laag 3) bouwen, en met welke dienst?**
   Advies: **fase 1 eerst lokaal** (lagen 1 en 2, geen sleutel nodig), daarna
   betekeniszoeken met **Voyage AI** (door Anthropic aanbevolen) of OpenAI; kosten zijn
   centen per maand. Vraag: mag ik daarvoor te zijner tijd een sleutel in Vercel zetten?
4. **"Vraag het de handleiding" met een kort antwoord van Claude?**
   Advies: **ja, als laatste**, na laag 3; vraagt een Anthropic-sleutel.
5. **"Toon mij" (markering op de echte pagina) bouwen?**
   Advies: **ja, fase 2**.
6. **Het "?"-paneel in de kop van elke pagina?**
   Advies: **ja, fase 1**.
7. **Feedback per SOP en meting van mislukte zoekopdrachten, zichtbaar voor Alvasi?**
   Advies: **ja, fase 2**.
8. **Een afdrukbare versie per rol?**
   Advies: **ja, fase 2**.
9. **Mag de handleiding een rustige melding tonen aan nieuwe medewerkers** ("Vul je maten
   in"), of helemaal niets ongevraagd?
   Advies: **één rustige melding**, weg te klikken, geen rondleiding.

## 11. Bewust niet (nu)

- Video's. Ze verouderen sneller dan afbeeldingen en zijn niet te doorzoeken.
- Een losse website voor de handleiding buiten het portaal; de rol en de rechten
  bepalen wat iemand ziet, en dat weet alleen het portaal.
- Vertalingen; het portaal is Nederlands.
- Een chatbot die vrij antwoordt zonder bron; alleen antwoorden met een link naar een
  SOP (fase 3).
