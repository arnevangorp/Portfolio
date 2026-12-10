## Related Documentation

- AGENTS.md: Development rules and AI instructions.
- CONTENT.md: Sitemap, content structure and actual website content.
- CONTEXT.md: Project vision, visual design, functionality
  and implementation requirements.

Always follow AGENTS.md and use CONTENT.md as the
source of truth for website content.

# CONTEXT.md — Personal Portfolio

## Project Overview

This project is my personal portfolio as an Applied Computer
Science student.

The website uses light blue colours inspired by the visual
identity of my CV.

This is the final version of my portfolio before publishing
it online through Combell or Sinners. Hosting and deployment
are currently outside the scope of this project.

The portfolio is based on an existing project from last year.
The goal is to improve the existing website and give it more
personality by incorporating my hobbies, creative animations,
transitions and interactive Easter eggs.

The website consists of separate HTML pages: Home (`index.html`), About Me
(`html/about.html`), Projects (`html/projects.html`), one page per project
(`html/project.html?p=<id>`), CV (`html/cv.html`) and a 404 page
(`html/404.html`). There is one visual style: the pixelated style described
below, with a day and a night version. There is no separate "normal"
(non-pixelated) mode.

Always follow the rules defined in AGENTS.md.

# 0. Design System

## Colour Palette

Use the existing colours of the portfolio as the foundation.

Use the light blue and other approved CV-inspired blues as the
main visual identity throughout the portfolio.
Blue should be a recurring element across backgrounds, navigation,
section transitions, interface elements and accents, without making
all sections look identical.

Use hobby-specific colours selectively. Do not let them dominate the
portfolio or interrupt the overall blue visual identity.

If a colour is not already present in the existing CSS or explicitly
approved in this document, request permission before introducing it.

Approved colours, in addition to the existing palette (`#0f4c5c`, `#1a6e6e`,
`#7ecece`, `#c8eeee`, `#e7f9f9`, `#2d6060`, `#b19847`, `#d4af37`, white):

- Pixel outline / dark: `#2b2730`.
- Grass: `#8cc46a` (light), `#5a9e4b` (base), `#3e7a3a` (dark).
- Character: hair `#7a4b2a`, hair shade `#4f2f1a`, hair highlight `#9c6b44`,
  skin `#f2c7a2`, skin shade `#d9a07c`, suit `#3e3946`, suit shade `#2b2730`.
  The hair browns may also be used for earth and brick textures.
- Darker gold for readable text: `#7c6a32` (small text such as dates and
  eyebrows) and `#96813c` (brand name and large "404"), instead of `#b19847`
  or `#d4af37` on light backgrounds.
- FC Barcelona band only: `#a50044` and `#004d98`.

## Visual Simplicity

The current portfolio has too many visual elements competing for attention.
Simplify the design while retaining the main creative ideas.

- Use clear visual hierarchy, generous spacing and calmer backgrounds.
- Limit simultaneous animations, decorative sprites and effects.
- Keep one main visual focus per section.
- Use environmental details selectively instead of filling every empty space.
- Keep text, buttons and navigation easy to identify.
- Make transitions feel consistent and preserve the blue visual identity.
- Prefer removing unnecessary decoration to adding more effects.

## Typography

- Pixelify Sans for all text (headings, body, navigation, buttons, footer),
  loaded from Google Fonts on every page.

# 0.1 Pixelated Style

The whole portfolio is a pixel-art experience inspired specifically by the Generation V
overworld exploration style of Pokémon Black and White (Nintendo DS) battle style sprites.

The primary reference is the in-game fightin environment: 
Do not use the battle-screen art, Pokémon creature sprites, official
illustrations or older Game Boy-era sprite styles as the main reference.

Use original artwork with crisp pixels, carefully shaped silhouettes,
subtle shading, coherent proportions and a sense of environmental depth.
The timeline is an intentional exception to the overworld layout: it uses
a horizontal Super Mario Bros.-inspired level-progression path.

The pixelated style already looks very good. Preserve its strongest
visual elements and refine them rather than rebuilding it.
Reduce unnecessary clutter and integrate more of my existing blue palette.

The portfolio should feel like exploring a small pixel-art game
rather than simply changing the website's font and colours.

Use original characters, environments and animations.

The pixelated experience may include:

- Pixel-art environments
- Animated characters
- Terrain-based sections
- Water animations
- Game-inspired dialogue boxes
- Interactive Easter eggs
- Pixelated interface elements
- Game-inspired transitions

Do not directly copy Pokémon assets, sprites, maps,
interfaces, music or animations.

The pixelated style must also work on mobile and tablet.

## Night Mode (Light / Dark)

Add a night mode for the whole portfolio. There are two versions of every
page: day (light) and night (dark).

### Switching

- Add a night-mode toggle to the navbar and the mobile sidebar, with an
  accessible name that describes the destination
  ("Schakel naar nachtmodus" / "Schakel naar dagmodus").
- On the first visit, follow the visitor's system setting
  (`prefers-color-scheme`). After that, remember their choice (localStorage),
  and apply it before the page is painted, so there is no light flash.
- Switching keeps the visitor on the same page and position (no reload).

### Night colours

- Use darker tints of the blues that are already in the palette (based on
  `#0f4c5c`, `#1a6e6e` and `#2d6060`) for backgrounds, cards and borders.
- Avoid pure black (`#000`) as much as possible; the darkest surfaces are
  deep blue-teal, not black.
- Text stays light (white or `#e7f9f9` / `#c8eeee`) and gold stays the accent.
- All text must meet the existing contrast rules (4.5:1, 3.5:1 for icons).
- Photos and project images keep their own colours.

### Space theme

- The pixel world moves to space: a dark blue night sky with pixel stars
  across the background instead of the daytime scenery.
- Include pixel planets, at least an Earth-like planet, as decoration.
- Some stars may twinkle slowly; keep it calm and do not distract from the
  content.
- All panels, cards and buttons keep the pixel style (hard outlines, stepped
  shadows), recoloured for the dark background.

### Black hole

- Place one black hole in the night version of the Home page, in the space
  background near the bottom.
- It is a real button (keyboard focusable, accessible name such as
  "Spring in het zwarte gat").
- When clicked, the page gets sucked into it like a planet: the visible
  content spirals and shrinks towards the black hole, the screen goes dark,
  and the site then comes back in the day (light) version, scrolled to the
  top. Save that choice like a click on the night-mode toggle.
- With reduced motion, replace the effect with a short fade to the day
  version.

### Assets and colours

- Stars, planets and the black hole are original pixel art in the existing
  pixel style.
- Darker tints of existing colours are allowed. Any new hue, for example a
  planet colour that is not in the palette, needs approval first.
- Only load the space assets when night mode is active.

# 0.2 Navigation

Keep the existing navbar colour and general visual identity.

Improve its responsiveness for mobile and tablet devices.

Desktop:
- Keep the existing navigation structure and include a dedicated CV navigation item.
  Items on every page: Home, Over Mij, Projecten, CV.
- Mark the current page with a framed item with a light-blue (`#7ecece`) marker.
- Add the night-mode toggle at the end of the navbar.

Mobile and tablet:
- Use a hamburger menu where necessary.
- Open the navigation inside a sidebar.
- Keep the night-mode toggle in the sidebar.
- Close the sidebar after selecting a navigation item.

Use the pixelated navbar style (hard outlines, stepped shadows).

# 0.3 Footer

Keep most of the existing footer content and structure.

Improve its responsiveness where necessary.

Use the pixelated footer style (stepped top edge, pixel social buttons).

Do not unnecessarily change the existing content or links.

Social links (icons, open in a new tab): Instagram, Facebook, LinkedIn and
GitHub (https://github.com/arnevangorp), in that order.

# 1. Home Section

## 1.1 Hero Section

The home section creates the first impression of the
portfolio owner.

### Introduction Animation

Use the existing original pixelated character representing me as a base,
and refine it using the character reference guidelines in Asset Consistency.
The character should resemble me more closely without becoming overly
blocky or losing its pixel-art identity.

The introduction animation follows this sequence:

1. The character runs onto the screen while dribbling
   a football.
2. The character moves towards the position of my
   current profile picture.
3. The character shoots the football into a goal
   positioned behind him.
4. The character turns towards the visitor.
5. The character transforms into my existing
   profile photograph.

The animation should be inspired by the pixel-art style
of Pokémon Black and White.

The animation represents my interest in football and
introduces my personality immediately.

### Profile Picture Interaction

When the visitor clicks or taps my profile photograph:

- Transform the photograph back into the pixel character.
- Play a subtle looping idle animation.
- Allow the visitor to return to the photograph by
  clicking or tapping again.

The character should remain in the same position as
the original photograph.

### Animation Requirements

- The introduction should play once per browsing session.
- Do not block visitors from navigating during the animation.
- Provide a way to skip the introduction.
- Adapt the animation for smaller screens.
- Respect reduced-motion accessibility preferences.
- Do not cause unnecessary layout shifts.

## 1.2 Diplomas and Education

Keep the existing diploma and education content.

The home section should feel like
a transition from land into deeper water.

The environment should gradually change as the visitor
scrolls down:

- Surface and grassy terrain
- Water surface
- Shallow water
- Deeper underwater environment

Use appropriate original water animations, bubbles,
lighting effects and environmental details. Keep these effects restrained
and use approved blues to make the underwater transition feel coherent.

Important information must remain clearly readable.

## 1.3 Projects and CV Buttons

Keep the existing content and general layout.

Both buttons must:

- Have a consistent visual appearance.
- Use the same dimensions where practical.
- Have a border radius of exactly 12px.
- Slightly increase in size when hovered.
- Return smoothly to their original size.

Provide appropriate touch feedback on mobile devices.

Use the pixel button style for both buttons.
The Projects button navigates to Projects and the CV button navigates
to the dedicated CV section or page-like view.

# 2. About Me Section

This section provides more information about my personality,
background, hobbies and interests.

## 2.1 Timeline

Improve the existing timeline with an interactive pixelated character.
The character should be a smaller version of the character used in the
home section.

### Timeline Layout

- Use a straight, chronological path instead of a zigzagging or alternating layout.
- Use a horizontal level-progression path inspired by Super Mario Bros., with each milestone represented as a level or checkpoint.
- Keep the checkpoints clearly ordered and connected along one main path.
- Use original scenery and interface elements, not copied Mario assets.
- On mobile, all four checkpoints of the level must fit on screen
  without sideways scrolling.

### Level

Build the timeline as a side-view level with original pixel art
in approved colours (no copied Mario assets):

- Sky: flat light blue (`#7ecece`) with puffy white clouds shaded in `#c8eeee`.
- Horizon: rolling green hills and bushes in the grass greens with a dark outline.
- Ground: a grass strip on top of brown brick blocks (hair browns), as a
  repeating tile.
- Checkpoints: each milestone is a floating gold block (`#d4af37`, shaded
  `#b19847`, outlined and riveted in `#7c6a32`) showing its number, and ★
  for the future. Place the blocks high enough that the character has to
  jump to reach them.
- The selected block becomes a teal "used" block (`#1a6e6e`, white number).
- Show only the card of the selected milestone, centred below the level
  (max. about 40rem wide). Select the first milestone on page load.
- Reserve space for the tallest card so the page does not jump when the
  visible card changes.
- Keep hidden cards in the page (transparent rather than removed) so screen
  readers can read every milestone. Without JavaScript, show all cards.
- Block numbers must not be selectable as text when clicked.

### Character Movement

The character moves only when a visitor clicks or taps a milestone, or selects
it with the keyboard (Tab + Enter). Do not react to hover; it is too sensitive.
When a milestone is selected:

- The character moves quickly along the path towards the selected milestone.
- Play the appropriate walking or running animation for the direction.
- Increase movement speed compared with the current implementation.
- Keep the movement smooth, responsive and visually natural.
- Allow the character to change destination immediately if another milestone
  is selected while it is moving.
- Stop at the selected milestone and begin the idle animation.
- Hide the previous card, run under the selected block (side
  run frames, mirrored when moving left), then jump straight up. When the
  head hits the block, the block bumps up once and turns teal and its card
  appears. Then land and idle. Clicking the visible card itself must not
  start a new jump.
- With reduced motion: no running, jumping or bumping; show the selected
  block and its card immediately.

Keep the timeline
readable and functional without animations and respect reduced-motion
preferences.

## 2.2 Hobbies and Free Time

Give each hobby its own visual identity.

Each hobby should have a theme that represents the
corresponding interest.

The transitions between hobbies should feel intentional
without making the section visually inconsistent. Use blue as a recurring
visual anchor and avoid excessive decorations or competing animations.

Do not invent additional hobbies or personal information.

The "Mijn vrije tijd" title band uses the same grass
background as the sections around it, so the stepped top edge of the
football band blends into green with no light-blue gaps.

Grass must look random: use a large tile (128 x 128 px) with
unevenly scattered tufts, dark patches and flowers, so no repeating pattern
is visible.

### Football

Style the football band as a pitch (halfway line and centre circle).
Place a goal at the top of the pitch, centred above the
content, with a white goal line across the band. Use the existing
`goal.png` sprite as a still frame (no animation) at an integer pixel scale.

### Pokémon Collection

When a visitor clicks or taps the image of my Pokémon
card collection, open my Collectr profile:

https://app.getcollectr.com/showcase/profile/e0aff7ab-9d86-4f69-a32a-f662d279690c

Open the external collection in a new browser tab so
visitors can continue exploring the portfolio.

# 3. Projects Section

Do not invent project information, technologies, achievements or project
links. Project data lives in one place: `JS/data/projects.js`
(`window.PROJECTS`), with per project an `id` (used in the URL), `year`,
`title`, `shortDesc`, `fullDesc`, `image`, `schoolProject`, `groepswerk`,
`tools`, `hard`, `soft` and optionally `links: { github, demo }`.

## 3.1 Projects Overview (`html/projects.html`)

- One grid with all projects, newest year first (no sections per school
  year anymore, see "Projects page" below); the year is on every card. A grid of project cards
  (one column on mobile, two on tablet, three on desktop).
- Each card is a `<project-card project="<id>">` component: image (or a
  placeholder), badges (Schoolproject, Groepswerk or Solo), title, short
  description, two tools and one hard skill, and "Bekijk project" with an
  arrow. The whole card is one link to the project page. No popups.
- Pixel card style: square corners, 3px dark outline, stepped shadow; the card
  lifts one pixel step on hover.

## 3.2 Project Page (`html/project.html?p=<id>`)

A real page per project instead of a popup, so a project has its own URL that
can be shared, bookmarked and opened with the back button. The page is filled
from `JS/data/projects.js`.

1. A "← Alle projecten" link back to the overview.
2. A hero panel: the large project image next to (on mobile above) the
   badges, the school year, the title (`h1`), a gold line and the short
   description.
3. A dialogue cutscene in the style of Pokémon Black and White: the pixel
   character (talking frames) next to a game dialogue box that types out
   lines about the project (name, school year, group or solo, tools, hard
   skills, soft skills). "Volgende" goes to the next line, the first press
   finishes the typing; the last line offers "Opnieuw". With reduced motion
   the text appears at once.
4. Panels with "Over het project" (full description), "Tools &
   technologieën", "Hard skills", "Soft skills" and, only when the data has
   them, "Links" (GitHub-repository, Live demo). Two columns on tablet and
   desktop, "Over het project" across the full width.
5. Previous / next project buttons at the bottom (wrapping around).

- All information is on the page itself; nobody has to wait for the dialogue.
- The browser tab title is "<project> — Projecten — Arne Van Gorp".
- An unknown or missing id shows "Project niet gevonden" with a link to the
  overview.
- Background: the same floor tiles as the overview by day, space at night.

# 4. CV Section

Add a dedicated CV page (`html/cv.html`; the portfolio keeps separate pages),
accessible from the navbar and the Home CV button.

- Reuse verified information from the existing CV, including education,
  experience, skills and contact information where already provided.
- Provide a clearly visible "CV downloaden" link to the existing CV file
  (`images/CV_ArneVanGorp.pdf`, downloadable).
- Present the same CV information in an original game-inspired layout,
  such as a simple character profile or player information screen.
- Preserve readability and professional content; avoid unnecessary game UI.
- Keep the blue palette and the established Generation V overworld-inspired
  visual style consistent with the rest of the portfolio.
- Layout: a "player profile" card on the left (on top on mobile) with the
  pixel character idling on a small strip of grass, my name in capitals,
  "Webdesigner & IT-student" and a "CV downloaden" button. Next to it,
  square-cornered panels with a dark outline: Educatie, Studentenwerk,
  Vaardigheden & soft skills, Talen and Contact.
- No stat bars, levels or invented numbers; only the existing CV information.

Do not invent personal details, qualifications, work experience or skills.
If the CV file or required information is missing, request it before
implementing the missing content.

# 4.5 404 Page — Endless Runner

The 404 page (`html/404.html`) shows the "404" heading, the short message and
the "Terug naar huis" button, with below it an endless runner level, "Level
4-0-4", in the same style and with the same assets as the timeline level on
the About page. There is no car animation.

- Scenery: light-blue sky with clouds, green hills, and a ground of grass on
  brown brick blocks (`level-sky`, `level-clouds`, `level-hills`,
  `level-ground`). Clouds and hills scroll slower than the ground (parallax).
  At night: the deep-blue star sky (`space-stars`) and darker hills and ground.
- Running: the pixel character runs to the right by itself. Make it look like
  a real run: the run frames follow the distance covered (the feet do not
  slide), the character uses a rising and a falling frame in the air, and the
  physics run at a fixed 120 steps per second with interpolated drawing, so
  the movement is equally smooth on every screen.
- Jumping: Space, Arrow Up or W, or pressing the level. Holding longer jumps
  higher (a short tap is a short hop); a short jump buffer and "coyote time"
  make jumps forgiving. The character falls a little faster than it rises.
- Endless: the level is generated piece by piece in front of the player and
  never ends. Obstacles are brick stacks (one or two blocks high, one or two
  wide; the character can land on top of them) and pits (two tiles wide,
  later sometimes three).
- Difficulty grows with distance: the running speed goes up gradually, the
  free ground between obstacles gets shorter, and taller stacks, double
  stacks and wider pits appear more often. Every obstacle must stay possible.
- Running into the side of a brick stack or falling into a pit ends the run.
- Power-ups (like Mario): floating gold blocks (`level-block`) above free
  ground. Hitting one from below with the head makes it bump and turn teal
  (`level-block-on`); the item pops up out of it:
  - Coin (most common): +10 points.
  - Star: about 6 seconds invincible; the character blinks with gold
    sparkles and breaks brick stacks it runs into (+5 points per block).
    Pits still end the run.
  - Super jump: about 8 seconds of much higher jumps.
  The character can also stand on top of a gold block. Items are drawn as
  original pixel art in palette colours only.
- Score = distance (one point per tile) + coins + broken bricks. A HUD in the
  level shows SCORE and BEST, and the active power-ups with the seconds left.
  The best score is saved in localStorage (`portfolio-runner-best`).
- Game over: a "Game over" panel with the score ("Nieuw record: …" when it is
  a new best), the best score, and "Opnieuw" and "Terug naar huis" buttons.
- Start screen: a panel with "Level 4-0-4 · eindeloos", short instructions
  (including the power-ups) and a "Start" button. All panel buttons use the
  pixel button style (12px radius).
- On screens narrower than 640px, the panels sit below the level instead of
  on top of it.
- Accessibility: the level is focusable and keyboard playable; start,
  power-ups and game over are announced through a polite live region. The
  game only moves after the visitor presses Start. Resuming a hidden tab does
  not cause an instant game over.
- Implementation: `JS/pages/runner.js` (canvas, nearest-neighbour scaling,
  level pixels of 3px below 640px and 4px above).

# 5. Asset Consistency

Use the same original pixelated character throughout
the portfolio.

Maintain consistency in:

- Character appearance
- Clothing
- Character proportions
- Pixel resolution
- Animation style
- Environmental art style
- Colour palette

## Character Design and Visual References

The character must be recognizably based on me rather than a generic
pixel-art avatar. The current character generation does not capture my
appearance well enough.

- Use my existing profile photograph and an approved generated character
  reference image to guide the appearance.
- Prepare or request a generated character concept before redesigning the
  sprite sheet. Ideally, include front, side and back views.
- Preserve recognizable features, hairstyle, clothing and proportions from
  the approved references across every animation.
- Use the Generation V overworld trainer aesthetic as the main stylistic
  reference, not the larger battle sprites or an exaggerated blocky style.
- Avoid overly square heads, rectangular limbs and excessively chunky pixels.
- Use natural silhouettes, controlled shading and enough detail to resemble me
  while keeping sharp pixel edges and consistent animation proportions.
- Do not change the character's identity or appearance between sections.

Approved design: the battle-sprite size and style (56 x 96 px frames, more
detail than small overworld sprites), with curly brown hair with lighter
highlights, glasses, a light skin tone, a charcoal ("black") suit (`#3e3946`,
shaded `#2b2730`) over a white T-shirt, dark trousers and white sneakers.
Use selective outlining (dark outline only on the outer silhouette) and
smooth, non-blocky limbs. This design overrides the overworld-size guidance
above for the character.

Required character animations:

- Idle
- Walking
- Running
- Football dribbling
- Football shooting
- Turning around
- Dialogue

Reuse existing animation assets whenever possible.

Avoid blurry pixel-art scaling. Preserve sharp pixel
edges when displaying pixelated assets.

Do not include external assets without permission.

# 6. Performance

The portfolio must remain lightweight.

- Lazy-load non-essential pixelated assets.
- Pause animations outside the visible viewport.
- Optimize sprite sheets and environmental assets.
- Avoid unnecessary continuous JavaScript execution.
- Maintain smooth scrolling on mobile devices.

Do not sacrifice usability for visual effects.

# 7. Code Structure

Keep the code split into small, reusable parts. No build step: Tailwind comes
from the Play CDN (`https://cdn.tailwindcss.com`) with its settings in
`JS/tailwind-config.js`, and the components are plain Web Components.

```
index.html, html/*.html   pages: page content only
css/style.css             layout, components and colours (day + night)
css/pixel.css             the pixel-art look: sprites, generated pixel images,
                          scenery, hobby textures, timeline level, space theme
JS/theme-init.js          in <head>: sets day/night before the first paint
JS/theme.js               window.Theme (get / set / toggle), fires
                          "portfoliothemechange"
JS/tailwind-config.js     Tailwind CDN settings
JS/components/            <site-header page root>, <site-footer>,
                          <project-card project>
JS/data/projects.js       all project data
JS/pages/                 one script per page feature (hero intro, black
                          hole, scenery pause, timeline, projects overview,
                          project page, project dialogue, 404 runner)
images/pixel/             generated pixel art (character, ball, goal, env/)
```

- Every page loads, in `<head>`: `theme-init.js`, the Tailwind CDN,
  `tailwind-config.js`, Pixelify Sans, `style.css`, `pixel.css`, then the
  deferred scripts (`theme.js`, the components, the page scripts).
- `<site-header page="home|about|projects|cv" root="../">` renders the navbar,
  the night-mode toggle and the mobile sidebar; `page` marks the current
  item, `root` is the path to the site root. `<site-footer>` renders the
  footer. Change navigation or footer content only in these components.
- The components render into the light DOM (no Shadow DOM), so `style.css`,
  `pixel.css` and Tailwind classes style them like the rest of the page.
- Every selector in `pixel.css` starts with `:root`, so the pixel look wins
  over Tailwind utility classes without `!important`.
- Scripts in `JS/pages/` resolve image paths from their own location
  (`new URL('../../images/pixel/…', document.currentScript.src)`).

# 8. Inspiration Sources

## Main Pixel-Art Inspiration

Pokémon Black and White (Generation V, Nintendo DS) — specifically the
overworld routes, towns and exploration scenes, rather than battle screens.

Use as inspiration for:

- Character movement
- Environmental design
- Terrain
- Dialogue interactions
- Pixel-art atmosphere
- Game-inspired storytelling

Do not directly recreate existing game assets.

## Timeline Inspiration

Super Mario Bros. — horizontal level progression, connected checkpoints
and a character moving along a straight path. Use this only as a layout
and interaction reference, not as the main art style of the portfolio.

## Additional Inspiration and References to Add

- Approved Pokémon Black and White overworld screenshots showing the exact
  desired environment and trainer sprite style.
- An approved generated character concept based on my profile photograph,
  preferably with front, side and back views.
- A reference showing the desired straight Mario-inspired timeline layout.
- The existing CV or its file path and visual design reference.
- Additional websites, screenshots and animation references as approved.

Reference images and external assets require approval before use in the
portfolio. References are for inspiration, not direct asset copying.

# 9. Existing Assets and Technical References

The following documents the existing assets, not an implementation checklist.
Reuse these assets where suitable. If an approved redesign changes an asset,
update its technical reference here to match the actual implementation.

## Pixel character sprite sheet

`images/pixel/character.png` — 26 frames of 56 x 96 px, in this order:

| Frames | Animation | Used in |
|--------|-----------|---------|
| 0–1 | Idle (front, hands in pockets) | Home intro, profile picture, About timeline, CV player profile, project page |
| 2–7 | Running (side, facing right) | Home intro, About timeline, 404 runner (frames 4 and 6 are also used in the air) |
| 8 | Standing (side) / turning | Home intro |
| 9 | Standing (back) / turning | Home intro |
| 10–11 | Football shot (wind-up, strike) | Home intro |
| 12–15 | Walking (side, facing right) | Available for the updated horizontal timeline |
| 16–17 | Dialogue (front, talking) | Project page dialogue |
| 18–21 | Walking towards the viewer (front) | Available |
| 22–25 | Walking away from the viewer (back) | Available |

Also available: `ball.png` (3 rolling frames, 10 x 10 px) and `goal.png` (still + net ripple, 64 x 40 px). Use `goal.png` in the Home intro and, as a still frame, at the top of the football band on the About page.

## Pixel environment assets

`images/pixel/` — seamless tiles and small sprites for the home page
(grass, shore, waves, caustics, depth, rays, bubbles, fish, seaweed, seabed).

- `grass.png`: 128 x 128 tile with randomly scattered tufts, patches and
  flowers. Use it for all grass: Home, the About page (including
  the "Mijn vrije tijd" band and the football band) and the CV player profile.
- About timeline level and the 404 runner level: `level-sky.png`, `level-clouds.png` (96 x 20),
  `level-hills.png` (128 x 22), `level-ground.png` (16 x 16, grass on brick
  blocks), `level-block.png` (12 x 12, gold checkpoint) and
  `level-block-on.png` (12 x 12, teal "used" block).
- Night: `space-stars.png` (96 x 96), `planet-earth.png`, `planet-moon.png`,
  `planet-ringed.png` and `black-hole.png`.
Retain this behaviour when refining the environments.

## Section-specific colours

- `#A50044` (garnet) and `#004D98` (blue): approved only for the FC Barcelona hobby band on the About page.

---

## Projects page: one list with the year on every card (2026-12-09)

- **No sections per school year anymore.** All projects are shown in **one grid, newest year first** (within the same year, in the order of `JS/data/projects.js`).
- **The year is on every card** (a small label before the other badges), so you see straight away when a project was made. The project detail page and the character's dialogue also use that year ("Het was een schoolproject uit 2025.").
- Years: **2026** — Royal Chess Federation, Space Explorer, Feest Op Tafel; **2025** — Kvv Rauw Sport Mol, MathQuest, Bella Cucina Antwerp.
- Data: each project in `JS/data/projects.js` has `year` = the calendar year (e.g. `2026`). `SCHOOL_YEARS` is removed.

## Home intro in space (night theme) (2026-12-09)

- In the **night (space) theme** the character in the home intro is an **astronaut**, drawn in the same pixel style as the normal character: same outline color, same frames and proportions, white space suit with teal trims, a helmet with a dark visor, gloves and a backpack. Sprite: `images/pixel/astronaut.png` (same 26 frames x 56 x 96 px as `character.png`).
- **The goal floats** in space: it drifts slowly up and down and tilts a little, so it really feels like it is in space.
- The astronaut **hops in like on the moon** (low gravity, no running): a few slow, high jumps from the left (push off, long floaty arc, land, push off again), and the ball bounces along in front of him in its own slow arcs. Then he turns to the goal and shoots, but **he misses**: the ball curves past the post and **flies straight to Mars** (the red planet in the hero, `images/pixel/planet-mars.png`, colours mixed from the approved garnet `#a50044`, gold `#d4af37` and brown `#4f2f1a`), getting smaller on the way, and **Mars explodes**: a round pixel flash, a pixel shock ring and square debris in Mars' own colours that slowly drifts away (no gravity). **Mars does not come back** after the explosion (only on a new page visit, when the intro plays again). **The Earth (with its moon) is no longer in the hero**: it sits lower on the page, top left of the Opleiding section, across from the ringed planet.
- **After the miss the kick pushes him away**: with no gravity he drifts away a little and slowly tilts, keeps drifting while he turns to the visitor, and then turns into the photo as usual.
- The photo/character swap on the home page also shows the astronaut at night (and the normal character by day).
- Day theme: unchanged (the normal character scores in the goal).
- In both themes the character and ball are only shown once they are at their start position off screen (no flash in the top-left corner before the intro starts).
- **No "Intro overslaan" (skip) button** on the home intro, in either theme.

## Octopus in the deep water (light theme) (2026-12-09)

- In the **light theme**, in the **darkest part of the home page** (the deep water above the seabed, Projecten/CV section), there is a **pixel octopus** in the same style as the fish: dark outline, flat colours from the palette (light teal `#7ecece` with `#c8eeee` highlights and `#1a6e6e` shade), white eyes. Sprite: `images/pixel/octopus.png` (5 frames: swim tight, swim spread, stand A, stand B, half open).
- **He moves most of the time**: he swims around in short pushes (tentacles spread, then pulled together while he glides), leaning in the direction he swims. When he swims sideways (left or right) he turns a **full 90 degrees** onto his side, head first in the direction he swims; when he swims up or down he only leans a little.
- **Now and then he stands on the seabed** for a few seconds, wiggling his tentacles, and then swims off again.
- **Tentacle cycle**: closed → half open → open → half open → closed. The half-open frame sits between closing and opening so the movement looks smoother.
- **He never swims through the text**: he stays to the left or right of the title, text and buttons, and only crosses to the other side underneath them, just above the sand. On narrow screens (phone) he stays below the text.
- Script: `JS/pages/octopus.js`. He only moves while the deep water is on screen; at night (space theme) he is hidden with the rest of the underwater decoration; with "reduce motion" he just stands on the sand.

## Components and clean-up (2026-12-10)

- Repeated blocks are now **components** in `JS/components/` (vanilla custom elements, same style as `site-header` / `site-footer` / `project-card`). Each one turns its attributes and text into the same HTML as before and puts that in its own place, so the CSS and page scripts work unchanged.
  - `<site-header>` and `<site-footer>`: navigation and footer on every page (already components).
  - `<edu-card years name sub>`: the education cards on the home page (`edu-card.js`).
  - `<timeline-step side="left|right|future" step years name>`: the steps of "Mijn Parcours" on the about page (`timeline-step.js`, loaded before `JS/pages/timeline.js`).
  - `<hobby-band theme name image alt width height image-side [link link-text link-label]>`: the hobby bands on the about page; the theme adds its own decoration (pitch + floodlights for football, stars for gaming) (`hobby-band.js`).
  - `<cv-entry name sub date>` and `<cv-language name level label>`: education/work lines and the languages with dots on the CV page (`cv-items.js`).
  - `<project-card>`: the project cards (already a component).
- To change content, edit the attributes and text of the component tag in the page; the markup lives in one place.
- **Removed unused images** (referenced nowhere): `images/Aegislash.jpg`, `CV.png`, `IMG_9345.jpg`, `Sport.JPEG`, `barca.jpg`, `fUN.PNG`, `me.JPEG`, `me.png`, `images/pixel/path.png`. The site uses the optimised versions in `images/general/`. They are still in the git history.
- Also removed: `images/Logo.png` and the rocket image `images/9b180cc4-….png` (not used anywhere). Every image left in `images/` is used by the site.

## Image folders (2026-12-10)

- `images/pixel/`: all pixel art in one folder (character, astronaut, ball, goal, and every scene sprite: water, fish, octopus, planets, level tiles, pitch and Barça stripes). There is no `env/` subfolder anymore.
- `images/projects/`: the project images (`chess.webp`, `Feest.png`, `Mol.png`, `MathQuest.png`).
- `images/general/`: my own photos: the portfolio photo `me.webp` and the hobby photos (`sport.webp`, `barca.webp`, `fun.webp`, `aegislash.webp`).
- `images/CV_ArneVanGorp.pdf`: the CV download.
- All images go on GitHub with the rest of the project.

## Text selection and scrollbar (2026-12-10)

- Selected text gets a **light teal** background (`#7ecece`, `--c-teal-light`) with dark teal text (`#0f4c5c`), instead of the browser's default blue.
- The **scrollbar** uses the same light teal: a square thumb (pixel style) on the page background (`#e7f9f9`; at night `#06222b`); on hover the thumb turns `#1a6e6e`. Rules at the end of `css/style.css`.

## Grass on the projects, project and CV pages (2026-12-10)

- In the day theme the **Projecten**, **project detail** and **CV** pages no longer have the plain light-blue tiled background: they are **grass**, the same pixel grass as the about page (`images/pixel/grass.png`). The white panels and cards stay on top.
- **The brand blue comes back as water**: at the bottom of these pages the grass ends in a sandy shoreline and a strip of light-blue water (`#7ecece`) with moving waves, like where the land meets the sea on the home page, right above the footer. The footer's stepped edge sits on the water.
- At night these pages stay space, as before. With "reduce motion" the waves stand still. Rules at the end of `css/pixel.css`.

## Logo in the header (2026-12-10)

- The header logo is a **PNG**: `images/general/logo.png` (dark teal, day) and `images/general/logo-night.png` (light teal `#7ecece` / `#c8eeee`, night, because the dark logo disappeared on the dark header). It switches along with the day/night button.
- The header component finds these files **relative to its own script** (`JS/components/site-header.js`), not to the page, so the logo loads on every page and wherever the site is on the server (it did not show on Sinners before).
- The browser-tab icon stays `favicon.svg`.

## Favicon (2026-12-10)

- Every page links the favicon with a **relative path** (`./favicon.…` on the home page, `../favicon.…` in `html/`), so it also works when the site sits in a subfolder (like on Sinners).
- Besides `favicon.svg` there is now a **`favicon.ico`** (16 to 64 px, for browsers that do not show SVG icons) and an **`apple-touch-icon.png`** (180 px, for phones), both made from the same logo.

## Overscroll colours on phones (2026-12-10)

- When you pull a page past its **top** on a phone, you now see the **header colour** (white by day, `#0e3b47` at night); past the **bottom** you see the **footer colour** (`#0f4c5c` by day, `#06222b` at night), on every page, instead of grass or another page background.
- How: `html` has the footer colour, and a fixed layer behind the page (`body::before`, `z-index: -1`) has the header colour on the top half of the screen; it is only visible where the page is pulled away at the top. The 404 page has no footer, so there the bottom keeps the page colour. Rules at the end of `css/pixel.css`.
