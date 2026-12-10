# CONTENT.md — Persoonlijk portfolio

Dit is het inhoudsplan van mijn portfolio: wat er op de site staat, voor wie, en in welke volgorde.
Elke sectie heeft:
- een doel;
- voor wie ze is;
- een kernboodschap;
- inhoud;
- de actie voor de bezoeker.

De volgorde volgt wat de bezoeker eerst nodig heeft.
Pas dit bestand aan als de structuur verandert, niet bij elke tekstwijziging.
De teksten zelf staan op de site: in de HTML-pagina's, en voor de projecten in `JS/data/projects.js`.

## 0. Overzicht

**Wie ik ben:** Arne Van Gorp, student Toegepaste Informatica (Application Development) aan Thomas More Geel, webdesigner en IT-student.

**Doelgroep:**
- **Hoofddoelgroep:** recruiters en IT-bedrijven die een student, stagiair of junior webdeveloper zoeken.
- **Ook:** leerkrachten, en klanten die een website willen.

**Kernboodschap van de hele site:** ik bouw volledige webervaringen, van backend-logica tot een verzorgde frontend. Ik werk goed in team voor echte klanten. En ik ben meer dan code: voetbal, FC Barcelona, games en Pokémon-kaarten horen bij wie ik ben.

**Vorm:** één pixel-art-versie van de site, met een dagthema (land en zee) en een nachtthema (de ruimte). Beide tonen dezelfde inhoud.

## 1. Sitemap en volgorde

| # | Pagina | Bestand | Waarom op deze plek |
|---|--------|---------|---------------------|
| 1 | Home | `index.html` | Eerste indruk: binnen 5 seconden weten wie ik ben en wat ik doe. Daarna mijn opleiding, en twee knoppen die meteen naar het bewijs gaan: de projecten en het CV. |
| 2 | Over Mij | `html/about.html` | Na "wat ik doe" komt "wie ik ben": hoe ik hier geraakt ben (tijdlijn) en mijn hobby's. Zo staat er een persoon achter de projecten en het CV. |
| 3 | Projecten | `html/projects.html` | Het bewijs van wat ik kan. Komt na Over Mij, zodat de bezoeker al weet wie ze gemaakt heeft. |
| 3a | Projectpagina | `html/project.html?p=<id>` | Eén project in detail, geopend vanuit het overzicht. Niet in het menu. |
| 4 | CV | `html/cv.html` | Laatste in het menu: alles op één plek, met een pdf om te downloaden, voor een recruiter die klaar is om te beslissen. |
| — | 404 | `html/404.html` | Vangt foute links op en stuurt de bezoeker terug naar huis (met een klein spelletje). |

De navigatie (header) en de footer staan op elke pagina.

## 2. Home

### 2.1 Introductie (hero)
- **Doel:** de bezoeker weet binnen 5 seconden wie ik ben en wat ik doe.
- **Voor wie:** elke bezoeker, vooral een recruiter die de site voor het eerst ziet.
- **Kernboodschap:** "Ik ben Arne, een IT-student die webapplicaties bouwt, van backend tot frontend. Een klant tevreden maken is voor mij het belangrijkste."
- **Inhoud:**
  - naam;
  - rol (Webdesigner & IT-student);
  - korte introductie;
  - profielfoto (klik erop om te wisselen met mijn pixelpersonage);
  - korte intro-animatie.
- **Actie:** naar mijn projecten of CV gaan (via het menu of de knoppen verderop), of op mijn foto klikken om mijn pixelpersonage te zien.

### 2.2 Opleiding (Mijn Opleiding)
- **Doel:** mijn opleiding tonen.
- **Voor wie:** recruiters die mijn niveau en richting willen kennen.
- **Kernboodschap:** ik kom van een technische middelbare school en koos met volle overtuiging voor IT.
- **Inhoud:** twee kaarten, één per school (de middelbare school en mijn huidige bachelor). Elke kaart heeft een periode, de school, de opleiding en een korte tekst.
- **Actie:** verder scrollen naar de knoppen naar de projecten en het CV.

### 2.3 Projecten en CV
- **Doel:** de bezoeker doorsturen naar het bewijs.
- **Voor wie:** bezoekers die mijn werk willen zien.
- **Kernboodschap:** benieuwd? Hier zie je wat ik gemaakt heb en wie ik ben op papier.
- **Inhoud:** een titel, een korte tekst, en de knoppen "Bekijk mijn projecten" en "Bekijk mijn CV".
- **Actie:** de projecten of het CV openen.

## 3. Over Mij

### 3.1 Introductie
- **Doel:** tonen dat er een persoon achter de code zit.
- **Voor wie:** recruiters en teams die willen weten of ik bij hen pas.
- **Kernboodschap:** "Meer dan alleen code": ik koos deze studie uit echte interesse in websites en webapplicaties.
- **Actie:** verder lezen in de tijdlijn.

### 3.2 Tijdlijn (Mijn Parcours)
- **Doel:** tonen hoe ik hier geraakt ben, in chronologische volgorde.
- **Voor wie:** recruiters die mijn keuzes willen begrijpen.
- **Kernboodschap:** ik ben van mechanica naar IT overgestapt omdat IT mijn passie is, en ik weet wat ik wil voor de toekomst.
- **Inhoud:** de stappen van mijn studies in chronologische volgorde, elk met een periode, een titel en een korte tekst. De laatste stap gaat over mijn toekomst en is uitgelicht.
- **Actie:** door de stappen gaan (op een gsm met "Vorige" en "Volgende").

### 3.3 Hobby's (Mijn vrije tijd)
- **Doel:** mijn persoonlijkheid tonen.
- **Voor wie:** iedereen. Voor een team is het een reden om me te leren kennen.
- **Kernboodschap:** ik ben sportief, trouw aan mijn club en creatief.
- **Inhoud:** vier banden, elk met een foto en een korte tekst:
  - Voetbal;
  - FC Barcelona;
  - Persoonlijk Leven (gamen);
  - Verzamelen (Pokémon-kaarten), met een link naar mijn Collectr-profiel.
- **Actie:** mijn hobby's ontdekken en mijn Pokémon-collectie openen op Collectr.

## 4. Projecten

### 4.1 Overzicht
- **Doel:** mijn technische vaardigheden bewijzen met echte projecten.
- **Voor wie:** recruiters en IT-bedrijven.
- **Kernboodschap:** ik heb al in team aan echte opdrachten gewerkt, soms voor een echte klant, met veel verschillende technologieën.
- **Inhoud:** één raster met alle projecten, het nieuwste jaar eerst (niet opgesplitst per schooljaar). Elke projectkaart heeft:
  - een afbeelding;
  - het jaar;
  - badges (Schoolproject, Groepswerk of Solo);
  - een titel;
  - een korte beschrijving;
  - een paar tools en vaardigheden;
  - een link naar de projectpagina.
- **Filter:** boven het raster filter je op jaar en op soort (groepswerk of solo). Vindt de filter niets, dan zie je een melding met de knop "Wis de filters". Laden de projecten niet, dan zie je een foutmelding met de knop "Herlaad de pagina".
- **Actie:** filteren en een project openen.

### 4.2 Projectpagina
- **Doel:** tonen wat het project was, voor wie, en wat ik geleerd heb.
- **Voor wie:** een recruiter die dieper op één project wil ingaan.
- **Kernboodschap:** dit is de opdracht, de opdrachtgever, en de tools en vaardigheden erachter.
- **Inhoud:**
  - een link "← Alle projecten" terug naar het overzicht;
  - afbeelding, badges, jaar, titel en korte beschrijving;
  - een korte dialoog met mijn pixelpersonage over het project;
  - Opdrachtgever en Over het project;
  - Tools, Hard skills en Soft skills.
- **Velden per project** (ingevuld in `JS/data/projects.js`):
  - titel en jaar;
  - schoolproject ja of nee;
  - groepswerk of solo;
  - korte beschrijving en beschrijving;
  - opdrachtgever;
  - tools, hard skills en soft skills;
  - afbeelding;
  - links (GitHub of live demo, als die er zijn).
- **Huidige projecten:** Royal Chess Federation, Space Explorer, Feest Op Tafel, Kvv Rauw Sport Mol, MathQuest en Bella Cucina Antwerp.
- **Actie:** over het project lezen, de GitHub of live demo openen als die er is, of teruggaan naar alle projecten.

## 5. CV
- **Doel:** een volledig professioneel profiel op één plek.
- **Voor wie:** recruiters die willen beslissen of contact met me willen opnemen.
- **Kernboodschap:** alles wat een recruiter nodig heeft: opleiding, werk, vaardigheden, talen, en hoe je me bereikt.
- **Inhoud:**
  - profiel (naam, rol, korte intro) en de knop om het CV te downloaden (`images/CV_ArneVanGorp.pdf`);
  - contact (telefoon, e-mail, woonplaats, website, LinkedIn);
  - educatie (opleiding, school, korte beschrijving);
  - studentenwerk;
  - vaardigheden en soft skills;
  - hobby's en talen (elke taal met haar niveau).
- **Actie:** mijn CV als pdf downloaden, of me bellen of mailen.

## 6. Navigatie (header)
- **Doel:** elke belangrijke pagina binnen één klik.
- **Inhoud:**
  - logo en naam (link naar Home);
  - Home, Over Mij, Projecten en CV;
  - de knop voor dag en nacht.
- Op een gsm staan de links in een zijmenu.
- **Actie:** naar een andere pagina gaan, of wisselen tussen dag en nacht.

## 7. Footer
- **Doel:** bezoekers laten zien waar ze me op sociale media vinden.
- **Inhoud:**
  - naam en rol (IT-student & Webontwikkelaar);
  - links naar Instagram, Facebook, LinkedIn en GitHub;
  - een copyrightregel.
- **Actie:** een van mijn profielen op sociale media openen.

## 8. 404-pagina
- **Doel:** een foute link is geen doodlopende weg.
- **Kernboodschap:** deze pagina bestaat niet, maar je kunt terug naar huis gaan of spelen.
- **Inhoud:**
  - "404", een korte boodschap en de knop "Terug naar huis";
  - een optioneel, eindeloos level (Level 4-0-4) met start, game over, score en "Opnieuw".
- **Actie:** terug naar huis gaan of het level spelen.

## 9. Nog ontbrekend

| Wat | Waar | Van wie |
|-----|------|---------|
| Afbeelding of screenshot van Space Explorer | Projecten | Ikzelf / mijn projectgroep |
| Afbeelding of screenshot van Bella Cucina Antwerp | Projecten | Ikzelf (soloproject) |
| GitHub-links en live demo's per project (waar ze bestaan) | Projectpagina | Ikzelf / de projectgroepen |
| Mijn eigen bijdrage per groepsproject | Projectpagina | Ikzelf |
| Nakijken: kloppen de introductietekst, de tijdlijn en de toekomststap nog? | Home, Over Mij | Ikzelf |
| Rechtzetten: het beginjaar van Vito Hoogstraten is 2017 op Home, maar 2018 op Over Mij en in het CV | Home, Over Mij, CV | Ikzelf |
| Nakijken: de links naar sociale media en het jaartal in de copyright van de footer (nu 2025) | Footer | Ikzelf |
| Nakijken: komt de CV-pdf overeen met de CV-pagina? | CV | Ikzelf |

## 10. Bronnen

Beelden en teksten die ik niet zelf maakte, en waar ze vandaan komen.

| Wat | Waar op de site | Bron |
|-----|-----------------|------|
| Lettertype **Roboto** | Lopende tekst | Google Fonts, SIL Open Font License (bestanden in `fonts/roboto/`, licentie in `OFL.txt`) |
| Lettertype **Pixelify Sans** | Titels, navigatie, knoppen | Google Fonts, SIL Open Font License |
| Logo van de **Koninklijke Belgische Schaakbond** (KBSB / FRBE / KSB) | Projectbeeld `images/projects/chess.webp` | De schaakbond (onze klant); gebruikt om het project te tonen |
| Logo van **Feest Op Tafel** | Projectbeeld `images/projects/Feest.png` | De zaak van onze leerkracht (de klant) |
| Logo van **KVV Rauw Sport Mol** | Projectbeeld `images/projects/Mol.png` | De voetbalclub; gebruikt om het project te tonen |
| Afbeelding van **MathQuest** | `images/projects/MathQuest.png` | Arne Van Gorp (ons project) |
| Clubembleem van **FC Barcelona** (op mijn shirt in de foto) | Hobbyfoto `images/general/barca.webp` | Embleem: merk van FC Barcelona. Foto: Arne Van Gorp |
| **Pokémon-kaart Aegislash** | Hobbyfoto `images/general/aegislash.webp` | Illustratie op de kaart © Nintendo / Creatures / GAME FREAK / The Pokémon Company. Foto: Arne Van Gorp |
| Andere foto's (`me.webp`, `sport.webp`, `fun.webp`) | Home, Over Mij | Arne Van Gorp |
| Iconen van sociale media (Instagram, Facebook, LinkedIn, GitHub) | Footer | Logo's (merken) van die bedrijven, als SVG in `JS/components/site-footer.js` |
| Iconen op het CV (telefoon, mail, plaats, downloaden) | CV | Heroicons (MIT-licentie) |
| Pixel art: personage, astronaut, bal, doel, decor, planeten, octopus, levelblokken (`images/pixel/`) | Hele site | Arne Van Gorp, gemaakt met hulp van AI (Claude) |
| Logo "AVG" (`favicon/favicon.svg`, `images/general/logo*.png`) | Header, browsertabblad | Arne Van Gorp |
| Collectr | Link bij Verzamelen | Externe site, mijn eigen collectieprofiel |
| Alle teksten | Hele site | Arne Van Gorp |

## 11. Inhoudsregels
- Gebruik alleen inhoud die klopt en nagekeken is. Verzin geen persoonlijke informatie, diploma's, projecten, links of technologieën.
- Zet ontbrekende inhoud in §9 in plaats van ze op te vullen met voorlopige tekst.
- Zet elk extern beeld en elke externe tekst in §10, met de bron erbij.
