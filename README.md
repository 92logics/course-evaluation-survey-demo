# Modern Course Evaluation & Survey Platform — concept demo by 92 Logics

**This is a concept demo built by 92 Logics. It shows how a modern version of this kind of screen could look. It is an independent concept: it is not affiliated with any existing product and does not use any other company's name, design, code or data.**

Live: https://92logics.github.io/course-evaluation-survey-demo/

## What it shows

- **Mobile survey:** a phone-framed evaluation form with 1–5 rating groups, an optional comment and validation.
- **Results dashboard:** response count, overall average, recommendation rate, average score per question and rating distribution.
- **AI themes (simulated):** keyword grouping of written comments into themes such as feedback timing, materials and workload, each with an example comment.

## Concept, with example data

- All names, records and numbers are fictional and labelled **Example data** on the page.
- The "AI" panels are simple rule-based simulations that run in the browser. No AI service is called and nothing leaves the browser.
- Changes you make stay in the page only and reset on reload.
- Static HTML/CSS/vanilla JavaScript. No back end, no tracking.

## Suggested real stack

- **Front end:** ASP.NET Core with Blazor, or React.
- **Back end:** keep the existing SQL database and business logic; expose it through an ASP.NET Core API and move screens over in stages, so current accounts and links keep working.
- **AI features:** an optional service layer that drafts summaries or flags for a person to review before anything is sent or saved.

## Accessibility

Responsive layout for phones, tablets and desktops; labelled form fields; keyboard-operable tabs (arrow keys) and controls; visible focus styles; colour contrast chosen for WCAG AA.

## Contact

92 Logics
Qaiser Mehmood, CEO
Email: cowork@92logics.com
Phone: +92 330 6669292
Web: https://www.92logics.com

© 2026 92 Logics. MIT licence.
