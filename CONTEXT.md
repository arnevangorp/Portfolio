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

The website is a single-page application containing multiple
sections or page-like views: Home, About Me, Projects and CV.
All four must be available in both visual modes.

Always follow the rules defined in AGENTS.md.

# 0. Design System

## Colour Palette

Use the existing colours of the portfolio as the foundation.

Use the light blue and other approved CV-inspired blues as the
main visual identity throughout the portfolio, including pixelated mode.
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
Simplify the design in both modes while retaining the main creative ideas.

- Use clear visual hierarchy, generous spacing and calmer backgrounds.
- Limit simultaneous animations, decorative sprites and effects.
- Keep one main visual focus per section.
- Use environmental details selectively instead of filling every empty space.
- Keep text, buttons and navigation easy to identify.
- Make transitions feel consistent and preserve the blue visual identity.
- Prefer removing unnecessary decoration to adding more effects.

## Typography

- Normal mode: Inter for all text (headings, body, navigation, buttons, footer).
- Pixelated mode: Pixelify Sans for all text.
- Load Pixelify Sans only when pixel mode is used. Exception: in normal mode
  the mode-switch button needs it for its label, so load only those letters
  (Google Fonts `text=` subset).

# 0.1 Normal and Pixelated Modes

The portfolio contains two different visual experiences.

## Normal Mode

A professional, modern and personal portfolio with creative
animations and subtle references to my hobbies.

This is the default experience for new visitors.

The current pixelated mode already looks very good, but the normal mode
is visually weaker and needs more attention. Improve the normal mode
so that it feels equally polished, intentional and complete.

- Give the normal mode its own modern visual identity based on my CV.
- Improve spacing, typography, alignment, cards and section composition.
- Use the existing blue palette more consistently.
- Avoid making the normal mode look like pixel mode with its assets removed.
- Keep selected pixel-character interactions as intentional Easter eggs.
- Use subtle, purposeful animations instead of constant visual movement.

The normal mode must feel appropriate for recruiters and professional
visitors while still reflecting my personality.

## Pixelated Mode

An alternative experience inspired specifically by the Generation V
overworld exploration style of Pokémon Black and White (Nintendo DS) battle style sprites.

The primary reference is the in-game fightin environment: 
Do not use the battle-screen art, Pokémon creature sprites, official
illustrations or older Game Boy-era sprite styles as the main reference.

Use original artwork with crisp pixels, carefully shaped silhouettes,
subtle shading, coherent proportions and a sense of environmental depth.
The timeline is an intentional exception to the overworld layout: it uses
a horizontal Super Mario Bros.-inspired level-progression path.

The current pixelated mode already looks very good. Preserve its strongest
visual elements and refine them rather than rebuilding the entire mode.
Reduce unnecessary clutter and integrate more of my existing blue palette.

This mode should feel like exploring a small pixel-art game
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

Both modes must display the same essential portfolio
information.

Do not directly copy Pokémon assets, sprites, maps,
interfaces, music or animations.

## Switching Between Modes

- Add a dedicated mode-switching button to the navbar.
- The button must visually represent the destination mode, not the current mode.
- In normal mode, use a pixel-art button inviting visitors to enter pixel mode.
- In pixelated mode, use a clean, modern, non-pixelated button inviting visitors to return to normal mode.
- Keep the button's position and purpose recognizable in both modes.
- Use clear labels or accessible names that describe the destination mode.
- Labels: "Pixelmodus" in normal mode, "Normale modus" in pixel mode
  (accessible names "Schakel naar pixelmodus" / "Schakel naar normale modus").
- Normal-mode button (pixel style): Pixelify Sans bold, background `#1a6e6e`,
  white text, 3px `#2b2730` border, a darker `#0f4c5c` inner bottom edge and
  a hard `#2b2730` drop shadow; it presses down when clicked.
- Pixel-mode button (modern style): Inter semibold, background `#0f4c5c`,
  white text, no border, soft shadow, smooth hover lift.
- Every button in the portfolio, including these, has a 12px border radius.
- Allow visitors to switch back at any moment.
- Preserve the current section when switching modes.
- Save the selected mode using localStorage.
- Avoid unnecessary page reloads.
- Use a short visual transition between both modes.

The pixelated mode must also work on mobile and tablet.

## Night Mode (Light / Dark)

Add a night mode for the whole portfolio, in both visual modes. This gives
four combinations: normal light, normal dark, pixel light and pixel dark.
Night mode is independent of the normal/pixel switch.

### Switching

- Add a night-mode toggle to the navbar and the mobile sidebar, next to the
  mode button, with an accessible name that describes the destination
  ("Schakel naar nachtmodus" / "Schakel naar dagmodus").
- On the first visit, follow the visitor's system setting
  (`prefers-color-scheme`). After that, remember their choice (localStorage),
  and apply it before the page is painted, so there is no light flash.
- Use the same section-preserving behaviour as the normal/pixel switch.

### Normal mode — dark

- A dark version of the existing design. Use darker tints of the blues that
  are already in the palette (based on `#0f4c5c`, `#1a6e6e` and `#2d6060`)
  for backgrounds, cards and borders.
- Avoid pure black (`#000`) as much as possible; the darkest surfaces are
  deep blue-teal, not black.
- Text stays light (white or `#e7f9f9` / `#c8eeee`) and gold stays the accent.
- All text must meet the existing contrast rules (4.5:1, 3.5:1 for icons).
- Photos and project images keep their own colours.

### Pixel mode — dark (space theme)

- The pixel world moves to space: a dark blue night sky with pixel stars
  across the background instead of the daytime scenery.
- Include pixel planets, at least an Earth-like planet, as decoration.
- Some stars may twinkle slowly; keep it calm and do not distract from the
  content.
- All panels, cards and buttons keep the pixel style (hard outlines, stepped
  shadows), recoloured for the dark background.

### Black hole

- Place one black hole somewhere in the dark pixel-mode page (for example
  in the space background of the Home page).
- It is a real button (keyboard focusable, accessible name such as
  "Spring in het zwarte gat").
- When clicked, the page gets sucked into it like a planet: the visible
  content spirals and shrinks towards the black hole, the screen goes dark,
  and the site then opens in normal dark mode (the "real" version).
- With reduced motion, replace the effect with a short fade to normal dark
  mode.

### Assets and colours

- Stars, planets and the black hole are original pixel art in the existing
  pixel style.
- Darker tints of existing colours are allowed. Any new hue, for example a
  planet colour that is not in the palette, needs approval first.
- Only load the space assets when dark pixel mode is active.

# 0.2 Navigation

Keep the existing navbar colour and general visual identity.

Improve its responsiveness for mobile and tablet devices.

Desktop:
- Keep the existing navigation structure and include a dedicated CV navigation item.
  Items on every page: Home, Over Mij, Projecten, CV.
- Mark the current page: a dark-blue (`#0f4c5c`) underline in normal mode;
  in pixel mode a framed item with a light-blue (`#7ecece`) marker.
- Add a mode-switching button at the end of the navbar.

Mobile and tablet:
- Use a hamburger menu where necessary.
- Open the navigation inside a sidebar.
- Keep the mode-switching functionality accessible.
- Close the sidebar after selecting a navigation item.

Create a pixelated variant of the navbar that matches the
alternative portfolio experience, except for the mode-switching button,
which must always use the visual style of the destination mode.

# 0.3 Footer

Keep most of the existing footer content and structure.

Improve its responsiveness where necessary.

Create a pixelated variant that visually matches the
alternative portfolio mode.

Do not unnecessarily change the existing content or links.

Social links (icons, open in a new tab): Instagram, Facebook, LinkedIn and
GitHub (https://github.com/arnevangorp), in that order, in both modes.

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

Retain the content in normal mode, but improve its visual presentation
where needed as part of the broader normal-mode design improvements.

Create an alternative pixelated presentation.

In pixelated mode, the home section should feel like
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

Create pixelated variants of both buttons.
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
- In pixelated mode, use a horizontal level-progression path inspired by
  Super Mario Bros., with each milestone represented as a level or checkpoint.
- Keep the checkpoints clearly ordered and connected along one main path.
- Use original scenery and interface elements, not copied Mario assets.
- In normal mode, keep the current vertical timeline layout with all
  milestone cards visible; only the character interaction changes (faster,
  click instead of hover).
- On mobile, all four checkpoints of the pixel level must fit on screen
  without sideways scrolling.

### Pixel Mode Level

Build the pixel-mode timeline as a side-view level with original pixel art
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
- In pixel mode: hide the previous card, run under the selected block (side
  run frames, mirrored when moving left), then jump straight up. When the
  head hits the block, the block bumps up once and turns teal and its card
  appears. Then land and idle. Clicking the visible card itself must not
  start a new jump.
- With reduced motion: no running, jumping or bumping; show the selected
  block and its card immediately.

The character interaction must be available in both modes. Keep the timeline
readable and functional without animations and respect reduced-motion
preferences.

## 2.2 Hobbies and Free Time

Give each hobby its own visual identity.

Each hobby should have a theme that represents the
corresponding interest.

The transitions between hobbies should feel intentional
without making the section visually inconsistent. Use blue as a recurring
visual anchor and avoid excessive decorations or competing animations.

Create both normal and pixelated variants.

Do not invent additional hobbies or personal information.

In pixelated mode, the "Mijn vrije tijd" title band uses the same grass
background as the sections around it, so the stepped top edge of the
football band blends into green with no light-blue gaps.

Grass in pixel mode must look random: use a large tile (128 x 128 px) with
unevenly scattered tufts, dark patches and flowers, so no repeating pattern
is visible.

### Football

Style the football band as a pitch (halfway line and centre circle).
In pixelated mode, place a goal at the top of the pitch, centred above the
content, with a white goal line across the band. Use the existing
`goal.png` sprite as a still frame (no animation) at an integer pixel scale.

### Pokémon Collection

When a visitor clicks or taps the image of my Pokémon
card collection, open my Collectr profile:

https://app.getcollectr.com/showcase/profile/e0aff7ab-9d86-4f69-a32a-f662d279690c

Open the external collection in a new browser tab so
visitors can continue exploring the portfolio.

# 3. Projects Section

## 3.1 Normal Mode

Keep most of the existing project section and content.

Improve project interactions and presentation where
appropriate.

The AI may experiment with:

- Hover animations
- Project card transitions
- Popup presentation
- Image presentation
- Visual hierarchy

All experiments must respect AGENTS.md and the approved
design system.

Do not invent project information, technologies,
achievements or project links.

## 3.2 Pixelated Mode

Create an alternative pixel-art presentation of the
existing projects.

When the visitor selects a project:

1. Open a project popup.
2. Display the project information and relevant imagery.
3. Show my pixelated character below the main content.
4. Present additional information through a game-inspired
   dialogue box.
5. Allow the visitor to progress through the dialogue.
6. Allow the visitor to close the popup at any moment.

The interaction should feel like a dialogue cutscene
in Pokémon Black and White.

Use original dialogue boxes, character sprites
and interface assets.

Ensure visitors can read the project information without
having to wait for the entire dialogue animation.

# 4. CV Section

Add a dedicated CV page (`html/cv.html`; the portfolio keeps separate pages),
accessible from the navbar and the Home CV button.

## 4.1 Normal Mode

- Present my existing CV in a clean, professional layout.
- Use the light blue visual identity of the CV and portfolio.
- Reuse verified information from the existing CV, including education,
  experience, skills and contact information where already provided.
- Provide a clearly visible link to view or download the existing CV file,
  if that file is available in the project.
- Ensure the layout is readable on desktop, tablet and mobile.
- Layout: two columns on tablet and desktop, one column on mobile.
  - Left: a dark-blue (`#0f4c5c`) profile card with the label "Curriculum
    Vitae", my name, the short intro and a white "CV downloaden (PDF)"
    button (`images/CV_ArneVanGorp.pdf`, downloadable); below it a Contact
    card (phone, e-mail, location, with icons) and a Talen card (Nederlands
    – Moedertaal, Engels – Goed, with level dots).
  - Right: Educatie and Studentenwerk cards (each a small vertical list with
    dot markers and gold dates), then "Vaardigheden & soft skills" as chips.

## 4.2 Pixelated Mode

- Present the same CV information in an original game-inspired layout,
  such as a simple character profile or player information screen.
- Preserve readability and professional content; avoid unnecessary game UI.
- Retain access to the same original CV file where available.
- Keep the blue palette and the established Generation V overworld-inspired
  visual style consistent with the rest of the portfolio.
- Layout: a "player profile" card on the left (on top on mobile) with the
  pixel character idling on a small strip of grass, my name in capitals,
  "Webdesigner & IT-student" and a "CV downloaden" button. Next to it,
  square-cornered panels with a dark outline: Educatie, Studentenwerk,
  Vaardigheden & soft skills, Talen and Contact.
- No stat bars, levels or invented numbers; only the existing CV information.
- Build both modes from one HTML structure that is styled per mode.

Do not invent personal details, qualifications, work experience or skills.
If the CV file or required information is missing, request it before
implementing the missing content.

# 4.5 404 Page — Runner Level

The 404 page (`html/404.html`) keeps its existing car animation in normal
mode. In pixelated mode, replace the car scene with a small playable runner
level, "Level 4-0-4", built in the same style and with the same assets as the
pixel-mode timeline level on the About page.

- Show the "404" heading, the short message and the "Terug naar huis" button
  immediately above the level (no waiting for the car animation).
- Scenery: light-blue sky with clouds, green hills, and a ground of grass on
  brown brick blocks (`level-sky`, `level-clouds`, `level-hills`,
  `level-ground`), with a few floating gold blocks (`level-block`) as
  decoration. Clouds and hills scroll slower than the ground (parallax).
- Gameplay: the pixel character runs to the right by itself (side-run frames).
  The visitor jumps with Space, Arrow Up or W, or by clicking/tapping the
  level. Obstacles are brick stacks (one or two blocks high; the character can
  land on top of them) and gaps in the ground. Running into the side of a
  brick stack or falling into a gap shows "Au! Bijna." with an "Opnieuw"
  button that restarts the level.
- Every jump must be clearly possible: gaps are at most 2 tiles wide and the
  jump is high enough for a two-block stack.
- End: a checkpoint flag on a gold block. Reaching it clears the level: the
  flag and block turn teal (like a selected timeline block), the character
  idles, and a "Level gehaald!" panel offers "Terug naar huis" and "Opnieuw".
- Start screen: a panel with "Level 4-0-4", one line of instructions and a
  "Start" button. All panel buttons use the pixel button style (12px radius).
- On screens narrower than 640px, the panels sit below the level instead of
  on top of it.
- Accessibility: the level is focusable, keyboard playable, and its state is
  announced through a polite live region. The game only moves after the
  visitor presses Start.
- Performance: load the level assets and start drawing only in pixel mode;
  stop the game when switching back to normal mode.
- Implementation: `JS/runner.js` (canvas, nearest-neighbour scaling, level
  pixels of 3px below 640px and 4px above) and the "404 PAGE" section in
  `css/style.css`.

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

The normal portfolio must remain lightweight.

- Lazy-load non-essential pixelated assets.
- Avoid loading both complete visual experiences at once.
- Pause animations outside the visible viewport.
- Optimize sprite sheets and environmental assets.
- Avoid unnecessary continuous JavaScript execution.
- Maintain smooth scrolling on mobile devices.

Do not sacrifice usability for visual effects.

# 7. Implementation Order

Use exactly two phases for future work. Review the existing implementation
first and reuse working components and assets rather than rebuilding them.

## Phase 1 — Overall Design and Visual Planning

Establish the overall visual design of everything that still needs to be
implemented or refined, with the primary focus on the complete pixelated
experience and its consistency with the normal portfolio.

- Review the existing normal and pixelated designs.
- Define the exact Generation V overworld-inspired art direction.
- Establish the shared blue visual identity and simplify visual clutter.
- Prepare design concepts or mockups for all affected sections, including
  Home, About Me, Projects, CV, navigation and footer.
- Plan the updated character, sprite reference, animations and timeline layout.
- Plan the opposite-style mode-switching button and responsive layouts.
- Identify reusable assets and any missing assets or approvals.
- Review how the normal mode can be brought up to the same visual quality
  as the existing pixelated mode.

Phase 1 is for design and planning. Do not implement the proposed features
or replace working components until the design direction is approved.

## Phase 2 — Implementation

Implement the approved designs and remaining features in the existing project.

- Refine the normal and pixelated layouts according to the approved designs.
- Implement the approved character improvements and animation changes.
- Implement the straight, faster timeline and the destination-style mode switch.
- Add the CV section in both visual modes.
- Complete or refine Home, About Me, Projects, navigation and footer as needed.
- Preserve existing functionality, content, links and working interactions.
- Implement changes in manageable steps and test each affected component.

Only work on the phase or feature explicitly requested in the current prompt.
Do not rebuild the entire portfolio in a single task or move to the next phase
without approval. Follow AGENTS.md throughout both phases.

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
| 0–1 | Idle (front, hands in pockets) | Home intro, profile picture, About timeline, CV player profile (pixel mode) |
| 2–7 | Running (side, facing right) | Home intro, About timeline in pixel mode (frame 4 is also used in the air while jumping) |
| 8 | Standing (side) / turning | Home intro |
| 9 | Standing (back) / turning | Home intro |
| 10–11 | Football shot (wind-up, strike) | Home intro |
| 12–15 | Walking (side, facing right) | Available for the updated horizontal timeline |
| 16–17 | Dialogue (front, talking) | Project popup dialogue (pixel mode) |
| 18–21 | Walking towards the viewer (front) | About timeline |
| 22–25 | Walking away from the viewer (back) | About timeline |

Also available: `ball.png` (3 rolling frames, 10 x 10 px) and `goal.png` (still + net ripple, 64 x 40 px). Use `goal.png` in the Home intro and, as a still frame, at the top of the football band on the About page (pixel mode).

## Pixel environment assets

`images/pixel/env/` — seamless tiles and small sprites for the pixel-mode home page
(grass, shore, waves, caustics, depth, rays, bubbles, fish, seaweed, seabed).
They are only downloaded when pixel mode is active.

- `grass.png`: 128 x 128 tile with randomly scattered tufts, patches and
  flowers. Use it for all pixel-mode grass: Home, the About page (including
  the "Mijn vrije tijd" band and the football band) and the CV player profile.
- About timeline level and the 404 runner level: `level-sky.png`, `level-clouds.png` (96 x 20),
  `level-hills.png` (128 x 22), `level-ground.png` (16 x 16, grass on brick
  blocks), `level-block.png` (12 x 12, gold checkpoint) and
  `level-block-on.png` (12 x 12, teal "used" block).
Retain this behaviour when refining the environments.

## Section-specific colours

- `#A50044` (garnet) and `#004D98` (blue): approved only for the FC Barcelona hobby band on the About page.
