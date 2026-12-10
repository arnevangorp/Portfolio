# CONTENT.md — Personal Portfolio

The content plan of my portfolio: what is on the site, for whom, and in which order.
Every section has a goal, for whom, its core message, its content and the action for the visitor. The order follows what the visitor needs first.
Update it when the structure changes, not for every text change.
The texts themselves live in the site: in the HTML pages and, for the projects, in `JS/data/projects.js`.

## 0. Overview

**Who I am:** Arne Van Gorp, Applied Computer Science student (Application Development) at Thomas More Geel, webdesigner and IT student.

**Audience:**
- **Main:** recruiters and IT companies looking for a student, intern or junior web developer.
- **Also:** teachers, and clients who want a website.

**Core message of the whole site:** I build complete web experiences, from backend logic to a well-finished frontend. I work well in a team for real clients, and I am more than code: football, FC Barcelona, games and Pokémon cards are part of who I am.

**Form:** one pixel-art version of the site with a day theme (land and sea) and a night theme (space). Both show the same content.

## 1. Sitemap and order

| # | Page | File | Why it is in this place |
|---|------|------|-------------------------|
| 1 | Home | `index.html` | First impression: who I am and what I do within 5 seconds, then my education, and two buttons straight to the proof (projects and CV). |
| 2 | Over Mij | `html/about.html` | After "what I do" comes "who I am": how I got here (timeline) and my hobbies. It gives the projects and CV a person behind them. |
| 3 | Projecten | `html/projects.html` | The proof of my skills. Comes after Over Mij so the visitor already knows who made them. |
| 3a | Project detail | `html/project.html?p=<id>` | One project in depth, opened from the overview. Not in the menu. |
| 4 | CV | `html/cv.html` | Last in the menu: everything in one place for a recruiter who is ready to decide, with a PDF to download. |
| — | 404 | `html/404.html` | Catches wrong links and sends the visitor back home (with a small game). |

The navigation (header) and the footer are on every page.

## 2. Home

### 2.1 Introduction (hero)
- **Goal:** the visitor knows within 5 seconds who I am and what I do.
- **For whom:** every visitor, especially a recruiter seeing the site for the first time.
- **Core message:** "I am Arne, an IT student who builds web applications from backend to frontend; a satisfied client is what matters most to me."
- **Content:** name, role (Webdesigner & IT-student), short introduction, profile photo (click to swap with my pixel character), short intro animation.
- **Action:** go to my projects or my CV (via the menu or the buttons further down); click my photo to see my pixel character.

### 2.2 Education (Mijn Opleiding)
- **Goal:** show my educational background.
- **For whom:** recruiters checking my level and direction.
- **Core message:** I came from a technical secondary school and chose IT with full conviction.
- **Content:** two cards, one per school (secondary school and my current bachelor), each with period, school, programme and a short text.
- **Action:** scroll on to the projects and CV buttons.

### 2.3 Projects and CV
- **Goal:** send the visitor on to the proof.
- **For whom:** visitors who want to see my work.
- **Core message:** curious? Here is what I made and who I am on paper.
- **Content:** heading, short text, buttons "Bekijk mijn projecten" and "Bekijk mijn CV".
- **Action:** open the projects or the CV.

## 3. Over Mij

### 3.1 Introduction
- **Goal:** show there is a person behind the code.
- **For whom:** recruiters and teams checking whether I fit.
- **Core message:** "Meer dan alleen code": I chose this study out of real interest in websites and web applications.
- **Action:** read on through the timeline.

### 3.2 Timeline (Mijn Parcours)
- **Goal:** show how I got here, in chronological order.
- **For whom:** recruiters who want to understand my choices.
- **Core message:** I switched from mechanics to IT because it is my passion, and I know what I want for the future.
- **Content:** the steps of my studies in chronological order, each with period, title and short text, and a highlighted last step about my future.
- **Action:** walk through the steps (on a phone with "Vorige" / "Volgende").

### 3.3 Hobbies (Mijn vrije tijd)
- **Goal:** show my personality.
- **For whom:** everyone; for a team it is a reason to get to know me.
- **Core message:** I am sporty, loyal to my club and creative.
- **Content:** four bands, each with a photo and a short text:
  - Voetbal;
  - FC Barcelona;
  - Persoonlijk Leven (gaming);
  - Verzamelen (Pokémon cards), with a link to my Collectr profile.
- **Action:** discover my hobbies and open my Pokémon collection on Collectr.

## 4. Projecten

### 4.1 Overview
- **Goal:** prove my technical skills with real projects.
- **For whom:** recruiters and IT companies.
- **Core message:** I have already worked in teams on real assignments, some with a real client, with many different technologies.
- **Content:** one grid with all projects, newest year first (not split per school year). Per project card:
  - image;
  - year;
  - badges (Schoolproject, Groepswerk or Solo);
  - title;
  - short description;
  - a few tools and skills;
  - a link to the detail page.
- **Action:** open a project.

### 4.2 Project detail
- **Goal:** show what the project was, for whom, and what I learned.
- **For whom:** a recruiter who wants to dig deeper into one project.
- **Core message:** this is the assignment, the client, the tools and the skills behind it.
- **Content:**
  - a "← Alle projecten" link back to the overview;
  - image, badges, year, title and short description;
  - a short dialogue with my pixel character about the project;
  - Opdrachtgever and Over het project;
  - Tools, Hard skills and Soft skills.
- **Fields per project** (filled in `JS/data/projects.js`): title, year, school project yes/no, group or solo, short description, description, opdrachtgever (client), tools, hard skills, soft skills, image, links (GitHub or live demo, when available).
- **Current projects:** Royal Chess Federation, Space Explorer, Feest Op Tafel, Kvv Rauw Sport Mol, MathQuest and Bella Cucina Antwerp.
- **Action:** read about the project, open its GitHub or live demo when there is one, or go back to all projects.

## 5. CV
- **Goal:** a complete professional profile in one place.
- **For whom:** recruiters who want to decide or contact me.
- **Core message:** everything a recruiter needs: education, work, skills, languages and how to reach me.
- **Content:**
  - profile (name, role, short intro) and the "CV downloaden" button (`images/CV_ArneVanGorp.pdf`);
  - contact (phone, e-mail, place);
  - talen (each language with its level);
  - educatie;
  - studentenwerk;
  - vaardigheden and soft skills.
- **Action:** download my CV as PDF or contact me by phone or e-mail.

## 6. Navigation (header)
- **Goal:** every important page within one click.
- **Content:**
  - logo and name (link to Home);
  - Home, Over Mij, Projecten, CV;
  - day/night button.
- On a phone the links are in a side menu.
- **Action:** go to another page or switch between day and night.

## 7. Footer
- **Goal:** let visitors find me on social media.
- **Content:**
  - name and role (IT-student & Webontwikkelaar);
  - links to Instagram, Facebook, LinkedIn and GitHub;
  - copyright line.
- **Action:** open one of my social media profiles.

## 8. 404 page
- **Goal:** a wrong link is not a dead end.
- **Core message:** this page does not exist, but you can go back home or play.
- **Content:**
  - "404", a short message and "Terug naar huis";
  - an optional endless level (Level 4-0-4): start, game over, score and "Opnieuw".
- **Action:** go back home or play the level.

## 9. Still missing

| What | Where | From whom |
|------|-------|-----------|
| Image or screenshot of Space Explorer | Projecten | Me / my project group |
| Image or screenshot of Bella Cucina Antwerp | Projecten | Me (solo project) |
| GitHub links and live demos per project (where they exist) | Project detail | Me / project groups |
| My own contribution per group project | Project detail | Me |
| Check: introduction text, timeline and future step still correct | Home, Over Mij | Me |
| Fix: start year of Vito Hoogstraten is 2017 on Home but 2018 on Over Mij and the CV | Home, Over Mij, CV | Me |
| Check: social media URLs and the year in the footer copyright (now 2025) | Footer | Me |
| Check: CV PDF matches the CV page | CV | Me |

## 10. Sources

Images and texts that I did not make myself, and where they come from.

| What | Where on the site | Source |
|------|-------------------|--------|
| Font **Roboto** | Body text | Google Fonts, SIL Open Font License (files in `fonts/roboto/`, licence in `OFL.txt`) |
| Font **Pixelify Sans** | Titles, navigation, buttons | Google Fonts, SIL Open Font License |
| Logo of the **Royal Belgian Chess Federation** (KBSB / FRBE / KSB) | Project image `images/projects/chess.webp` | The federation (our client); used to show the project |
| Logo of **Feest Op Tafel** | Project image `images/projects/Feest.png` | The shop of our teacher (the client) |
| Logo of **KVV Rauw Sport Mol** | Project image `images/projects/Mol.png` | The football club; used to show the project |
| **MathQuest** image | `images/projects/MathQuest.png` | Arne Van Gorp (our project) |
| **FC Barcelona** crest (on my shirt in the photo) | Hobby photo `images/general/barca.webp` | Crest: trademark of FC Barcelona. Photo: Arne Van Gorp |
| **Pokémon card Aegislash** | Hobby photo `images/general/aegislash.webp` | Card artwork © Nintendo / Creatures / GAME FREAK / The Pokémon Company. Photo: Arne Van Gorp |
| Other photos (`me.webp`, `sport.webp`, `fun.webp`) | Home, Over Mij | Arne Van Gorp |
| Social media icons (Instagram, Facebook, LinkedIn, GitHub) | Footer | Brand logos (trademarks) of those companies, as SVG in `JS/components/site-footer.js` |
| Icons on the CV (phone, mail, place, download) | CV | Heroicons (MIT licence) |
| Pixel art: character, astronaut, ball, goal, scenery, planets, octopus, level tiles (`images/pixel/`) | Whole site | Arne Van Gorp, made with the help of AI (Claude) |
| Logo "AVG" (`favicon.svg`, `images/general/logo*.png`) | Header, browser tab | Arne Van Gorp |
| Collectr | Link at Verzamelen | External site, my own collection profile |
| All texts | Whole site | Arne Van Gorp |

## 11. Content rules
- Only use content that is true and verified; do not invent personal information, qualifications, projects, links or technologies.
- Mark missing content in §9 instead of filling it with placeholder text.
- Add every external image or text to §10, with its source.
