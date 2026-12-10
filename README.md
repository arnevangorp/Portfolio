# Arne Van Gorp — Pixel Portfolio

Welcome to my professional pixel portfolio. This project is made with HTML, CSS and JavaScript.

**Live website:** [arnevangorp.sinners.be](https://arnevangorp.sinners.be/)

I'm Arne Van Gorp, an Applied Computer Science student (Application Development) at Thomas More Geel. This portfolio shows who I am, what I studied, the projects I worked on and my CV, all in a pixel-art style with a few hidden extras along the way.

## Pages

| Page | File | What you find there |
|------|------|---------------------|
| Home | `index.html` | Introduction, my education and links to my projects and CV |
| Over Mij | `html/about.html` | My timeline (how I got here) and my hobbies |
| Projecten | `html/projects.html` | All my projects, newest year first |
| Project | `html/project.html?p=<id>` | One project in detail |
| CV | `html/cv.html` | My CV, with a PDF to download |
| 404 | `html/404.html` | For wrong links, with a small endless level to play |

## Features

- **Day and night theme:** by day the site is land and sea, at night it turns into space. The button in the header switches between them, and the site remembers your choice.
- **Pixel intro on the home page:** my pixel character scores a goal and turns into my photo. At night an astronaut misses the goal and blows up Mars.
- **Living scenery:** waves, fish, bubbles and an octopus that swims around in the deep water (and never through the text).
- **Timeline as a level:** on the about page my pixel character walks along the steps of my studies.
- **Project dialogue:** on every project page my character tells you about the project, in a game-style text box.
- **Endless runner on the 404 page:** jump over obstacles and hit the golden blocks for power-ups.
- **Responsive:** works on phone, tablet and desktop.
- **Accessible:** keyboard navigation, visible focus, and all animations stop when "reduce motion" is on.

## Built with

- HTML, CSS and vanilla JavaScript (no frameworks)
- [Tailwind CSS v4](https://tailwindcss.com/), built with the Tailwind CLI, plus my own CSS (`css/style.css` and `css/pixel.css`)
- A design system with tokens in one place: `css/tokens.css` (`@theme`): colours, typography, spacing, lines and radii
- Web Components (custom elements) for the parts that repeat across pages

## Project structure

```
index.html          Home page
html/               The other pages (about, projects, project, cv, 404)
css/
  tokens.css        Design tokens (@theme): the one place for colours, type, spacing
  tailwind.input.css  Tailwind input (imports the tokens)
  tailwind.css      Built Tailwind CSS (generated: do not edit)
  style.css         Layout, components, colours (day + night)
  pixel.css         The pixel-art look: sprites, scenery, space theme
  fonts.css         Roboto (local font files)
JS/
  components/       Reusable parts: header, footer, project card, education card,
                    timeline step, hobby band, CV items
  pages/            Scripts per page (intro, octopus, timeline, runner, ...)
  data/projects.js  All project data (one place to add or change a project)
  theme.js          Day/night switch
images/
  pixel/            All pixel art (character, scenery, planets, level tiles)
  projects/         Project images
  general/          My photos, hobby photos and the logo
  CV_ArneVanGorp.pdf
fonts/              Roboto font files (with licence)
favicon/            Browser and phone icons
MdFiles/            Project documentation (AGENTS.md, CONTENT.md, CONTEXT.md)
```

## Run it locally

Clone the repository and open `index.html` in your browser, or use a local server (for example the Live Server extension in VS Code). The built `css/tailwind.css` is in the repository, so the site works right away.

```bash
git clone <this repository>
cd Portfolio
```

After changing a token in `css/tokens.css` or a Tailwind class in the HTML or JS, rebuild the CSS (needs [Node.js](https://nodejs.org/)):

```bash
npm install          # once
npm run build:css    # build css/tailwind.css
npm run watch:css    # or: rebuild on every change while you work
```

An internet connection is needed for Google Fonts.

### Add a project

Add an object to `JS/data/projects.js` (title, year, description, tools, skills, image). The projects page and the project detail page pick it up automatically.

## Documentation

- `MdFiles/CONTENT.md`: the content plan (sitemap, goal and audience per section, what is missing, sources)
- `MdFiles/AGENTS.md`: how to work on this site
- `MdFiles/CONTEXT.md`: design decisions and the history of changes

## Credits

- Fonts: [Roboto](https://fonts.google.com/specimen/Roboto) and [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) (SIL Open Font License)
- CV icons: [Heroicons](https://heroicons.com/) (MIT)
- Pixel art: made by me with the help of AI (Claude)
- Project logos belong to their owners (Royal Belgian Chess Federation, Feest Op Tafel, KVV Rauw Sport Mol)

## Contact

- Website: [arnevangorp.sinners.be](https://arnevangorp.sinners.be/)
- LinkedIn: [Arne Van Gorp](https://www.linkedin.com/in/arne-van-gorp-a9a252331/)
- GitHub: [arnevangorp](https://github.com/arnevangorp)

© Arne Van Gorp
