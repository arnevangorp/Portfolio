# AGENTS.md — Personal Portfolio

## 1. Project Overview

This project is my personal portfolio as an Applied Computer
Science student.

The portfolio is a manually developed static website using:

- HTML
- CSS
- JavaScript (Vanilla JS)
- Tailwind CSS as the primary styling library

The purpose of this portfolio is to showcase my personality,
technical skills, education, experience, projects and hobbies.

My hobbies should be incorporated into the website through
both visible design elements and subtle, discoverable Easter
eggs.

The portfolio should feel personal, creative, professional
and original. It should not look like a generic AI-generated
portfolio or a standard website template.

## 2. Context and Instructions

ALWAYS read CONTEXT.md before starting any implementation,
design modification or feature development.

CONTEXT.md contains:

- Current project context
- Specific implementation prompts
- Design direction
- Approved colour palettes
- Approved typography
- Inspiration sources
- Feature requirements
- Design references
- Additional project-specific information

AGENTS.md defines the permanent project rules.
CONTEXT.md defines the current task and design context.
CONTENT.md defines the current information needed in the prograù

Both files must be respected during development.

If instructions conflict, ask for clarification instead of
making assumptions.

Do not modify AGENTS.md without my explicit permission.

Do not overwrite existing prompts or information inside
CONTEXT.md without permission.

## 3. Technology Restrictions

- Use HTML, CSS and Vanilla JavaScript.
- Prefer Tailwind CSS for styling whenever practical.
- Use custom CSS when Tailwind CSS is insufficient.
- Do not introduce React, Vue, Angular or other frameworks.
- Do not install additional libraries without permission.
- Avoid unnecessary dependencies.
- Keep the project lightweight and easy to maintain.
- Reuse existing components, styles and functionality.
- Do not unnecessarily restructure the project.

## 4. General Design Rules

- Every button must have a border-radius of exactly 12px.
- Maintain consistent spacing throughout the website.
- Establish a clear visual hierarchy.
- Use whitespace intentionally.
- Avoid overcrowded sections.
- Avoid unnecessary decorative elements.
- Do not add curved text unless explicitly requested.
- Do not add unnecessary badges, labels or tags.
- Do not add decorative section numbers unless requested.
- Avoid repetitive section layouts.
- Avoid generic AI-generated design patterns.
- Prioritize originality and personality.
- Do not ad gradients unless i asked.

Every design element should have a clear purpose.

## 5. Colours and Contrast

I will provide the initial colour palette in CONTEXT.md
or through my instructions.

- Only use the approved colour palette.
- Do not introduce additional colours without permission.
- If an additional colour would improve the design,
  explain why and provide its HEX value before using it.
- Reuse existing colour variables wherever possible.
- Maintain a minimum contrast ratio of 3.5:1 for
  important visual elements.
- Maintain a minimum contrast ratio of 4.5:1 for
  normal-sized readable text.
- Decorative, non-essential elements may have lower
  contrast when accessibility is not affected.
- Ensure buttons, links and navigation remain readable.

Use visual contrast between different website sections.

Do not make the entire website consist of one background
colour. Create variation through approved colours,
backgrounds, imagery, spacing and composition.

Do not introduce unnecessary gradients.

## 6. Typography

At the beginning of the project, I will provide the
font family or combination of font families.

These will be documented inside CONTEXT.md.

If no font has been specified:

- Inform me that typography has not been defined.
- Ask which font I want to use.
- Do not independently select a new font.

Maintain consistency in:

- Font families
- Font weights
- Heading hierarchy
- Line heights
- Letter spacing
- Text sizes

Do not introduce additional fonts without permission.

## 7. Icons

Do not add unnecessary icons.

Before introducing a new icon, ask for my permission.

Explain:

- Which icon you want to use.
- Where the icon will be placed.
- Which icon library it belongs to.
- Why it improves the interface.

Do not use icons purely to fill empty space.

Prefer clear typography over unnecessary icons.

Previously approved icons may be reused consistently.

Do not use emojis as replacements for professional
interface icons unless explicitly requested.

## 8. Inspiration and Originality

Inspiration sources will be provided inside CONTEXT.md
or through direct instructions.

These sources may include:

- Websites
- Screenshots
- Images
- Animations
- UI concepts
- Design references

Use these sources as inspiration only.

NEVER:

- Directly copy an entire website.
- Recreate another website pixel for pixel.
- Copy proprietary source code.
- Use copyrighted artwork without appropriate permission.
- Copy distinctive branding or visual identities.
- Copy entire layouts or animations without adaptation.

Instead, identify the underlying design principles and
adapt them into an original implementation that fits
my personal portfolio.

If an external asset is required, explain its source
and licensing conditions before including it.

## 9. Responsive Design

EVERY implementation must support:

- Mobile devices
- Medium-sized screens and tablets
- Desktop computers

Use a mobile-first approach with Tailwind CSS.

Test representative screen widths:

- 320px
- 375px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

Ensure that:

- No unnecessary horizontal scrolling occurs.
- Text remains readable.
- Buttons are easy to interact with.
- Navigation remains accessible.
- Images scale correctly.
- Popups and modals fit the viewport.
- Animations work correctly on smaller screens.
- Touchscreen interactions do not rely on hovering.

Do not simply shrink the desktop layout.

Adapt the composition and functionality for each
screen size where necessary.

## 10. Animations and Interactions

Animations should make the website feel interactive,
polished and alive without becoming distracting.

- Use smooth and purposeful transitions.
- Prefer CSS animations when possible.
- Use JavaScript for more complex interactions.
- Avoid excessive bouncing, scaling or movement.
- Avoid unnecessary entrance animations.
- Do not animate every element on the page.
- Maintain good scrolling performance.
- Respect prefers-reduced-motion.
- Ensure important content remains accessible
  when animations are disabled.

Animations should support the design, not dominate it.

Do not introduce external animation libraries
without permission.

## 11. Personality and Easter Eggs

This portfolio should reflect both my professional
skills and my personal interests.

Hobbies may be incorporated through:

- Interactive elements
- Hidden interactions
- Custom illustrations
- Subtle visual references
- Unique animations
- Discoverable Easter eggs
- Small optional experiences

These elements should feel intentional and original.

Easter eggs must not:

- Interrupt the normal user experience.
- Block access to important information.
- Negatively affect website performance.
- Make the portfolio feel unprofessional.
- Break responsive layouts.

Do not invent personal interests, achievements or
information about me.

Use the information provided in CONTEXT.md.

## 12. Accessibility and User Experience

- Use semantic HTML.
- Maintain a logical heading hierarchy.
- Add meaningful alt text to relevant images.
- Support keyboard navigation.
- Provide visible keyboard focus states.
- Ensure buttons and links have clear purposes.
- Make interactive elements accessible.
- Avoid relying exclusively on colour.
- Avoid interactions that only work with a mouse.
- Ensure important information is easy to find.

The website must remain usable without requiring
the visitor to discover hidden interactions.

## 13. Performance

The portfolio should load quickly and remain
responsive on mobile devices.

- Optimize images and other assets.
- Prefer WebP or AVIF where appropriate.
- Lazy-load non-critical images.
- Avoid unnecessarily large files.
- Avoid excessive JavaScript.
- Avoid unnecessary network requests.
- Prevent layout shifts.
- Avoid expensive animations.
- Do not introduce unnecessary dependencies.

Performance must not be sacrificed for decorative
elements.

## 14. Code Quality

- Write clean and understandable code.
- Use descriptive variable and function names.
- Avoid duplicated logic.
- Reuse existing CSS classes and design tokens.
- Separate functionality from styling where practical.
- Remove unused code introduced during implementation.
- Follow the existing project structure.
- Only add comments when they provide useful context.
- Never expose secrets or sensitive information.

Do not overengineer simple functionality.

## 15. Existing Functionality

Before implementing changes, inspect the existing
project files and functionality.

- Do not break working functionality.
- Do not modify unrelated sections.
- Do not remove existing features without permission.
- Do not overwrite personal content.
- Do not replace entire files unnecessarily.
- Do not perform unrelated refactoring.

If a requested feature requires significant structural
changes, explain the impact before implementing it.

## 16. AI Communication and Permissions

Ask for permission before:

- Introducing new icons.
- Introducing unapproved colours(mostly meant with new colors not versions of colors that are already in it like lighter version of purple etc are possible but not the oppsoite like yellow for example)
- Changing typography.
- Installing new libraries.
- Adding external assets.
- Making major architectural changes.
- Removing existing functionality.
- Introducing major design elements outside the scope.

Do not ask unnecessary questions when the required
information is already available in CONTEXT.md.

For ordinary implementation decisions within the
approved design and technical rules, proceed without
unnecessary confirmation.

Do not invent information about the portfolio owner.

## 17. Implementation Workflow

Before implementation:

1. Read AGENTS.md.
2. Read CONTEXT.md.
3. Inspect the existing project files.
4. Understand the requested changes.
5. Check the existing design system.
6. Identify decisions requiring permission.

During implementation:

1. Follow the approved design direction.
2. Reuse existing functionality.
3. Maintain responsive behaviour.
4. Maintain accessibility and performance.
5. Keep changes limited to the requested scope.

After implementation:

1. Check mobile, tablet and desktop layouts.
2. Check for JavaScript errors.
3. Check buttons, links and interactions.
4. Check colour contrast.
5. Verify existing functionality still works.
6. Summarize the implemented changes.
7. Mention any limitations or unresolved issues.

Do not claim that something has been tested unless
it has actually been tested.

## 18. Context Maintenance

Treat CONTEXT.md as the central source of
project-specific information.

Whenever a task is completed:

- Identify important new technical decisions.
- Identify approved design changes.
- Identify newly implemented features.
- Identify relevant limitations.

Suggest updates to CONTEXT.md when necessary.

Do not record proposed ideas as completed features.

Do not change approved requirements or overwrite
existing context without permission.

## 19. versions
from every version of context.md make 3 possible solution same thing but yet very different in design. make this possible with button on screen gving you the option to change