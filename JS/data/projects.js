/*
 * PROJECT DATA — the only place where projects are defined.
 * Used by the Projects overview (pages/projects.js) and the project
 * detail page (pages/project.js, html/project.html?p=<id>).
 * The overview shows all projects in one grid, newest year first;
 * the year is shown on every card (no sections per school year).
 *
 *  id           : used in the URL of the detail page (lowercase, dashes, no spaces)
 *  year         : the year the project was made (e.g. 2026), shown on the card
 *  image        : path from the html/ folder, or null
 *  schoolProject: true  -> "Schoolproject" badge
 *  groepswerk   : true  -> "Groepswerk" | false -> "Solo"
 *  klant        : who gave the assignment (a client, or the school / a course);
 *                 shown under "Opdrachtgever" on the project page
 *  links        : optional { github: "...", demo: "..." } (only shown when present)
 */

window.PROJECTS = [
  {
    id: "royal-chess-federation",
    year: 2026,
    title: "Royal Chess Federation",
    shortDesc: "Een schaakprogramma dat leerkrachten helpt om makkelijker schaakles te geven.",
    fullDesc: "In dit programma volgen leerkrachten lessen die ze daarna aan hun leerlingen in de lagere school kunnen geven. Dankzij verschillende moeilijkheidsgraden is het programma ook geschikt voor leerkrachten in de hogere jaren van de lagere school.",
    klant: "Onze klant was de Royal Chess Federation zelf, de Belgische schaakfederatie. Met ons programma wil de federatie schaken bekender maken in België.",
    image: "../images/projects/chess.webp",
    schoolProject: true,
    groepswerk: true,
    tools: ["VS Code", "GitHub", "Trello", "Figma", "Neon"],
    hard: ["C#", "Angular", "CI/CD"],
    soft: ["Samenwerking", "Communicatie", "Agile / Scrum"]
  },
  {
    id: "spaceexplorer",
    year: 2026,
    title: "Space Explorer",
    shortDesc: "Een AR-omgeving in Flutter waarin we informatie over het zonnestelsel geven.",
    fullDesc: "In dit project hebben we een AR-omgeving gemaakt waarin je verschillende planeten van ons zonnestelsel kunt scannen en ermee kunt interageren. Zo leer je op een leuke manier meer over ons zonnestelsel.",
    klant: "Dit project maakten we op school voor een vak over AR en Flutter.",
    image: null,
    schoolProject: true,
    groepswerk: true,
    tools: ["Unity", "Flutter", "GitHub"],
    hard: ["C#", "Dart"],
    soft: ["Samenwerking", "Communicatie"]
  },
  {
    id: "feest-op-tafel",
    year: 2026,
    title: "Feest Op Tafel",
    shortDesc: "Een online webshop voor het dessertwinkeltje van een leerkracht, gebouwd in PHP.",
    fullDesc: "Als groep bouwden we voor een leerkracht een online webshop. De webshop bevat een productcatalogus, een winkelmandje en betaalfunctionaliteit. Je kunt er ook restjes bestellen en je inschrijven voor workshops.",
    klant: "Dit project maakten we op school voor een vak over PHP en MySQL.",
    image: "../images/projects/Feest.png",
    schoolProject: true,
    groepswerk: true,
    tools: ["PHP", "MySQL", "GitHub"],
    hard: ["PHP", "Authenticatie"],
    soft: ["Samenwerking", "Agile / Scrum", "Communicatie"]
  },
  {
    id: "kvv-rauw-sport-mol",
    year: 2025,
    title: "Kvv Rauw Sport Mol",
    shortDesc: "Voor dit project maakten we een prototype van een aanwezigheidssysteem.",
    fullDesc: "We maakten het prototype in Figma. Voordat we begonnen, tekenden we eerst een klassendiagram en een use-casediagram in StarUML.",
    klant: "Dit project maakten we op school, voor de hobby van een van onze leerkrachten.",
    image: "../images/projects/Mol.png",
    schoolProject: true,
    groepswerk: true,
    tools: ["Figma", "StarUML"],
    hard: ["StarUML"],
    soft: ["Samenwerking met klant", "Technische documentatie"]
  },
  {
    id: "mathquest",
    year: 2025,
    title: "MathQuest",
    shortDesc: "Een bordspel met een fysiek bord, waarbij een Orange Pi als dobbelsteen dient.",
    fullDesc: "In dit project hebben we een bordspel gemaakt met een fysiek bord, waarbij een Orange Pi als dobbelsteen dient. Het spel helpt kinderen om op een leuke en interactieve manier wiskunde te leren. We programmeerden de logica van het spel in Python, met Visual Studio Code als ontwikkelomgeving.",
    klant: "Met dit project toonden we wat we in het eerste jaar van de opleiding hebben geleerd. We stelden het voor aan leerkrachten van middelbare scholen, om te laten zien wat we gemaakt hebben en hoe interessant de opleiding kan zijn voor hun leerlingen.",
    image: "../images/projects/MathQuest.png",
    schoolProject: true,
    groepswerk: true,
    tools: ["Visual Studio Code", "Orange Pi"],
    hard: ["Python"],
    soft: ["Scrum- en sprintsamenwerking", "Nauwkeurigheid", "Creativiteit"]
  },
  {
    id: "bella-cucina-antwerp",
    year: 2025,
    title: "Bella Cucina Antwerp",
    shortDesc: "Een website voor een fictief Italiaans restaurant in Antwerpen, volledig gebouwd met HTML, CSS en JavaScript.",
    fullDesc: "Voor dit project maakte ik een website voor een Italiaans restaurant in Antwerpen. De website bevat een menukaart, een reservatieformulier en een contactpagina. Met JavaScript voegde ik interactieve elementen toe, zoals een diavoorstelling van gerechten en een dynamische menukaart.",
    klant: "Dit project maakte ik op school voor een vak over webdevelopment. Er was geen echte klant: de opdrachtgever was een fictief Italiaans restaurant in het centrum van Antwerpen.",
    image: null,
    schoolProject: true,
    groepswerk: false,
    tools: ["HTML", "CSS", "JavaScript", "VS Code", "GitHub", "Python"],
    hard: ["Responsive design", "Git basics"],
    soft: ["Creativiteit", "Zelfstandig werken", "Probleemoplossend denken"]
  },
];
