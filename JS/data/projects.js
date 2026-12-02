/*
 * PROJECT DATA — the only place where projects are defined.
 * Used by the Projects overview (pages/projects.js) and the project
 * detail page (pages/project.js, html/project.html?p=<id>).
 *
 *  id           : used in the URL of the detail page
 *  image        : path from the html/ folder, or null
 *  schoolProject: true  -> "Schoolproject" badge
 *  groepswerk   : true  -> "Groepswerk" | false -> "Solo"
 *  links        : optional { github: "...", demo: "..." } (only shown when present)
 */
window.PROJECTS = [
      {
        id: "feest-op-tafel",
        year: 2,
        title: "Feest Op Tafel",
        shortDesc: " Eeen online Webshov voor een een dessertenwinkeltje van een leerkracht. gebouwd in PHP.",
        fullDesc: "Als groep hebben we samen moeten werken om voor de leerkracht een online webshop te bouwen. deze online webshop bevat een productcatalogus, winkelwagen en betalingsfunctionaliteit. Er kunnen ook restjes besteld worden en ingeschreven worden voor workshops",
        image: "../images/Feest.png",
        schoolProject: true,
        groepswerk: true,
        tools: ["PHP", "MySQL", "GitHub"],
        hard: ["PHP","Authenticatie"],
        soft: ["Samenwerking", "Agile / Scrum", "Communicatie"]
      },
      {
        id: "kvv-rauw-sport-mol",
        year: 2,
        title: "Kvv Rauw Sport Mol",
        shortDesc: "Voor dit project hebben we een protoype moeten maken voor een aanwezigheidssysteem.",
        fullDesc: "Voor dit project hebben we het prototype moeten maken in Figma, maar voordat we begonnen, hebben we eerst in StarUML een klassediagram en een usecasediagram moeten maken.",
        image: "../images/Mol.png",
        schoolProject: true,
        groepswerk: true,
        tools: ["Figma", "StarUML"],
        hard: ["StarUML"],
        soft: ["Samenwerking met klant", "Technische documentatie"]
      },
      
      {
        id: "mathquest",
        year: 1,
title: "MathQuest",
shortDesc: "Een bordspel waarbij een Orange Pi wordt gebruikt als dobbelsteen en een fysiek bord",
fullDesc: "In dit project hebben we een bordspel gemaakt waarbij een Orange Pi wordt gebruikt als dobbelsteen en een fysiek bord. Het spel is ontworpen om kinderen te helpen bij het leren van wiskunde op een leuke en interactieve manier. We hebben Python gebruikt om de logica van het spel te programmeren en Visual Studio Code als onze ontwikkelomgeving.",
image: "../images/MathQuest.png",
schoolProject: true,
groepswerk: true,
tools: ["Visual Studio Code", "Orange Pi"],
hard: ["Python"],
soft: ["Scrum- en sprint samenwerking", "Nauwkeurigheid", "Creativiteit"]
      },
      {
        id: "bella-cucina-antwerp",
        year: 1,
        title: "bella-cucina-antwerp",
        shortDesc: "een online pagina voor een fictief Italiaans restaurant in Antwerpen, volledig gebouwd met HTML, CSS en JavaScript.",
        fullDesc: "Voor dit project heb ik een website gemaakt voor een Italiaans restaurant in Antwerpen. De website bevatte een menukaart, een reserveringsformulier en een contactpagina. Ik heb ook JavaScript gebruikt om interactieve elementen toe te voegen, zoals een diavoorstelling van gerechten en een dynamische menukaart.",
        image: null,
        schoolProject: true,
        groepswerk: false,
        tools: ["HTML", "CSS", "JavaScript", "VS Code", "GitHub", "Python"],
        hard: ["Responsive design", "Git basics"],
        soft: ["Creativiteit", "Zelfstandig werken", "Probleemoplossend denken"]
      },
      
    ];
