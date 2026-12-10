# AGENTS.md — Pixelportfolio Arne Van Gorp

Dit bestand beschrijft hoe er aan deze site gewerkt wordt, door mij of door een AI-tool.
Volg deze regels bij elke opdracht. Waarden die al in de code staan (kleuren, maten, lettertypes)
worden hier niet herhaald: dit bestand verwijst ernaar.

## 1. Het project

- Mijn persoonlijke portfolio als student Toegepaste Informatica (Application Development) aan Thomas More Geel.
- Een statische site in **HTML, CSS en vanilla JavaScript**, met **Tailwind CSS v4**. Tailwind wordt met de CLI gebouwd tot `css/tailwind.css` (zie §3).
- De hele site is **pixel art**, met een **dagthema** (land en zee) en een **nachtthema** (de ruimte).
- Doelgroep: recruiters en IT-bedrijven. De site moet professioneel blijven, en mijn hobby's geven hem persoonlijkheid.
- De live site staat op https://arnevangorp.sinners.be/, in een submap op de server.

## 2. Lees eerst

1. `MdFiles/CONTENT.md`: wat er op de site staat, voor wie, en wat er nog ontbreekt. Dit is de bron voor alle inhoud.
2. `MdFiles/CONTEXT.md`: de ontwerpbeslissingen en alle wijzigingen tot nu toe.
3. De bestanden die je gaat aanpassen.

Spreken de instructies elkaar tegen, vraag het dan voor je begint.
Pas dit bestand niet aan zonder mijn toestemming.
In CONTEXT.md voeg je nieuwe stukken toe: bestaande stukken overschrijf je niet zonder mijn toestemming.

## 3. Techniek

- Gebruik HTML, CSS en vanilla JavaScript. Gebruik geen frameworks, zoals React, Vue of Angular.
- Tailwind CSS (v4) zorgt voor layout en spacing. Het is geen CDN-script meer: de pagina's laden het gebouwde `css/tailwind.css`.
  - Na een wijziging aan `css/tokens.css` of aan Tailwind-klassen in de HTML of JS: `npm run build:css` (eenmalig `npm install`), of `npm run watch:css` tijdens het werken. Commit het gebouwde `css/tailwind.css` mee, want de server bouwt niets.
  - `css/style.css` en `css/pixel.css` zijn gewone CSS: daarvoor is geen build nodig.
- Wat Tailwind niet kan, staat in eigen CSS: `css/style.css` voor layout, componenten en de kleuren van dag en nacht, en `css/pixel.css` voor de pixellook. Er is veel eigen CSS door die pixellook (sprites, getrapte randen, vierkante kaders, texturen, decor voor dag en nacht). Dat is normaal voor dit project. Zet die CSS dus niet om naar Tailwind.
- Houd het project licht: voeg geen libraries of afhankelijkheden toe zonder toestemming (zie §12).

## 4. Schrijfstijl

- **De teksten op de site zijn in het Nederlands.** Code-commentaar is in het Engels.
- **Ik schrijf in de ik-vorm** en spreek de bezoeker aan met "je". De toon is persoonlijk, maar professioneel.
- **Knopteksten beginnen met een werkwoord**, bijvoorbeeld "Bekijk mijn projecten" en "Bekijk mijn CV".
- **Houd het kort:** een korte projectbeschrijving is één zin, en een kaarttekst heeft maximaal 3 zinnen.
- **Verzin niets over mij:** geen ervaring, vaardigheden, projecten, links, data of hobby's. Ontbreekt er iets, zet het dan in de lijst "Nog ontbrekend" van CONTENT.md.
- **De teksten staan in de pagina's**, en voor projecten in `JS/data/projects.js`. Ze horen niet in de .md-bestanden.

## 5. Design system: waar het staat

| Wat | Waar |
|-----|------|
| **Alle tokens**: kleuren (dag en nacht), lettertypes, tekstgroottes, letterafstand, spacing, lijndiktes, radii, breakpoints | `css/tokens.css`, in `@theme static` (de enige plek met waarden) |
| Tokens die meeschalen met het scherm (`--px`, `--header-h`, `--hit`) | `css/tokens.css`, onder het `@theme`-blok |
| Tailwind-input (importeert de tokens) en het gebouwde resultaat | `css/tailwind.input.css` → `css/tailwind.css` |
| Componenten en kleuren per thema | `css/style.css` |
| Pixellook: sprites, decor, ruimte, vierkante vormen | `css/pixel.css` (laadt na `style.css`) |
| Lettertypes | Pixelify Sans (`--font-pixel`) voor titels, navigatie en knoppen; Roboto (`--font-text`) voor de lopende tekst (`css/fonts.css`) |
| Pixel art (PNG) | `images/pixel/` |

**Welke token wanneer:**
- **Kleuren** met een rol, niet met de kleur in de naam:
  - `--color-primary`: titels, knoppen en footer;
  - `--color-text`: lopende tekst;
  - `--color-page`: achtergrond;
  - `--color-surface`: kaarten;
  - `--color-accent`: goud;
  - `--color-highlight`: licht blauwgroen;
  - `--color-night-*`: het nachtthema.
- **Spacing:** altijd een veelvoud van `--spacing` (4 px). In CSS: `calc(var(--spacing) * 6)`. In de HTML: `p-6`, `gap-4`.
- **Tekstgroottes:** `--text-xs` tot `--text-8xl` (in HTML: `text-sm` …), en letterafstand `--tracking-*`.
- **Lijndiktes:** `--line-hair` (1px), `--line-thin`, `--line-pixel` (de pixelomlijning van 3px) en `--line-thick`.
- **In de HTML** gebruik je de Tailwind-klassen van de tokens (`text-primary`, `bg-page`, `border-border`, `tracking-eyebrow`, `rounded-photo`), nooit een kleurcode of `[…px]` tussen haakjes.
- **In JavaScript** (canvas) lees je een kleur uit de tokens: `getComputedStyle(document.documentElement).getPropertyValue('--color-accent')`.
- **Media queries** kunnen geen variabelen gebruiken. Daarom staan ze in `em` en volgen ze de breakpoint-tokens: `40em` = sm, `48em` = md, `64em` = lg.

## 6. Ontwerpregels

- **Hoeken:** knoppen, kaarten, kaders en afbeeldingen hebben vierkante hoeken (`border-radius: 0`). Afgeronde hoeken worden niet gebruikt.
- **Geen losse waarden:** geen kleurcode, `px` of `rem` buiten `css/tokens.css`, ook niet in de HTML (geen `text-[#…]` of `p-[…px]`) of in inline `style`. Controleer met een zoekactie naar `#`, `px` en `rem` buiten het tokenbestand. Mag niet: `color: #0f4c5c` of `padding: 12px`. Wel: `color: var(--color-primary)` en `padding: calc(var(--spacing) * 3)`.
- **Kleuren:** gebruik alleen de kleuren uit `css/tokens.css`. Een lichtere of donkerdere versie van een bestaande kleur mag, als nieuwe token met een rol in de naam. Een nieuwe tint (bijvoorbeeld geel, als dat niet in het palet zit) vraagt eerst toestemming, met de HEX-waarde en de reden.
- **Gradients:** alleen van een kleur naar transparant of naar de achtergrondkleur, als een uitvloeier (zoals het gouden lijntje onder een titel). Nooit een gradient tussen twee verschillende kleuren.
- **Dag en nacht:** elk nieuw element werkt in beide thema's. Voeg een nachtregel toe (`html[data-theme="dark"] …`) als de dagkleur niet werkt op een donkere achtergrond.
- **Pixel art:**
  - Nieuwe pixel art volgt de stijl van de bestaande sprites: de donkere omlijning `--color-outline`, platte kleuren uit het palet, en geen anti-aliasing.
  - Toon ze met `image-rendering: pixelated` en geef de maat in `--px`.
- **Variatie:** de site bestaat niet uit één achtergrondkleur. Wissel af met het decor van de secties: gras, water, zee en ruimte.
- **Doel:** geef elk element een duidelijk doel. Voeg geen decoratieve badges, labels, sectienummers of gebogen tekst toe zonder dat ik erom vraag.
- **Iconen:**
  - Gebruik alleen iconen die iets toevoegen, en geen emoji als vervanging voor een icoon.
  - Vraag toestemming voor een nieuw icoon: zeg welk icoon, waar het komt, uit welke set het komt, en waarom.

## 7. UI-principes (controleerbaar)

- **Contrast:**
  - Lopende tekst heeft minstens **4,5:1** contrast met de achtergrond.
  - Grote tekst (vanaf 24px, of vanaf 18,66px in het vet), knoppen, iconen en belangrijke grafische elementen hebben minstens **3:1**.
- **Klikzone:** elke knop en elke losse link heeft een klikzone van minstens **44 × 44 px** (eis van de opdracht). Links die midden in een zin staan, tellen niet mee. Is het element zichtbaar kleiner, maak het dan niet groter: voeg de selector toe aan het blok "CLICK ZONES" in `css/style.css`, dat een onzichtbare `::before` van 44 × 44 px (de token `--hit`) rond het element legt. Laat de klikzones van elementen naast elkaar niet overlappen.
- **Toetsenbord:** alles werkt met het toetsenbord en de focus is altijd zichtbaar.
- **Kleur:** informatie hangt nooit alleen van kleur af.
- **Muis en aanraken:** niets werkt alleen met hover of met een muis. Op een aanraakscherm moet alles ook werken.
- **HTML:** gebruik semantische HTML, één `h1` per pagina, en titels in logische volgorde.
- **Alt-tekst:** inhoudelijke afbeeldingen hebben een alt-tekst. Decoratieve afbeeldingen krijgen `alt=""` of `aria-hidden="true"`.

## 8. Componenten bouwen

Onderdelen die terugkomen, zijn custom elements in `JS/components/`, met één bestand per component.
Deze bestaan al: `site-header`, `site-footer`, `project-card`, `edu-card`, `timeline-step`, `hobby-band`, `cv-entry` en `cv-language`.

1. Kijk eerst of een bestaand component het al kan.
2. Maak `JS/components/<naam>.js` aan, met een klasse die `HTMLElement` uitbreidt, in een IIFE, en registreer ze met `customElements.define('<naam>', …)`.
3. De inhoud komt binnen via attributen en via de tekst tussen de tags. Escape de attributen voor je ze in HTML zet.
4. Een inhoudscomponent vervangt zichzelf door zijn HTML (`this.replaceWith(...)`), zodat de CSS en de paginascripts gewone HTML zien. De header en de footer tekenen zich binnen in zichzelf.
5. Begin het bestand met commentaar dat toont hoe je de tag gebruikt en wat elk attribuut doet.
6. Laad het script met `defer` in de `<head>`, vóór de paginascripts die zijn HTML gebruiken. Voeg de tag toe aan de `:not(:defined)`-regel in `css/style.css`.
7. Bestanden die het component zelf laadt, zoek je relatief tegenover het script (`new URL('../../…', document.currentScript.src)`), niet tegenover de pagina.

## 9. Bestanden en mappen

- **Pagina's:** `index.html` staat in de hoofdmap, de andere pagina's staan in `html/`.
- **Paden:** altijd relatief, bijvoorbeeld `../css/…` vanuit `html/`, omdat de site in een submap op Sinners staat.
- **Beelden:**
  - pixel art in `images/pixel/`;
  - projectbeelden in `images/projects/`;
  - mijn foto's en het logo in `images/general/`;
  - de iconen voor de browser in `favicon/`.
  - Foto's zijn WebP, pixel art is PNG.
- **Projecten:** voeg een project alleen toe of pas het alleen aan in `JS/data/projects.js`. De projectenpagina en de projectpagina lezen daaruit.
- **Paginascripts:** één script per functie in `JS/pages/`.
- **De .md-bestanden** staan in `MdFiles/`.
- **Opruimen:** verwijder code en bestanden die niet meer gebruikt worden, nadat je hebt gecontroleerd dat niets er nog naar verwijst. Herstructureer het project niet zonder reden.

## 10. Animaties en easter eggs

- **Doel:** animaties maken de site levendig, maar mogen niet afleiden. Animeer niet elk element.
- **Techniek:**
  - Gebruik liefst CSS-animaties, en JavaScript alleen voor complexere dingen.
  - Gebruik geen externe animatielibraries.
- **Minder beweging:** elke animatie respecteert `prefers-reduced-motion`. Dan beweegt er niets, maar blijft alle inhoud zichtbaar.
- **Buiten beeld:** animaties stoppen als ze buiten beeld zijn (zie `JS/pages/env-pause.js`).
- **Easter eggs** zijn optioneel, zoals het zwarte gat, het runner-level op de 404-pagina en het klikken op mijn foto.
  - Ze blokkeren nooit inhoud of navigatie.
  - Ze maken de site niet traag.
  - Ze breken de layout op mobiel niet.

## 11. Responsive en performance

- **Mobile first:**
  - Test op **320, 390, 768, 1024 en 1440 px**.
  - Er mag nergens horizontaal gescrold worden.
  - Pas de layout aan per schermgrootte: verklein niet gewoon de desktopversie.
- **Afbeeldingen:**
  - Geef afbeeldingen een `width` en een `height`, zodat de pagina niet verspringt.
  - Laad afbeeldingen onder de vouw met `loading="lazy"`.
  - Houd bestanden klein: WebP voor foto's.
- **Netwerk:** vermijd onnodige requests en zware JavaScript.

## 12. Eerst toestemming vragen

Vraag het eerst voor je:
- een nieuwe tint toevoegt (zie §6);
- een nieuw icoon, lettertype of nieuwe library toevoegt;
- een externe afbeelding of tekst toevoegt (vermeld bron en licentie, en zet ze in de lijst "Bronnen" van CONTENT.md);
- bestaande functies weghaalt;
- de structuur van het project grondig verandert, of een groot nieuw ontwerpelement toevoegt dat niet gevraagd is.

Kopieer nooit een andere website, broncode, artwork of huisstijl. Gebruik inspiratie alleen als vertrekpunt voor een eigen ontwerp.

Voor gewone beslissingen binnen deze regels vraag je niets: doe het gewoon.

## 13. Werkwijze

**Tijdens het werk**
- Pas alleen aan wat gevraagd is: geen refactoring van niet-gerelateerde delen.
- Breek niets wat werkt.

**Voor je zegt dat het klaar is**
1. Controleer de schermbreedtes uit §11, in het dagthema en in het nachtthema.
2. Controleer dat er geen fouten in de console staan en dat alle bestanden laden.
3. Controleer contrast, klikdoelen en toetsenbord volgens §7.
4. Controleer dat de bestaande functies nog werken.
5. Voeg in CONTEXT.md een kort stuk toe over wat er veranderd is en waarom. Zet alleen dingen die gebouwd zijn als "gedaan", geen ideeën.
6. Vat samen wat je deed, en noem wat nog niet werkt of niet getest is.

Zeg nooit dat iets getest is als dat niet zo is.
