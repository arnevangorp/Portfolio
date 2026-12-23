## Verwante documentatie

- AGENTS.md: regels voor de ontwikkeling en instructies voor AI.
- CONTENT.md: sitemap, opbouw van de inhoud en de inhoud van de website.
- CONTEXT.md: visie op het project, visueel ontwerp, functionaliteit
  en vereisten voor de implementatie.

Volg altijd AGENTS.md en gebruik CONTENT.md als de
bron voor de inhoud van de website.

# CONTEXT.md — Persoonlijk portfolio

## Projectoverzicht

Dit project is mijn persoonlijke portfolio als student Toegepaste
Informatica.

De website gebruikt lichtblauwe kleuren, geïnspireerd op de
huisstijl van mijn CV.

Dit is de laatste versie van mijn portfolio voor ik ze online
publiceer via Combell of Sinners. Hosting en publicatie
vallen voorlopig buiten dit project.

Het portfolio is gebaseerd op een bestaand project van vorig jaar.
Het doel is de bestaande website te verbeteren en meer
persoonlijkheid te geven, met mijn hobby's, creatieve animaties,
overgangen en interactieve easter eggs.

De website bestaat uit aparte HTML-pagina's: Home (`index.html`), Over Mij
(`html/about.html`), Projecten (`html/projects.html`), één pagina per project
(`html/project.html?p=<id>`), CV (`html/cv.html`) en een 404-pagina
(`html/404.html`). Er is één visuele stijl: de pixelstijl die hieronder
beschreven staat, met een dag- en een nachtversie. Er is geen aparte "gewone"
(niet-gepixelde) modus.

Volg altijd de regels uit AGENTS.md.

# 0. Design system

## Kleurenpalet

Gebruik de bestaande kleuren van het portfolio als basis.

Gebruik het lichtblauw en de andere goedgekeurde blauwtinten uit mijn CV als
de belangrijkste visuele identiteit van het hele portfolio.
Blauw moet terugkomen in achtergronden, navigatie, overgangen tussen secties,
interface-elementen en accenten, zonder dat alle secties er hetzelfde
uitzien.

Gebruik kleuren die bij een hobby horen met mate. Ze mogen het portfolio
niet overheersen en de blauwe identiteit niet onderbreken.

Staat een kleur nog niet in de bestaande CSS en is ze ook niet uitdrukkelijk
goedgekeurd in dit document, vraag dan toestemming voor je ze toevoegt.

Goedgekeurde kleuren, naast het bestaande palet (`#0f4c5c`, `#1a6e6e`,
`#7ecece`, `#c8eeee`, `#e7f9f9`, `#2d6060`, `#b19847`, `#d4af37`, wit):

- Pixelomlijning / donker: `#2b2730`.
- Gras: `#8cc46a` (licht), `#5a9e4b` (basis), `#3e7a3a` (donker).
- Personage: haar `#7a4b2a`, schaduw in het haar `#4f2f1a`, lichtpunt in het haar `#9c6b44`,
  huid `#f2c7a2`, schaduw op de huid `#d9a07c`, pak `#3e3946`, schaduw op het pak `#2b2730`.
  De bruintinten van het haar mogen ook gebruikt worden voor aarde- en baksteentexturen.
- Donkerder goud voor leesbare tekst: `#7c6a32` (kleine tekst zoals data en
  bovenregels) en `#96813c` (merknaam en de grote "404"), in plaats van `#b19847`
  of `#d4af37` op een lichte achtergrond.
- Alleen voor de FC Barcelona-band: `#a50044` en `#004d98`.

## Visuele eenvoud

Het huidige portfolio heeft te veel visuele elementen die om aandacht vragen.
Maak het ontwerp eenvoudiger, maar behoud de belangrijkste creatieve ideeën.

- Gebruik een duidelijke visuele hiërarchie, ruime witruimte en rustigere achtergronden.
- Beperk hoeveel animaties, decoratieve sprites en effecten er tegelijk zijn.
- Geef elke sectie één visueel hoofdpunt.
- Gebruik details in het decor met mate, in plaats van elke lege plek op te vullen.
- Houd tekst, knoppen en navigatie makkelijk herkenbaar.
- Laat de overgangen consistent aanvoelen en behoud de blauwe identiteit.
- Haal liever overbodige versiering weg dan meer effecten toe te voegen.

## Typografie

- Pixelify Sans voor alle tekst (titels, lopende tekst, navigatie, knoppen, footer),
  op elke pagina geladen via Google Fonts.

# 0.1 Pixelstijl

Het hele portfolio is een pixel-art-ervaring, specifiek geïnspireerd op de
gevechtssprites uit de wereldverkenning van Generation V, Pokémon Black en White (Nintendo DS).

De belangrijkste referentie is de omgeving van de gevechten in het spel.
Gebruik de art van het gevechtsscherm, de sprites van Pokémon-wezens, officiële
illustraties of de oudere stijl uit de Game Boy-tijd niet als hoofdreferentie.

Gebruik eigen artwork met scherpe pixels, zorgvuldig gevormde silhouetten,
subtiele schaduwen, kloppende verhoudingen en een gevoel van diepte in de omgeving.
De tijdlijn is een bewuste uitzondering op die wereldverkenning: ze gebruikt
een horizontaal levelpad, geïnspireerd op Super Mario Bros.

De pixelstijl ziet er al heel goed uit. Behoud de sterkste visuele elementen
en verfijn ze, in plaats van alles opnieuw te bouwen.
Verminder overbodige drukte en gebruik meer van mijn bestaande blauwe palet.

Het portfolio moet aanvoelen als het verkennen van een klein pixel-art-spel,
niet gewoon als een website met een ander lettertype en andere kleuren.

Gebruik eigen personages, omgevingen en animaties.

De pixelervaring mag dit bevatten:

- pixel-art-omgevingen;
- geanimeerde personages;
- secties die op een terrein lijken;
- wateranimaties;
- dialoogvensters zoals in een spel;
- interactieve easter eggs;
- gepixelde interface-elementen;
- overgangen zoals in een spel.

Kopieer geen assets, sprites, kaarten, interfaces, muziek of animaties
van Pokémon.

De pixelstijl moet ook werken op mobiel en tablet.

## Nachtmodus (dag / nacht)

Voeg een nachtmodus toe voor het hele portfolio. Elke pagina heeft twee
versies: dag (licht) en nacht (donker).

### Wisselen

- Zet een knop voor de nachtmodus in de navigatiebalk en in de zijbalk op mobiel, met een
  toegankelijke naam die de bestemming beschrijft
  ("Schakel naar nachtmodus" / "Schakel naar dagmodus").
- Volg bij het eerste bezoek de systeeminstelling van de bezoeker
  (`prefers-color-scheme`). Onthoud daarna de keuze (localStorage)
  en pas ze toe voor de pagina getekend wordt, zodat er geen lichte flits is.
- Bij het wisselen blijft de bezoeker op dezelfde pagina en plek (geen herladen).

### Kleuren 's nachts

- Gebruik donkerdere tinten van de blauwen die al in het palet staan (op basis van
  `#0f4c5c`, `#1a6e6e` en `#2d6060`) voor achtergronden, kaarten en randen.
- Vermijd puur zwart (`#000`) zoveel mogelijk: de donkerste vlakken zijn
  diep blauwgroen, niet zwart.
- Tekst blijft licht (wit of `#e7f9f9` / `#c8eeee`) en goud blijft het accent.
- Alle tekst moet voldoen aan de bestaande contrastregels (4,5:1, en 3,5:1 voor iconen).
- Foto's en projectbeelden houden hun eigen kleuren.

### Ruimtethema

- De pixelwereld verhuist naar de ruimte: een donkerblauwe nachthemel met pixelsterren
  over de hele achtergrond, in plaats van het decor van overdag.
- Voeg als decoratie pixelplaneten toe, met minstens een planeet die op de aarde lijkt.
- Sommige sterren mogen traag fonkelen. Houd het rustig, zodat het niet afleidt van de
  inhoud.
- Alle panelen, kaarten en knoppen houden de pixelstijl (harde omlijning, getrapte
  schaduwen), in kleuren voor de donkere achtergrond.

### Zwart gat

- Zet één zwart gat in de nachtversie van de homepagina, in de achtergrond van
  de ruimte, onderaan.
- Het is een echte knop (bereikbaar met het toetsenbord, met een toegankelijke naam zoals
  "Spring in het zwarte gat").
- Bij een klik wordt de pagina erin opgezogen zoals een planeet: de zichtbare
  inhoud draait in een spiraal en krimpt naar het zwarte gat toe, het scherm wordt donker,
  en daarna komt de site terug in de dagversie (licht), bovenaan de pagina.
  Bewaar die keuze zoals een klik op de knop voor de nachtmodus.
- Bij minder beweging vervang je het effect door een korte overgang naar de
  dagversie.

### Assets en kleuren

- Sterren, planeten en het zwarte gat zijn eigen pixel art in de bestaande
  pixelstijl.
- Donkerdere tinten van bestaande kleuren mogen. Een nieuwe tint, bijvoorbeeld een
  planeetkleur die niet in het palet staat, moet eerst goedgekeurd worden.
- Laad de assets van de ruimte alleen als de nachtmodus actief is.

# 0.2 Navigatie

Behoud de bestaande kleur en de algemene huisstijl van de navigatiebalk.

Maak hem beter bruikbaar op mobiel en tablet.

Desktop:
- Behoud de bestaande opbouw van de navigatie, met een eigen item voor het CV.
  Items op elke pagina: Home, Over Mij, Projecten, CV.
- Duid de huidige pagina aan met een omkaderd item en een lichtblauwe (`#7ecece`) markering.
- Zet de knop voor de nachtmodus aan het einde van de navigatiebalk.

Mobiel en tablet:
- Gebruik een hamburgermenu waar nodig.
- Open de navigatie in een zijbalk.
- Houd de knop voor de nachtmodus in de zijbalk.
- Sluit de zijbalk nadat een item gekozen is.

Gebruik de gepixelde stijl voor de navigatiebalk (harde omlijning, getrapte schaduwen).

# 0.3 Footer

Behoud het grootste deel van de bestaande inhoud en opbouw van de footer.

Maak hem beter bruikbaar op verschillende schermen waar nodig.

Gebruik de gepixelde stijl voor de footer (getrapte bovenrand, gepixelde knoppen voor sociale media).

Verander de bestaande inhoud en links niet zonder reden.

Links naar sociale media (iconen, openen in een nieuw tabblad): Instagram, Facebook, LinkedIn en
GitHub (https://github.com/arnevangorp), in die volgorde.

# 1. Home

## 1.1 Hero-sectie

De homepagina zorgt voor de eerste indruk van de
eigenaar van het portfolio.

### Introductie-animatie

Gebruik het bestaande, eigen pixelpersonage dat mij voorstelt als basis,
en verfijn het met de richtlijnen voor het personage in "Asset Consistency".
Het personage moet meer op mij lijken, zonder te blokkerig te worden
of zijn pixel-art-identiteit te verliezen.

De introductie-animatie volgt deze volgorde:

1. Het personage loopt het scherm op terwijl het met een
   voetbal dribbelt.
2. Het personage beweegt naar de plek van mijn
   huidige profielfoto.
3. Het personage schiet de voetbal in een doel
   dat achter hem staat.
4. Het personage draait zich naar de bezoeker.
5. Het personage verandert in mijn bestaande
   profielfoto.

De animatie is geïnspireerd op de pixel-art-stijl
van Pokémon Black en White.

De animatie staat voor mijn interesse in voetbal en
toont meteen mijn persoonlijkheid.

### Interactie met de profielfoto

Als de bezoeker op mijn profielfoto klikt of tikt:

- Verander de foto terug in het pixelpersonage.
- Speel een subtiele, herhalende animatie in rust.
- Laat de bezoeker terug naar de foto gaan door
  nog eens te klikken of te tikken.

Het personage blijft op dezelfde plek als
de oorspronkelijke foto.

### Vereisten voor de animatie

- De introductie speelt één keer per browsersessie.
- Houd bezoekers tijdens de animatie niet tegen om te navigeren.
- Geef een manier om de introductie over te slaan.
- Pas de animatie aan voor kleinere schermen.
- Respecteer de voorkeur voor minder beweging.
- Zorg niet voor onnodige verschuivingen in de layout.

## 1.2 Diploma's en opleiding

Behoud de bestaande inhoud over diploma's en opleiding.

De homepagina moet aanvoelen als
een overgang van land naar dieper water.

De omgeving verandert geleidelijk terwijl de bezoeker
naar beneden scrolt:

- Oppervlak en grasland
- Wateroppervlak
- Ondiep water
- Dieper onderwater

Gebruik passende, eigen wateranimaties, bubbels,
lichteffecten en details in de omgeving. Houd die effecten bescheiden
en gebruik goedgekeurde blauwtinten, zodat de overgang naar onderwater samenhangend aanvoelt.

Belangrijke informatie moet duidelijk leesbaar blijven.

## 1.3 Knoppen naar Projecten en CV

Behoud de bestaande inhoud en de algemene layout.

Beide knoppen moeten:

- er hetzelfde uitzien;
- waar mogelijk dezelfde afmetingen hebben;
- precies 12px afgeronde hoeken hebben;
- een beetje groter worden bij hover;
- vloeiend terugkeren naar hun oorspronkelijke grootte.

Geef passende feedback bij aanraken op mobiel.

Gebruik voor beide knoppen de stijl van de pixelknoppen.
De knop Projecten gaat naar Projecten en de knop CV gaat
naar de eigen CV-pagina.

# 2. Over Mij

Deze sectie geeft meer informatie over mijn persoonlijkheid,
achtergrond, hobby's en interesses.

## 2.1 Tijdlijn

Verbeter de bestaande tijdlijn met een interactief pixelpersonage.
Het personage is een kleinere versie van het personage op de
homepagina.

### Layout van de tijdlijn

- Gebruik een recht, chronologisch pad in plaats van een zigzag- of wisselende layout.
- Gebruik een horizontaal levelpad, geïnspireerd op Super Mario Bros., waarbij elke mijlpaal een level of checkpoint is.
- Houd de checkpoints duidelijk geordend en verbonden langs één hoofdpad.
- Gebruik eigen decor en interface-elementen, geen gekopieerde Mario-assets.
- Op mobiel moeten alle vier de checkpoints van het level op het scherm passen,
  zonder zijwaarts te scrollen.

### Level

Bouw de tijdlijn als een level in zijaanzicht, met eigen pixel art
in goedgekeurde kleuren (geen gekopieerde Mario-assets):

- Lucht: effen lichtblauw (`#7ecece`) met bolle witte wolken, geschaduwd in `#c8eeee`.
- Horizon: glooiende groene heuvels en struiken in de grasgroenen, met een donkere omlijning.
- Grond: een strook gras op bruine bakstenen blokken (de bruintinten van het haar), als
  herhalende tegel.
- Checkpoints: elke mijlpaal is een zwevend gouden blok (`#d4af37`, geschaduwd
  `#b19847`, omlijnd en geklonken in `#7c6a32`) met zijn nummer, en ★
  voor de toekomst. Zet de blokken hoog genoeg, zodat het personage moet
  springen om ze te raken.
- Het gekozen blok wordt een gebruikt, blauwgroen blok (`#1a6e6e`, wit nummer).
- Toon alleen de kaart van de gekozen mijlpaal, gecentreerd onder het level
  (maximaal ongeveer 40rem breed). Kies de eerste mijlpaal bij het laden van de pagina.
- Reserveer plaats voor de hoogste kaart, zodat de pagina niet verspringt als de
  zichtbare kaart verandert.
- Houd verborgen kaarten in de pagina (transparant in plaats van weggehaald), zodat
  schermlezers elke mijlpaal kunnen lezen. Zonder JavaScript zijn alle kaarten zichtbaar.
- De nummers op de blokken mogen niet als tekst geselecteerd worden bij een klik.

### Beweging van het personage

Het personage beweegt alleen als een bezoeker op een mijlpaal klikt of tikt, of ze
kiest met het toetsenbord (Tab + Enter). Reageer niet op hover: dat is te gevoelig.
Als een mijlpaal gekozen wordt:

- Het personage beweegt snel langs het pad naar de gekozen mijlpaal.
- Speel de passende loop- of renanimatie voor die richting.
- Verhoog de snelheid ten opzichte van de huidige versie.
- Houd de beweging vloeiend, vlot en natuurlijk.
- Laat het personage meteen van bestemming veranderen als er een andere mijlpaal
  gekozen wordt terwijl het beweegt.
- Stop bij de gekozen mijlpaal en begin de animatie in rust.
- Verberg de vorige kaart, ren onder het gekozen blok (frames van opzij
  rennen, gespiegeld bij bewegen naar links), en spring dan recht omhoog. Als het
  hoofd het blok raakt, wipt het blok één keer omhoog, wordt het blauwgroen en
  verschijnt zijn kaart. Daarna landen en in rust. Klikken op de zichtbare kaart
  zelf mag geen nieuwe sprong starten.
- Bij minder beweging: niet rennen, niet springen en niet wippen. Toon het gekozen
  blok en zijn kaart meteen.

Houd de tijdlijn
leesbaar en bruikbaar zonder animaties, en respecteer de voorkeur voor
minder beweging.

## 2.2 Hobby's en vrije tijd

Geef elke hobby een eigen visuele identiteit.

Elke hobby heeft een thema dat bij die
interesse past.

De overgangen tussen de hobby's moeten bewust aanvoelen,
zonder dat de sectie visueel onsamenhangend wordt. Gebruik blauw als terugkerend
visueel anker en vermijd overdreven versiering of animaties die om aandacht vechten.

Verzin geen extra hobby's of persoonlijke informatie.

De band met de titel "Mijn vrije tijd" gebruikt dezelfde grasachtergrond
als de secties eromheen, zodat de getrapte bovenrand van de
voetbalband overgaat in groen, zonder lichtblauwe gaten.

Het gras moet er willekeurig uitzien: gebruik een grote tegel (128 x 128 px) met
onregelmatig verspreide graspollen, donkere plekken en bloemen, zodat er geen herhalend patroon
te zien is.

### Voetbal

Maak van de voetbalband een veld (middellijn en middencirkel).
Zet een doel bovenaan het veld, gecentreerd boven de
inhoud, met een witte doellijn over de band. Gebruik de bestaande
sprite `goal.png` als stilstaand beeld (geen animatie), op een schaal van een geheel aantal pixels.

### Pokémon-collectie

Als een bezoeker klikt of tikt op de afbeelding van mijn
collectie Pokémon-kaarten, open dan mijn Collectr-profiel:

https://app.getcollectr.com/showcase/profile/e0aff7ab-9d86-4f69-a32a-f662d279690c

Open de externe collectie in een nieuw tabblad, zodat
bezoekers het portfolio verder kunnen verkennen.

# 3. Projecten

Verzin geen projectinformatie, technologieën, prestaties of
projectlinks. De projectgegevens staan op één plek: `JS/data/projects.js`
(`window.PROJECTS`). Elk project heeft:
- een `id` (gebruikt in de URL);
- `year`, `title`, `shortDesc` en `fullDesc`;
- `image`;
- `schoolProject` en `groepswerk`;
- `tools`, `hard` en `soft`;
- optioneel `links: { github, demo }`.

## 3.1 Overzicht van de projecten (`html/projects.html`)

- Eén raster met alle projecten, het nieuwste jaar eerst (geen secties per schooljaar
  meer, zie "Projectenpagina" hieronder). Het jaar staat op elke kaart. Het raster toont
  één kolom op mobiel, twee op tablet en drie op desktop.
- Elke kaart is een component `<project-card project="<id>">` met:
  - een afbeelding (of een placeholder);
  - badges (Schoolproject, Groepswerk of Solo);
  - een titel en een korte beschrijving;
  - twee tools en één hard skill;
  - "Bekijk project" met een pijltje.
  De hele kaart is één link naar de projectpagina. Er zijn geen pop-ups.
- Stijl van de pixelkaart: vierkante hoeken, 3px donkere omlijning, getrapte schaduw. De kaart
  komt één pixelstap omhoog bij hover.

## 3.2 Projectpagina (`html/project.html?p=<id>`)

Elk project heeft een echte pagina in plaats van een pop-up. Zo heeft een project een eigen URL die
je kunt delen, als bladwijzer bewaren en openen met de terugknop. De pagina wordt gevuld
vanuit `JS/data/projects.js`.

1. Een link "← Alle projecten" terug naar het overzicht.
2. Een hero-paneel: de grote projectafbeelding naast (op mobiel boven) de
   badges, het schooljaar, de titel (`h1`), een gouden lijn en de korte
   beschrijving.
3. Een dialoogscène in de stijl van Pokémon Black en White: het pixelpersonage
   (frames waarin het praat) naast een dialoogvenster zoals in een spel. Het venster typt
   regels over het project uit (naam, schooljaar, groepswerk of solo, tools, hard
   skills, soft skills).
   - "Volgende" gaat naar de volgende regel. Een eerste druk
     maakt het typen af.
   - Op de laatste regel staat "Opnieuw".
   - Bij minder beweging verschijnt de tekst meteen.
4. Panelen met "Over het project" (volledige beschrijving), "Tools &
   technologieën", "Hard skills", "Soft skills" en, alleen als de gegevens
   ze hebben, "Links" (GitHub-repository, live demo). Twee kolommen op tablet en
   desktop, met "Over het project" over de volle breedte.
5. Knoppen naar het vorige en het volgende project onderaan (na het laatste project begint het weer bij het eerste).

- Alle informatie staat op de pagina zelf: niemand moet op de dialoog wachten.
- De titel in het browsertabblad is "<project> — Projecten — Arne Van Gorp".
- Een onbekende of ontbrekende id toont "Project niet gevonden", met een link naar het
  overzicht.
- Achtergrond: overdag dezelfde vloertegels als het overzicht, 's nachts de ruimte.

# 4. CV

Voeg een eigen CV-pagina toe (`html/cv.html`; het portfolio behoudt aparte pagina's),
bereikbaar via de navigatiebalk en de CV-knop op Home.

- Hergebruik nagekeken informatie uit het bestaande CV: opleiding,
  ervaring, vaardigheden en contactgegevens, voor zover die al gegeven zijn.
- Zet een duidelijk zichtbare link "CV downloaden" naar het bestaande CV-bestand
  (`images/CV_ArneVanGorp.pdf`, te downloaden).
- Toon dezelfde CV-informatie in een eigen layout, geïnspireerd op games,
  zoals een eenvoudig profiel van een personage of een scherm met spelersinformatie.
- Behoud de leesbaarheid en de professionele inhoud. Vermijd onnodige game-interface.
- Houd het blauwe palet en de vastgelegde visuele stijl, geïnspireerd op de
  wereldverkenning van Generation V, in lijn met de rest van het portfolio.
- Layout:
  - Links (op mobiel bovenaan) staat een kaart "spelersprofiel" met:
    - het pixelpersonage in rust op een strookje gras;
    - mijn naam in hoofdletters;
    - "Webdesigner & IT-student";
    - een knop "CV downloaden".
  - Ernaast staan panelen met vierkante hoeken en een donkere omlijning: Educatie, Studentenwerk,
    Vaardigheden & soft skills, Talen en Contact.
- Geen statusbalken, levels of verzonnen getallen: alleen de bestaande informatie uit het CV.

Verzin geen persoonlijke gegevens, diploma's, werkervaring of vaardigheden.
Ontbreekt het CV-bestand of de nodige informatie, vraag het dan op voor je
de ontbrekende inhoud bouwt.

# 4.5 404-pagina — eindeloze runner

De 404-pagina (`html/404.html`) toont de titel "404", de korte boodschap en
de knop "Terug naar huis". Daaronder staat een eindeloos runner-level, "Level
4-0-4", in dezelfde stijl en met dezelfde assets als het tijdlijnlevel op de
pagina Over Mij. Er is geen auto-animatie.

- Decor: een lichtblauwe lucht met wolken, groene heuvels, en een grond van gras op
  bruine bakstenen blokken (`level-sky`, `level-clouds`, `level-hills`,
  `level-ground`). Wolken en heuvels schuiven trager dan de grond (parallax).
  's Nachts: de diepblauwe sterrenhemel (`space-stars`) en donkerdere heuvels en grond.
- Rennen: het pixelpersonage rent vanzelf naar rechts. Laat het eruitzien als
  echt rennen:
  - de renframes volgen de afgelegde afstand, zodat de voeten niet
    glijden;
  - in de lucht gebruikt het personage een frame voor stijgen en een frame voor vallen;
  - de fysica draait aan vaste 120 stappen per seconde, met tussenliggende beelden,
    zodat de beweging op elk scherm even vloeiend is.
- Springen: met spatie, pijltje omhoog of W, of door op het level te drukken. Langer inhouden springt
  hoger (een korte tik is een klein sprongetje). Een korte sprongbuffer en "coyote time"
  maken het springen vergevingsgezind. Het personage valt iets sneller dan het stijgt.
- Eindeloos: het level wordt stuk voor stuk voor de speler gemaakt en
  stopt nooit. De hindernissen zijn:
  - stapels bakstenen, één of twee blokken hoog en één of twee
    breed (het personage kan erop landen);
  - putten, twee tegels breed en later soms drie.
- De moeilijkheid stijgt met de afstand:
  - de snelheid gaat geleidelijk omhoog;
  - de vrije grond tussen de hindernissen wordt korter;
  - hogere stapels, dubbele stapels en bredere putten komen vaker voor.
  Elke hindernis moet haalbaar blijven.
- Tegen de zijkant van een stapel bakstenen lopen of in een put vallen beëindigt de run.
- Power-ups (zoals bij Mario): zwevende gouden blokken (`level-block`) boven vrije
  grond. Raakt het personage er een van onderen met zijn hoofd, dan wipt het blok op en wordt het blauwgroen
  (`level-block-on`). Het voorwerp springt eruit:
  - Munt (komt het vaakst voor): +10 punten.
  - Ster: ongeveer 6 seconden onkwetsbaar. Het personage knippert met gouden
    sterretjes en breekt stapels bakstenen waar het tegenaan loopt (+5 punten per blok).
    Putten beëindigen de run nog altijd.
  - Superjump: ongeveer 8 seconden veel hoger springen.
  Het personage kan ook op een gouden blok staan. Voorwerpen zijn
  eigen pixel art, alleen in kleuren uit het palet.
- Score = afstand (één punt per tegel) + munten + gebroken bakstenen. Een HUD in het
  level toont SCORE en BEST, en de actieve power-ups met de resterende seconden.
  De beste score wordt bewaard in localStorage (`portfolio-runner-best`).
- Game over: een paneel "Game over" met:
  - de score ("Nieuw record: …" als het een nieuw record is);
  - de beste score;
  - de knoppen "Opnieuw" en "Terug naar huis".
- Startscherm: een paneel met:
  - "Level 4-0-4 · eindeloos";
  - korte instructies (ook over de power-ups);
  - een knop "Start".
  Alle knoppen in de panelen gebruiken de stijl van de pixelknoppen (12px afgeronde hoeken).
- Op schermen smaller dan 640px staan de panelen onder het level in plaats van
  erop.
- Toegankelijkheid:
  - het level kan focus krijgen en is speelbaar met het toetsenbord;
  - de start, de power-ups en game over worden gemeld via een beleefde live region;
  - het spel beweegt pas nadat de bezoeker op Start drukt;
  - een verborgen tabblad opnieuw openen geeft niet meteen game over.
- Implementatie: `JS/pages/runner.js` (canvas, schalen met nearest neighbour,
  levelpixels van 3px onder 640px en 4px erboven).

# 5. Consistentie van de assets

Gebruik overal in het portfolio hetzelfde, eigen
pixelpersonage.

Houd deze dingen consistent:

- het uiterlijk van het personage;
- de kleding;
- de verhoudingen van het personage;
- de pixelresolutie;
- de stijl van de animaties;
- de art-stijl van de omgeving;
- het kleurenpalet.

## Ontwerp van het personage en visuele referenties

Het personage moet herkenbaar op mij gebaseerd zijn, geen algemene
pixel-art-avatar. Het huidige personage lijkt nog niet
genoeg op mij.
- Gebruik mijn bestaande profielfoto en een goedgekeurde, gegenereerde referentieafbeelding
  van het personage als leidraad voor het uiterlijk.
- Maak of vraag een gegenereerd concept van het personage voor je de
  sprite sheet opnieuw ontwerpt. Liefst met een vooraanzicht, zijaanzicht en achteraanzicht.
- Behoud herkenbare kenmerken, kapsel, kleding en verhoudingen uit
  de goedgekeurde referenties in elke animatie.
- Gebruik de stijl van de trainers in de wereldverkenning van Generation V als belangrijkste
  stijlreferentie, niet de grotere gevechtssprites of een overdreven blokkerige stijl.
- Vermijd te vierkante hoofden, rechthoekige ledematen en te grove pixels.
- Gebruik natuurlijke silhouetten, beheerste schaduwen en genoeg detail om op mij te lijken,
  met behoud van scherpe pixelranden en consistente verhoudingen in de animaties.
- Verander de identiteit of het uiterlijk van het personage niet tussen de secties.

Goedgekeurd ontwerp:
- de grootte en stijl van de gevechtssprites (frames van 56 x 96 px, met meer
  detail dan kleine sprites uit de wereldverkenning);
- krullend bruin haar met lichtere
  lichtpunten;
- een bril en een lichte huidskleur;
- een antraciet ("zwart") pak (`#3e3946`,
  geschaduwd `#2b2730`) over een wit T-shirt;
- een donkere broek en witte sneakers.

Gebruik selectieve omlijning (alleen een donkere lijn rond het buitensilhouet) en
vloeiende, niet-blokkerige ledematen. Dit ontwerp gaat voor het personage boven de richtlijn
over de grootte uit de wereldverkenning hierboven.

Nodige animaties van het personage:

- in rust;
- wandelen;
- rennen;
- dribbelen met een voetbal;
- een voetbal schieten;
- zich omdraaien;
- praten (dialoog).

Hergebruik bestaande animatie-assets waar mogelijk.

Vermijd wazig geschaalde pixel art. Behoud scherpe pixelranden
bij het tonen van gepixelde assets.

Voeg geen externe assets toe zonder toestemming.

# 6. Performance

Het portfolio moet licht blijven.

- Laad niet-essentiële gepixelde assets pas wanneer ze nodig zijn (lazy loading).
- Pauzeer animaties buiten het zichtbare deel van het scherm.
- Optimaliseer sprite sheets en assets van de omgeving.
- Vermijd onnodig JavaScript dat continu draait.
- Zorg voor vloeiend scrollen op mobiel.

Offer de bruikbaarheid niet op voor visuele effecten.

# 7. Codestructuur

Houd de code opgedeeld in kleine, herbruikbare delen. Er is geen build-stap:
- Tailwind komt van de Play CDN (`https://cdn.tailwindcss.com`), met de instellingen in
  `JS/tailwind-config.js`.
- De componenten zijn gewone Web Components.

```
index.html, html/*.html   pagina's: alleen de inhoud van de pagina
css/style.css             layout, componenten en kleuren (dag + nacht)
css/pixel.css             de pixel-art-look: sprites, gegenereerde pixelbeelden,
                          decor, texturen van de hobby's, tijdlijnlevel, ruimtethema
JS/theme-init.js          in <head>: zet dag/nacht voor de pagina getekend wordt
JS/theme.js               window.Theme (get / set / toggle), stuurt
                          "portfoliothemechange"
JS/tailwind-config.js     instellingen voor de Tailwind CDN
JS/components/            <site-header page root>, <site-footer>,
                          <project-card project> en de andere componenten
JS/data/projects.js       alle projectgegevens
JS/pages/                 één script per functie op een pagina (hero-intro, zwart
                          gat, decor pauzeren, tijdlijn, projectenoverzicht,
                          projectpagina, projectdialoog, 404-runner, octopus)
images/pixel/             gegenereerde pixel art (personage, bal, doel, decor)
```

- Elke pagina laadt in de `<head>`, in deze volgorde:
  1. `theme-init.js`;
  2. de Tailwind CDN en `tailwind-config.js`;
  3. de lettertypes;
  4. `style.css` en `pixel.css`;
  5. de uitgestelde scripts (`theme.js`, de componenten, de paginascripts).
- `<site-header page="home|about|projects|cv" root="../">` tekent de navigatiebalk,
  de knop voor de nachtmodus en de zijbalk op mobiel. `page` duidt het huidige
  item aan, en `root` is het pad naar de hoofdmap van de site. `<site-footer>` tekent de
  footer. Pas de inhoud van de navigatie of de footer alleen in deze componenten aan.
- De componenten tekenen in de light DOM (geen Shadow DOM), zodat `style.css`,
  `pixel.css` en de Tailwind-klassen ze opmaken zoals de rest van de pagina.
- Elke selector in `pixel.css` begint met `:root`, zodat de pixellook wint
  van de utility-klassen van Tailwind, zonder `!important`.
- Scripts in `JS/pages/` zoeken de paden naar afbeeldingen vanuit hun eigen locatie
  (`new URL('../../images/pixel/…', document.currentScript.src)`).

# 8. Inspiratiebronnen

## Belangrijkste inspiratie voor de pixel art

Pokémon Black en White (Generation V, Nintendo DS), specifiek de
routes, steden en verkenning in de wereld, niet de gevechtsschermen.

Gebruik het als inspiratie voor:

- de beweging van het personage;
- het ontwerp van de omgeving;
- het terrein;
- de dialogen;
- de sfeer van de pixel art;
- vertellen zoals in een spel.

Maak bestaande assets uit het spel niet rechtstreeks na.

## Inspiratie voor de tijdlijn

Super Mario Bros.: horizontale opbouw van een level, verbonden checkpoints
en een personage dat langs een recht pad beweegt. Gebruik dit alleen als referentie voor
layout en interactie, niet als de belangrijkste art-stijl van het portfolio.

## Extra inspiratie en referenties om toe te voegen

- Goedgekeurde screenshots van de wereldverkenning in Pokémon Black en White, die precies
  de gewenste omgeving en de stijl van de trainersprites tonen.
- Een goedgekeurd, gegenereerd concept van het personage op basis van mijn profielfoto,
  liefst met een vooraanzicht, zijaanzicht en achteraanzicht.
- Een referentie voor de gewenste, rechte tijdlijn in Mario-stijl.
- Het bestaande CV of het pad naar het bestand, en een referentie voor het visuele ontwerp.
- Extra websites, screenshots en animatiereferenties, zodra ze goedgekeurd zijn.

Referentiebeelden en externe assets moeten goedgekeurd worden voor ze in het
portfolio gebruikt worden. Referenties dienen als inspiratie, niet om assets rechtstreeks te kopiëren.

# 9. Bestaande assets en technische referenties

Hieronder staan de bestaande assets, niet een lijst van dingen die nog gebouwd moeten worden.
Hergebruik deze assets waar het past. Verandert een goedgekeurd nieuw ontwerp een asset,
pas dan de technische referentie hier aan, zodat ze overeenkomt met wat echt gebouwd is.

## Sprite sheet van het pixelpersonage

`images/pixel/character.png` (dag) en `images/pixel/astronaut.png` (nacht) — elk 43 frames van 72 x 96 px, in dezelfde volgorde:

| Frames | Animatie | Gebruikt in |
|--------|----------|-------------|
| 0–7 | In rust (vooraanzicht, ademen en knipperen); de astronaut zweeft | Intro op Home, profielfoto, tijdlijn op Over Mij, spelersprofiel op het CV, projectpagina, startscherm van de 404-runner |
| 8–15 | Rennen (zijaanzicht, naar rechts) | Intro op Home (dag), tijdlijn op Over Mij, 404-runner |
| 16–23 | Dag: wandelen (zijaanzicht, naar rechts). Nacht: maansprong | Intro op Home |
| 24–27 | Springen (door de knieën, omhoog, hoogste punt, vallen) | Tijdlijn op Over Mij, 404-runner |
| 28–31 | Zich omdraaien (zij, driekwart voor, driekwart achter, achter) | Intro op Home; frame 29 ook op de tijdlijn |
| 32–36 | Voetbalschot (2x uithalen, trap, doorzwaaien, herstellen) | Intro op Home |
| 37–42 | Dialoog (vooraanzicht, praten) | Dialoog op de projectpagina |

Ook beschikbaar:
- `ball.png`: 3 rollende frames, 10 x 10 px;
- `goal.png`: stilstaand + bewegend net, 64 x 40 px. Gebruik `goal.png` in de intro op Home en, als stilstaand beeld, bovenaan de voetbalband op de pagina Over Mij.

## Pixelassets voor de omgeving

`images/pixel/` — naadloze tegels en kleine sprites voor de homepagina
(gras, kust, golven, lichtvlekken in het water, diepte, lichtstralen, bubbels, vissen, zeewier, zeebodem).

- `grass.png`: tegel van 128 x 128 met willekeurig verspreide graspollen, plekken en
  bloemen. Gebruik ze voor al het gras: Home, de pagina Over Mij (ook
  de band "Mijn vrije tijd" en de voetbalband) en het spelersprofiel op het CV.
- Het tijdlijnlevel op Over Mij en het runner-level op de 404-pagina gebruiken:
  - `level-sky.png`;
  - `level-clouds.png` (96 x 20);
  - `level-hills.png` (128 x 22);
  - `level-ground.png` (16 x 16, gras op bakstenen blokken);
  - `level-block.png` (12 x 12, gouden checkpoint);
  - `level-block-on.png` (12 x 12, gebruikt blauwgroen blok).
- Nacht: `space-stars.png` (96 x 96), `planet-earth.png`, `planet-moon.png`,
  `planet-ringed.png` en `black-hole.png`.

Behoud dit gedrag bij het verfijnen van de omgevingen.

## Kleuren voor één sectie

- `#A50044` (garnet) en `#004D98` (blauw): alleen goedgekeurd voor de hobbyband van FC Barcelona op de pagina Over Mij.

---

## Projectenpagina: één lijst met het jaar op elke kaart (2026-12-09)

- **Geen secties per schooljaar meer.** Alle projecten staan in **één raster, het nieuwste jaar eerst** (binnen hetzelfde jaar in de volgorde van `JS/data/projects.js`).
- **Het jaar staat op elke kaart** (een klein label voor de andere badges), zodat je meteen ziet wanneer een project gemaakt is. De projectpagina en de dialoog van het personage gebruiken dat jaar ook ("Het was een schoolproject uit 2025.").
- Jaren:
  - **2026**: Royal Chess Federation, Space Explorer, Feest Op Tafel;
  - **2025**: Kvv Rauw Sport Mol, MathQuest, Bella Cucina Antwerp.
- Gegevens: elk project in `JS/data/projects.js` heeft `year` = het kalenderjaar (bv. `2026`). `SCHOOL_YEARS` is weggehaald.

## Intro op Home in de ruimte (nachtthema) (2026-12-09)

- In het **nachtthema (ruimte)** is het personage in de intro op Home een **astronaut**. Hij is getekend in dezelfde pixelstijl als het gewone personage: dezelfde kleur van de omlijning, dezelfde frames en verhoudingen. Hij draagt een wit ruimtepak met blauwgroene accenten, een helm met een donker vizier, handschoenen en een rugzak. Sprite: `images/pixel/astronaut.png` (dezelfde 26 frames van 56 x 96 px als `character.png`).
- **Het doel zweeft** in de ruimte: het drijft traag op en neer en kantelt een beetje, zodat het echt aanvoelt alsof het in de ruimte is.
- De astronaut **huppelt binnen zoals op de maan** (weinig zwaartekracht, niet rennen). Hij maakt een paar trage, hoge sprongen vanaf links: afzetten, een lange zwevende boog, landen en opnieuw afzetten. De bal stuitert voor hem uit in zijn eigen trage bogen.
- Daarna draait hij zich naar het doel en schiet, maar **hij mist**. De bal draait langs de paal en **vliegt recht naar Mars**. Mars is de rode planeet in de hero (`images/pixel/planet-mars.png`), met kleuren gemengd uit het goedgekeurde garnet `#a50044`, goud `#d4af37` en bruin `#4f2f1a`. Onderweg wordt de bal kleiner.
- **Mars ontploft**: een ronde pixelflits, een pixelschokgolf en vierkante brokstukken in de kleuren van Mars, die traag wegdrijven (geen zwaartekracht).
- **Mars komt niet terug** na de ontploffing, pas bij een nieuw bezoek aan de pagina, als de intro opnieuw speelt.
- **De aarde (met haar maan) staat niet meer in de hero.** Ze staat lager op de pagina, linksboven in de sectie Opleiding, tegenover de planeet met de ring.
- **Na de misser duwt de trap hem weg**: zonder zwaartekracht drijft hij een beetje weg en kantelt hij traag. Hij blijft drijven terwijl hij zich naar de bezoeker draait, en verandert dan zoals gewoonlijk in de foto.
- Het wisselen tussen foto en personage op de homepagina toont 's nachts ook de astronaut (en overdag het gewone personage).
- Dagthema: ongewijzigd (het gewone personage scoort in het doel).
- In beide thema's worden het personage en de bal pas getoond als ze op hun startplek buiten beeld staan (geen flits linksboven voor de intro begint).
- **Geen knop "Intro overslaan"** bij de intro op Home, in geen van beide thema's.

## Octopus in het diepe water (dagthema) (2026-12-09)

- In het **dagthema**, in het **donkerste deel van de homepagina**, zwemt een **pixeloctopus**. Dat is het diepe water boven de zeebodem, in de sectie Projecten/CV.
- Hij is getekend in dezelfde stijl als de vissen:
  - een donkere omlijning;
  - platte kleuren uit het palet: licht blauwgroen `#7ecece`, met lichtpunten in `#c8eeee` en schaduw in `#1a6e6e`;
  - witte ogen.
- Sprite: `images/pixel/octopus.png`, met 5 frames: zwemmen gesloten, zwemmen gespreid, staan A, staan B, half open.
- **Hij beweegt bijna altijd.** Hij zwemt rond met korte stoten: zijn tentakels gaan open, en trekken samen terwijl hij glijdt.
  - Zwemt hij opzij (links of rechts), dan draait hij een **volle 90 graden** op zijn zij, met zijn kop voorop in de richting waarin hij zwemt.
  - Zwemt hij omhoog of omlaag, dan helt hij maar een beetje.
- **Af en toe staat hij op de zeebodem.** Hij wiebelt een paar seconden met zijn tentakels en zwemt dan weer weg.
- **Cyclus van de tentakels**: gesloten → half open → open → half open → gesloten. Het frame half open zit tussen het sluiten en het openen, zodat de beweging vloeiender lijkt.
- **Hij zwemt nooit door de tekst.**
  - Hij blijft links of rechts van de titel, de tekst en de knoppen.
  - Hij steekt alleen onder die elementen over naar de andere kant, net boven het zand.
  - Op smalle schermen (gsm) blijft hij onder de tekst.
- Script: `JS/pages/octopus.js`.
  - Hij beweegt alleen zolang het diepe water op het scherm staat.
  - 's Nachts (ruimtethema) is hij verborgen, met de rest van de onderwaterversiering.
  - Bij "minder beweging" staat hij gewoon op het zand.

## Componenten en opruimen (2026-12-10)

- Blokken die terugkomen, zijn nu **componenten** in `JS/components/`. Het zijn vanilla custom elements, in dezelfde stijl als `site-header`, `site-footer` en `project-card`. Elk component zet zijn attributen en tekst om in dezelfde HTML als vroeger en zet die op zijn eigen plek, zodat de CSS en de paginascripts ongewijzigd werken.
  - `<site-header>` en `<site-footer>`: navigatie en footer op elke pagina (waren al componenten).
  - `<edu-card years name sub>`: de opleidingskaarten op de homepagina (`edu-card.js`).
  - `<timeline-step side="left|right|future" step years name>`: de stappen van "Mijn Parcours" op de pagina Over Mij (`timeline-step.js`, geladen voor `JS/pages/timeline.js`).
  - `<hobby-band theme name image alt width height image-side [link link-text link-label]>`: de hobbybanden op de pagina Over Mij (`hobby-band.js`). Het thema voegt zijn eigen versiering toe: veld en lichtmasten voor voetbal, sterren voor gamen.
  - `<cv-entry name sub date>` en `<cv-language name level label>`: de regels voor opleiding en werk, en de talen met bolletjes op de CV-pagina (`cv-items.js`).
  - `<project-card>`: de projectkaarten (was al een component).
- Om inhoud te veranderen, pas je de attributen en de tekst van de componenttag in de pagina aan. De HTML zelf staat op één plek.
- **Ongebruikte afbeeldingen verwijderd** (nergens naar verwezen): `images/Aegislash.jpg`, `CV.png`, `IMG_9345.jpg`, `Sport.JPEG`, `barca.jpg`, `fUN.PNG`, `me.JPEG`, `me.png` en `images/pixel/path.png`. De site gebruikt de geoptimaliseerde versies in `images/general/`. Ze staan nog in de git-geschiedenis.
- Ook verwijderd: `images/Logo.png` en de raketafbeelding `images/9b180cc4-….png` (nergens gebruikt). Elke afbeelding die nog in `images/` staat, wordt door de site gebruikt.

## Mappen voor afbeeldingen (2026-12-10)

- `images/pixel/`: alle pixel art in één map:
  - personage, astronaut, bal en doel;
  - elke sprite van het decor: water, vissen, octopus, planeten, levelblokken, en de strepen van het veld en van Barça.
  Er is geen submap `env/` meer.
- `images/projects/`: de projectafbeeldingen (`chess.webp`, `Feest.png`, `Mol.png`, `MathQuest.png`).
- `images/general/`: mijn eigen foto's: de portfoliofoto `me.webp` en de hobbyfoto's (`sport.webp`, `barca.webp`, `fun.webp`, `aegislash.webp`). Ook het logo staat hier.
- `images/CV_ArneVanGorp.pdf`: het CV om te downloaden.
- Alle afbeeldingen gaan mee naar GitHub met de rest van het project.

## Tekstselectie en schuifbalk (2026-12-10)

- Geselecteerde tekst krijgt een **licht blauwgroene** achtergrond (`#7ecece`, `--c-teal-light`) met donker blauwgroene tekst (`#0f4c5c`), in plaats van het standaardblauw van de browser.
- De **schuifbalk** gebruikt hetzelfde licht blauwgroen:
  - een vierkante balk (pixelstijl) op de achtergrond van de pagina (`#e7f9f9`, 's nachts `#06222b`);
  - bij hover wordt de balk `#1a6e6e`.
  De regels staan onderaan `css/style.css`.

## Gras op de pagina's Projecten, project en CV (2026-12-10)

- In het dagthema hebben de pagina's **Projecten**, **project** en **CV** geen effen lichtblauwe tegelachtergrond meer. Ze zijn nu **gras**, hetzelfde pixelgras als op de pagina Over Mij (`images/pixel/grass.png`). De witte panelen en kaarten staan erbovenop.
- **Het lichtblauw van mijn huisstijl komt terug als water.** Onderaan deze pagina's eindigt het gras, net boven de footer, in:
  - een zandstrand;
  - een strook lichtblauw water (`#7ecece`) met bewegende golven.
  Dat lijkt op de plek waar het land de zee raakt op de homepagina. De getrapte rand van de footer ligt op het water.
- 's Nachts blijven deze pagina's de ruimte, zoals vroeger. Bij "minder beweging" staan de golven stil. De regels staan onderaan `css/pixel.css`.

## Logo in de header (2026-12-10)

- Het logo in de header is een **PNG**:
  - `images/general/logo.png`: donker blauwgroen, overdag;
  - `images/general/logo-night.png`: licht blauwgroen `#7ecece` / `#c8eeee`, 's nachts.
  Er is een nachtversie omdat het donkere logo verdween op de donkere header. Het logo wisselt mee met de knop voor dag en nacht.
- Het headercomponent zoekt deze bestanden **relatief tegenover zijn eigen script** (`JS/components/site-header.js`), niet tegenover de pagina. Zo laadt het logo op elke pagina en waar de site ook op de server staat. Vroeger verscheen het niet op Sinners.
- Het icoon in het browsertabblad blijft het favicon (zie hieronder).

## Favicon (2026-12-10)

- De iconen voor de browser staan in de map **`favicon/`**:
  - `favicon.svg`;
  - `favicon.ico` (16 tot 64 px, voor browsers die geen SVG-icoon tonen);
  - `apple-touch-icon.png` (180 px, voor telefoons).
  Alle drie zijn ze gemaakt van hetzelfde logo.
- Elke pagina linkt ze met een **relatief pad**: `./favicon/…` op de homepagina en `../favicon/…` in `html/`. Zo werken ze ook als de site in een submap staat, zoals op Sinners.

## Kleuren bij overscrollen op telefoons (2026-12-10)

- Trek je een pagina op een telefoon voorbij de **bovenkant**, dan zie je de **kleur van de header**: wit overdag, `#0e3b47` 's nachts.
- Trek je voorbij de **onderkant**, dan zie je de **kleur van de footer**: `#0f4c5c` overdag, `#06222b` 's nachts.
- Dat geldt op elke pagina, in plaats van het gras of een andere achtergrond van de pagina.
- Hoe het werkt:
  - `html` heeft de kleur van de footer;
  - een vaste laag achter de pagina (`body::before`, `z-index: -1`) heeft de kleur van de header op de bovenste helft van het scherm. Ze is alleen zichtbaar waar de pagina bovenaan weggetrokken wordt.
  - De 404-pagina heeft geen footer, dus daar houdt de onderkant de kleur van de pagina.
  De regels staan onderaan `css/pixel.css`.

## UI-principes: contrast en klikdoelen (2026-12-10)

- **Contrast**: lopende tekst heeft minstens 4,5:1 contrast met de achtergrond. Grote tekst, knoppen en iconen hebben minstens 3:1. Alle tekst op een effen achtergrond is gecontroleerd op elke pagina, overdag en 's nachts, op desktop en mobiel: er zijn geen fouten.
- **Klikdoelen**: eerst 24 × 24 px (WCAG AA), later 44 × 44 px (zie hieronder).
  - `css/style.css`: `button` en `[role="button"]` hebben minstens 24 × 24 px.
  - CV: de telefoon- en e-maillink waren maar 21 px hoog. Nu zijn ze minstens 24 px.
  - Over Mij: de hobbyfoto's (en de klikbare foto naar Collectr) houden hun breedte vast voor de foto geladen is. Zo is de link nooit een klein vakje van 18 px, en verspringt de pagina niet.
- Deze regels staan ook in AGENTS.md (§7).

## Documentatie in het Nederlands (2026-12-10)

- AGENTS.md, CONTENT.md en CONTEXT.md staan in `MdFiles/` en zijn in het Nederlands geschreven.
- AGENTS.md is herschreven als de regels voor het werken aan deze site (door mij of door een AI-tool), op basis van hoe de site nu gebouwd is:
  - pixelstijl met vierkante hoeken;
  - gradients alleen naar transparant of naar de achtergrondkleur;
  - veel eigen CSS door de pixellook;
  - schrijfstijl;
  - componenten;
  - UI-principes.

## Snellere zijbalk op mobiel (2026-12-10)

- Het menu achter de hamburgerknop opende en sloot traag: 0,3 seconden in 6 schokkerige stappen. Nu schuift het in **0,16 seconden in 4 pixelstappen** open en dicht, en de donkere achtergrond erachter verschijnt even snel. De regels staan in `css/pixel.css`.

## Filter op de projectenpagina (2026-12-10)

- Boven de projecten staat een paneel **"Filter de projecten"**. Het is het interactieve element van de site, met al zijn statussen.
- Je filtert op **Jaar** (Alle jaren, 2026, 2025) en op **Soort** (Alle soorten, Groepswerk, Solo).
  - De jaren komen automatisch uit `JS/data/projects.js`.
  - De gekozen knop is donker blauwgroen (`aria-pressed`).
  - Een regel onder de knoppen zegt hoeveel projecten er zijn, bijvoorbeeld "3 projecten uit 2026". Die regel wordt voorgelezen (`role="status"`).
- **Statussen:**
  - **Laden:** de pagina toont "Projecten laden…" tot het script de lijst opbouwt.
  - **Leeg:** vindt de filter niets, dan staat er "Geen projecten gevonden.", met uitleg en de knop **"Wis de filters"**. Die zet alles terug en zet de focus op de eerste filterknop.
  - **Fout:** laden de projectgegevens niet, dan staat er "De projecten konden niet geladen worden.", met de knop **"Herlaad de pagina"** (rode rand in garnet `#a50044`).
- De filter staat in de URL (`?jaar=2026&soort=solo`): een link of de terugknop toont dezelfde lijst.
- De filterknoppen zijn minstens 44 px hoog, in de pixelstijl (vierkant, 3px omlijning, getrapte schaduw), met een nachtversie.
- Bestanden:
  - `JS/pages/projects.js`;
  - de stijlen staan in `css/style.css` onder "PROJECTS: filter";
  - de laadtekst staat in `html/projects.html`.

## Focusrand op de tijdlijn (2026-12-10)

- Een blok van de tijdlijn dat focus heeft (met Tab), krijgt nu een **dubbele rand**: een donkere omlijning (`--c-outline`) met een witte rand ertussen.
- Vroeger was het enkel een witte rand, die bijna onzichtbaar was op de lichtblauwe lucht van het level. Nu is de rand zichtbaar op de lucht en 's nachts.
- De regel staat in `css/pixel.css`.

## Klikzones van 44 px (2026-12-10)

- De opdracht vraagt **klikzones van minstens 44 px** (strenger dan de 24 px van WCAG AA; 44 is WCAG AAA en de richtlijn van Apple).
- **Het ontwerp blijft hetzelfde.** Kleine links en knoppen worden niet groter. Ze krijgen een **onzichtbare klikzone**: een `::before` van minstens 44 × 44 px (`--hit`), gecentreerd op het element. Wie daarin klikt, klikt op het element. Het gaat om:
  - de menulinks;
  - het logo met de naam;
  - "← Alle projecten";
  - "Bekijk de dialoog";
  - telefoon en e-mail op het CV;
  - de link naar Collectr.
- De enige zichtbare wijziging: de regels met contactgegevens op het CV staan iets verder uit elkaar (rijafstand 1,25rem), zodat hun klikzones niet overlappen.
- De filterknoppen op de projectenpagina zijn al 44 px hoog. Alle andere knoppen waren al groot genoeg.
- De regels staan in `css/style.css` in het blok "CLICK ZONES". AGENTS.md §7 is aangepast naar 44 px.

## Design system met tokens en Tailwind v4 (2026-12-10)

Dit vervangt wat in "7. Codestructuur" over de Tailwind-CDN en `JS/tailwind-config.js` staat.

- **Alle tokens staan op één plek: `css/tokens.css`**, in een `@theme static`-blok van Tailwind v4, met **semantische namen**:
  - kleuren met een rol: `--color-primary`, `--color-text`, `--color-page`, `--color-surface`, `--color-accent`, `--color-highlight`, `--color-outline`, `--color-night-*` …;
  - lettertypes: `--font-pixel`, `--font-text`;
  - tekstgroottes: `--text-2xs` tot `--text-8xl`;
  - letterafstand: `--tracking-*`;
  - spacing: `--spacing`, 4 px, alles is een veelvoud;
  - lijndiktes: `--line-*`;
  - radii: `--radius-*`;
  - breakpoints: `--breakpoint-*`.
  Onder het blok staan de tokens die met het scherm veranderen: `--px`, `--header-h`, `--hit`.
- **Tailwind v4 met de CLI** in plaats van de CDN (v3):
  - `css/tailwind.input.css` importeert Tailwind en de tokens;
  - `npm run build:css` maakt daarvan `css/tailwind.css`, dat elke pagina laadt;
  - `JS/tailwind-config.js` en het CDN-script zijn weg;
  - de tokens zijn zowel CSS-variabelen (in `style.css` en `pixel.css`) als Tailwind-klassen (in de HTML).
- **Geen losse waarden meer:**
  - **CSS:** in `css/style.css` en `css/pixel.css` staan geen kleurcodes, `px` of `rem` meer. Alles gaat via tokens: `var(--color-…)`, `calc(var(--spacing) * n)`, `var(--line-pixel)`, `var(--text-sm)`, `var(--radius-…)`. Doorzichtige kleuren gebruiken `color-mix()` met een token. Media queries staan in `em` (`40em`, `48em`, `64em` = de breakpoint-tokens), omdat media queries geen variabelen kunnen gebruiken.
  - **HTML:** `text-[#0f4c5c]` werd `text-primary`, `bg-[#e7f9f9]` werd `bg-page`, `tracking-[.2em]` werd `tracking-eyebrow`, enzovoort. De inline stijlen met kleurcodes (fotokader, toekomstkaart) staan nu als klassen in `style.css`.
  - **JavaScript:** het runner-level, de ontploffing van Mars en het zonnetje lezen hun kleuren uit de tokens.
- **Wat zichtbaar veranderde:** tekstgroottes en letterafstanden die tussen twee stappen van de schaal lagen, volgen nu de vaste schaal. Een paar teksten zijn 1 à 2 px groter of kleiner, bijvoorbeeld de beschrijving op een projectkaart (13 → 14 px). Verder is de site pixel voor pixel gecontroleerd tegen de vorige versie, op alle pagina's, overdag en 's nachts, op desktop en gsm.

## CV-pagina gelijk met het Canva-CV (2026-12-10)

De CV-pagina (`html/cv.html`) toont nu dezelfde informatie als het CV in Canva (en de PDF `images/CV_ArneVanGorp.pdf`).
- Rol: "Webdesigner". De introtekst is de tekst van het CV.
- Contact: website en LinkedIn erbij (LinkedIn-link dezelfde als in de footer).
- Educatie: de opleiding staat als titel ("Application development", "Mechanical engineering"), de school eronder, met de korte beschrijving uit het CV. `<cv-entry>` kreeg daarvoor een optioneel attribuut `desc` (klasse `.cv-item-desc`).
- Vaardigheden: JavaScript, C#, Python, Java, React, PHP, Angular (zoals op het CV; HTML & CSS en Rijbewijs B staan er niet meer).
- De aparte kaart "Talen" is weg. In haar plaats staat de kaart "Hobby's & talen" (`grid-area: hobby`) met twee tussenkopjes: Hobby's (Voetbal, Darts) en Talen (Nederlands: moedertaal, Engels: gevorderd, met `<cv-language>`). De blokjes die het niveau toonden zijn weg: het niveau staat er alleen nog in woorden.
- Contact staat nu onder de profielkaart met de knop "CV downloaden" (op desktop, tablet en gsm).

## Nieuwe sprites voor het personage en de astronaut (2026-12-23)

Het personage en de astronaut zijn volledig opnieuw getekend, met een nieuwer AI-model. De stijl is geïnspireerd op de trainers uit Pokémon Black en White; het personage is een eigen ontwerp. De volgorde van de frames staat in de tabel in "9. Bestaande assets en technische referenties".

- **Vloeiendere animaties:** rennen heeft 8 frames (was 6), in rust 8 (was 2), het voetbalschot 5 (was 2) en praten 6 (was 2). Springen en zich omdraaien hebben nu eigen frames.
- **De voeten volgen de grond:** het frame bij het rennen hangt af van de afgelegde afstand, niet van de tijd. Zo schuift hij niet over het gras.
- **De astronaut staat 's nachts overal** waar het personage staat (vroeger alleen op Home): ook op de tijdlijn, het CV, in de dialoog en in de 404-runner. Wissel je van thema, dan wisselt hij van pak. Zijn pak gebruikt grijsblauwe tinten naast het palet; die zijn goedgekeurd.
- **Eén component in de CSS:** `.pixel-char` in `css/style.css`, met `--s` voor de schaal, `is-idle` en `is-talking` voor de animaties en `is-loaded` om de sheet te laden. Alle maten zijn een veelvoud van `--spacing`. Dit vervangt de aparte regels voor de profielfoto, de tijdlijn, het CV en de dialoog.
- **De site wordt er niet trager van:**
  - alleen de sheet van het huidige thema wordt geladen, en pas als het personage nodig is;
  - de sheets zijn PNG's met een klein palet;
  - de animaties op het CV en in de dialoog stoppen nu ook buiten beeld (`JS/pages/env-pause.js`, met `data-env`);
  - de dialoog gebruikt CSS-animaties in plaats van een timer in JavaScript.
- **`?v=2` achter de bestandsnaam** zorgt dat een browser die de oude sheet nog bewaart, de nieuwe ophaalt. Verandert de indeling van de sheet nog eens, verhoog dan dit nummer in `css/style.css`, `JS/pages/hero-intro.js` en `JS/pages/runner.js`.
- Op het startscherm van de 404-runner stond het personage buiten beeld (het werd geplaatst voor de hoogte van het level bekend was). Dat is opgelost.
- Het kader op het CV is iets hoger (56 in plaats van 53 keer `--spacing`), zodat de astronaut kan zweven zonder de rand te raken.

## Taalfouten en jaartallen (2026-12-23)

- Taalfouten verbeterd in de teksten van Home en Over Mij. De inhoud en de toon bleven hetzelfde.
- De tijdlijn op Over Mij zegt nu "derde jaar", want ik zit intussen in het derde jaar.
- De copyright in de footer is 2027.
- Het beginjaar van Vito Hoogstraten is nu overal 2018 (op Home stond 2017).
- Opleidingen en jobs krijgen overal een hoofdletter per woord ("Application Development", "Mechanical Engineering", "Aldi Magazijn") op de CV-pagina. Het CV in Canva en de pdf zijn niet aangepast.
- De projecttitel is "KVV Rauw Sport Mol", met KVV in hoofdletters zoals in het logo.
