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
sections.

Always follow the rules defined in AGENTS.md.

# 0. Design System

## Colour Palette

Use the existing colours of the portfolio as the foundation.

if you want to use colours that arent in the current css files let me know and il give you permission to add specific colours

Do not introduce additional colours without permission.

## Typography

- Normal mode: [FONT NAME]
- Pixelated mode: [FONT NAME]

Ask for clarification if these fonts have not been defined.

# 0.1 Normal and Pixelated Modes

The portfolio contains two different visual experiences.

## Normal Mode

A professional, modern and personal portfolio with creative
animations and subtle references to my hobbies.

This is the default experience for new visitors.

## Pixelated Mode

An alternative experience heavily inspired by the visual
atmosphere of Pokémon Black and White.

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
- Allow visitors to switch back at any moment.
- Preserve the current section when switching modes.
- Save the selected mode using localStorage.
- Avoid unnecessary page reloads.
- Use a short visual transition between both modes.

The pixelated mode must also work on mobile and tablet.

# 0.2 Navigation

Keep the existing navbar colour and general visual identity.

Improve its responsiveness for mobile and tablet devices.

Desktop:
- Keep the existing navigation structure.
- Add a mode-switching button at the end of the navbar.

Mobile and tablet:
- Use a hamburger menu where necessary.
- Open the navigation inside a sidebar.
- Keep the mode-switching functionality accessible.
- Close the sidebar after selecting a navigation item.

Create a pixelated variant of the navbar that matches the
alternative portfolio experience.

# 0.3 Footer

Keep most of the existing footer content and structure.

Improve its responsiveness where necessary.

Create a pixelated variant that visually matches the
alternative portfolio mode.

Do not unnecessarily change the existing content or links.

# 1. Home Section

## 1.1 Hero Section

The home section creates the first impression of the
portfolio owner.

### Introduction Animation

Create an original pixelated character representing me.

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

No major redesign is currently required for normal mode.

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
lighting effects and environmental details.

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

# 2. About Me Section

This section provides more information about my personality,
background, hobbies and interests.

## 2.1 Timeline

Improve the existing timeline with an interactive
pixelated character.

The character should be a smaller version of the
character used in the home section.

When a visitor hovers over a timeline milestone:

- The character walks towards that milestone.
- The corresponding walking animation is played.
- The character stops at the selected milestone.
- An idle animation begins.

On mobile devices, use taps instead of hover interactions.

The character interaction must be available in both
normal and pixelated mode.

In pixelated mode, transform the timeline into an
explorable terrain-like environment.

The timeline must remain readable and functional
without animations.

## 2.2 Hobbies and Free Time

Give each hobby its own visual identity.

Each hobby should have a theme that represents the
corresponding interest.

The transitions between hobbies should feel intentional
without making the section visually inconsistent.

Create both normal and pixelated variants.

Do not invent additional hobbies or personal information.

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

# 4. Asset Consistency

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

# 5. Performance

The normal portfolio must remain lightweight.

- Lazy-load non-essential pixelated assets.
- Avoid loading both complete visual experiences at once.
- Pause animations outside the visible viewport.
- Optimize sprite sheets and environmental assets.
- Avoid unnecessary continuous JavaScript execution.
- Maintain smooth scrolling on mobile devices.

Do not sacrifice usability for visual effects.

# 6. Implementation Order

Implement the portfolio in separate stages.

Phase 1:
- Analyse the existing portfolio.
- Establish the shared design system.
- Improve responsiveness.
- Implement the mode-switching system.

Phase 2:
- Create the pixelated character.
- Implement the home introduction animation.
- Implement the profile picture interaction.

Phase 3:
- Implement the pixelated home environment.
- Implement the underwater scrolling experience.

Phase 4:
- Improve the About Me section.
- Implement the interactive timeline.
- Create hobby-themed sections.

Phase 5:
- Improve the project section.
- Implement the pixelated project dialogue system.

Phase 6:
- Complete navigation and footer variants.
- Optimize animations and assets.
- Test mobile, tablet and desktop.
- Verify existing functionality.

Only implement the phase or feature explicitly requested
in the current prompt.

Do not rebuild the entire portfolio in a single task.

# 7. Inspiration Sources

## Main Pixel-Art Inspiration

Pokémon Black and White.

Use as inspiration for:

- Character movement
- Environmental design
- Terrain
- Dialogue interactions
- Pixel-art atmosphere
- Game-inspired storytelling

Do not directly recreate existing game assets.

## Additional Inspiration

[Add websites, screenshots and animation references here.]

# 8. Current Implementation Status

Update this section after approved implementations.

- [ ] Design system
- [ ] Responsive navigation
- [ ] Mode-switching system
- [x] Pixelated character
- [x] Football introduction animation
- [x] Profile picture transformation
- [x] Underwater environment
- [x] Interactive timeline
- [x] Hobby-themed sections
- [x] Normal project popups
- [x] Pixelated project dialogue
- [ ] Pixelated footer
- [ ] Performance optimization
- [ ] Responsive testing

## Pixel character sprite sheet

`images/pixel/character.png` — 26 frames of 56 x 96 px, in this order:

| Frames | Animation | Used in |
|--------|-----------|---------|
| 0–1 | Idle (front, hands in pockets) | Home intro, profile picture |
| 2–7 | Running (side, facing right) | Home intro |
| 8 | Standing (side) / turning | Home intro |
| 9 | Standing (back) / turning | Home intro |
| 10–11 | Football shot (wind-up, strike) | Home intro |
| 12–15 | Walking (side, facing right) | Available |
| 16–17 | Dialogue (front, talking) | Project popup dialogue (pixel mode) |
| 18–21 | Walking towards the viewer (front) | About timeline |
| 22–25 | Walking away from the viewer (back) | About timeline |

Also available: `ball.png` (3 rolling frames, 10 x 10 px) and `goal.png` (still + net ripple, 64 x 40 px).

## Pixel environment assets

`images/pixel/env/` — seamless tiles and small sprites for the pixel-mode home page
(grass, shore, waves, caustics, depth, rays, bubbles, fish, seaweed, seabed).
They are only downloaded when pixel mode is active.

## Section-specific colours

- `#A50044` (garnet) and `#004D98` (blue): approved only for the FC Barcelona hobby band on the About page.
