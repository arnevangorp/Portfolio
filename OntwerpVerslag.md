# Ontwerpverslag — Pixelportfolio Arne Van Gorp

**Live site:** [arnevangorp.sinners.be](https://arnevangorp.sinners.be/) · **Code:** [github.com/arnevangorp/Portfolio](https://github.com/arnevangorp/Portfolio)

---

## 1. Voor wie is mijn site, en wat moet die bezoeker kunnen doen?

**Bezoeker:** recruiters en IT-bedrijven die een student, stagiair of junior webdeveloper zoeken.

**Wat die bezoeker moet kunnen doen:**
- binnen enkele seconden zien wie ik ben en wat ik doe;
- mijn projecten bekijken, met per project de opdracht, de tools en de vaardigheden;
- mijn CV lezen of downloaden, en contact met me opnemen.

**Wat de site moet uitstralen:** wie ik écht ben als persoon. Ik ben altijd al gek geweest op pixelgames, vooral de Pokémon-games en de oude Mario Bros-games. Daarom ziet mijn portfolio eruit als een klein pixelspel. De opbouw van de levels is geïnspireerd op Mario, en mijn personage op de sprites van Pokémon Black en White op de Nintendo DS.

---

## 2. Welke richtingen verkende ik, en waarom koos ik deze?

Ik verkende drie richtingen. Hieronder staan ze naast elkaar, telkens de volledige homepagina.

![De drie richtingen naast elkaar: A pixelportfolio, B professioneel voetbal, C gewone site met pixelmodus](images/verslag/richtingen-naast-elkaar.png)

### A. Pixelportfolio (gekozen)
De hele site is een pixelwereld: land, zee en ruimte. Mijn eigen pixelpersonage trapt bijvoorbeeld een bal in een doel. Het idee om sprites van mezelf te gebruiken kwam van mij. Overdag is het land en zee, 's nachts wordt het de ruimte.

![Richting A: dagthema en nachtthema](images/verslag/richting-a-dag-en-nacht.png)

### B. Professioneel voetbal
Deze richting was professioneler, maar minder van mij. Ze ging alleen over voetbal, zonder pixelstijl. Er liepen geanimeerde gouden lijnen over het scherm, en de pagina moest aanvoelen als hout. Hout is een materiaal waar ik graag dingen mee maak.

![Richting B: het ontwerp van de professionele voetbalversie](images/verslag/2ndDesign.png)

*Het ontwerp van richting B. De header staat wat vreemd midden in het beeld: hij is sticky (hij blijft bovenaan staan als je scrolt), en dit is een screenshot van de volledige pagina. Daardoor is hij vastgelegd op de plek waar hij stond tijdens het scrollen.*

### C. Gewone site met een pixelmodus
Een gewone ("real life") versie van mijn portfolio, met een knop om naar een pixelmodus te wisselen. Elke modus had ook nog een dag- en een nachtversie.

![Richting C: links de gewone versie, rechts dezelfde pagina in pixelmodus](images/verslag/richting-c-gewoon-en-pixelmodus.png)

*De versie van 1 december: links de gewone versie, rechts de pixelmodus. Je wisselde met de knop "Pixelmodus" / "Normale modus" rechtsboven.*

### Waarom ik A koos
- **Herkenbaar:** richting A is het meest van mij. Je herkent de site zonder mijn naam, en dat past bij wat ik wil tonen: wie ik ben als persoon.
- **Professioneel genoeg:** het blijft een portfolio voor recruiters. Daarom zijn de navigatie, de knoppen, de projecten en het CV gewoon duidelijk, en is de lopende tekst goed leesbaar (zie vraag 3).
- **Waarom niet B:** B was veilig, maar zou van om het even wie kunnen zijn.
- **Waarom niet C:** C bood te veel opties tegelijk, met twee modi die elk ook een dag- en een nachtversie hadden (zie vraag 3).

---

## 3. Welke keuzes maakte ik zelf?

### Sprites die echt op mij lijken
In het begin maakte de AI de sprites heel blokkerig, waardoor het niet aanvoelde alsof ik het was. Ze gebruikte ook eerst de verkeerde referentie: de sprites van het algemene landschap in Pokémon Black en White, in plaats van de personages. Ik heb blijven bijsturen tot het personage op mij leek.

![Voor (links, eerste versie) en na (rechts, 30 november)](images/verslag/sprites-voor-na.png)

*Links de eerste versie (27 november), rechts de versie van 30 november. Alle tussenversies staan in `images/verslag/oude-sprites/`.*

### Animaties met referentiebeelden
De animaties van de sprites waren het tweede punt waar de AI tekortschoot. AI kan op dit moment nog niet sterk animaties maken van sprites. Daarom heb ik in de chat referentiebeelden en gifs toegevoegd, om de animaties zo goed mogelijk te krijgen.

### De sprites opnieuw gemaakt met een nieuwer model
Later kwam er een nieuwer AI-model uit (Claude Opus 5.6). Daarom heb ik mijn eigen personage opnieuw laten maken, met een referentiebeeld van de trainers uit Pokémon Black en White voor de stijl. Ik vroeg eerst een voorbeeld, en pas toen ik dat goed vond, kwamen de nieuwe sprites op de site. Vooral het lopen is vloeiender: 8 beelden in plaats van 6. De astronaut van het nachtthema heeft nu een echt ruimtepak, en je ziet hem 's nachts op elke pagina waar mijn personage staat.

![Voor (links) en na (rechts): boven mijn personage, onder de astronaut](images/verslag/sprites-nieuw-model.png)

*Links de sprites van voor het nieuwe model, rechts de sprites van nu (23 december). Boven het dagthema, onder het nachtthema.*

### Een leesbaar lettertype
In het begin stond alles in hetzelfde blokkerige pixellettertype als de titels, waardoor de gewone tekst moeilijk leesbaar was. Dat merkte ik vooral toen klasgenoten met dyslexie de site probeerden te lezen. Daarom gebruik ik nu Roboto voor de lopende tekst. Het pixellettertype (Pixelify Sans) blijft voor de titels, de navigatie en de knoppen.
![Voor (links): alles in Pixelify Sans. Na (rechts): Roboto voor de lopende tekst](images/verslag/lettertype-voor-na.png)

*Links de lopende tekst in het pixellettertype, zoals eerst. Rechts in Roboto, zoals nu. De titels blijven in Pixelify Sans.*

### Alleen nog de pixelmodus
Deze keuze had niet direct met AI te maken. Mijn portfolio had eerst een gewone ("real life") modus én een pixelmodus, allebei met een dag- en een nachtmodus. Daardoor was de pagina druk en waren er veel opties. Na feedback van klasgenoten en de leerkracht koos ik voor alleen de pixelmodus, met een dag- en een nachtthema.

---

## 4. Wat liep er mis, en hoe loste ik het op?

**De sprites maken duurde lang.** Het maken van de sprites was moeilijk: elke poging duurde lang, en het resultaat klopte vaak niet. Het heeft 5 à 6 prompts geduurd, van ongeveer 15 minuten elk, voor ik een eindresultaat had waar ik blij mee was. Ik heb het opgelost door telkens concreter bij te sturen, met referentiebeelden van hoe het moest.

**Een test met anderen.** Ik liet klasgenoten mijn site gebruiken. Klasgenoten met dyslexie konden de gewone tekst in het pixellettertype moeilijk lezen. Daarom wisselde ik voor de lopende tekst naar Roboto (zie vraag 3). De feedback van klasgenoten en de leerkracht dat de site te druk was met twee modi, leidde ertoe dat ik de gewone modus wegliet.

---

## Gebruikte (AI-)tools

| Tool | Waarvoor |
|---|---|
| Claude (Anthropic), onder meer Claude Opus 5.5 en 5.6 | richtingen verkennen, code schrijven en verbeteren, de pixel-sprites maken, de documentatie (CONTENT.md, AGENTS.md) |
| Visual Studio Code | code schrijven |
| Git en GitHub | versiebeheer en de repository |
| Tailwind CSS v4 | layout en het design system (tokens in `css/tokens.css`) |
| Google Fonts | de lettertypes Roboto en Pixelify Sans |

