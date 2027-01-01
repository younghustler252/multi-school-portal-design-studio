# SchoolOS application shell — prototype specification

**Status:** Revised visual direction; prototype remains unapproved  
**Branch:** `prototype/mobile-first-shell-v1`  
**Date:** 2027-01-01

## Visual reference and design intent

The first shell was rejected as too generic and too similar to a standard SaaS dashboard. The revised direction uses the Preskool school-management ERP dashboard as a visual reference:

https://preskool.dreamstechnologies.com/html/index.html

The goal is not to copy Preskool's proprietary template or reproduce its screens. Use its product-specific visual language as inspiration: a recognisable school workspace, grouped module navigation, school/session context, prominent quick actions, richer dashboard widgets, compact operational summaries and a more deliberate information hierarchy.

SchoolOS must retain its own product identity, workflows, roles, scope and teal design foundation.

## Revised application shell

### Desktop

- Full-height left navigation with grouped school-management modules rather than a short generic SaaS menu.
- School identity and campus context near the top of the sidebar.
- Navigation groups reflect SchoolOS scope: workspace, people/admissions, academics, finance, insights and settings.
- Top utility bar includes page context, role preview, academic-year selector, search, notifications and account identity.
- Main dashboard begins with a contextual welcome/title row and visible primary action.
- Quick-action strip exposes common school tasks.
- Dashboard uses a deliberate multi-panel composition rather than a uniform row of generic KPI cards.
- Panels include class distribution, attendance, enrolment trend, school highlights, recent records, activity, fee collection and upcoming dates.
- Use compact labels, meaningful status treatments and a restrained mix of teal, purple, orange and blue accents while keeping teal as the primary brand colour.

### Mobile

- Sidebar becomes a slide-in navigation drawer opened from the compact top bar.
- Persistent role-aware bottom navigation keeps the most-used destinations available.
- Secondary modules remain in the drawer / More destination.
- Dashboard panels stack vertically; KPI cards remain two-column only where labels and values remain readable.
- Quick actions can scroll horizontally without causing page-level horizontal overflow.
- Safe-area insets are respected.

### Tablet

- Sidebar remains available at a reduced width in the current prototype.
- Dashboard grids progressively collapse from multi-column to two-column layouts.
- Tablet navigation and density still require a dedicated review pass.

## Role configurations

| Persona | Navigation emphasis | Dashboard emphasis |
|---|---|---|
| School administrator | Students, teachers, classes, attendance, exams, report cards, fees, expenses, analytics and school settings | Enrolment, attendance, class distribution, fee collection, school activity and upcoming dates |
| Teacher | My classes, attendance, assignments, results and messages | Class activity, students, tasks, teaching groups and timetable |
| Parent | Academics, attendance, payments and messages | Children, progress, attendance, fee balance and school updates |

The role selector is a prototype-only preview control. Navigation visibility is a usability choice, not an authorization boundary; server-side permissions remain authoritative.

## Interaction included

- Role selector switches administrator, teacher and parent sample dashboards.
- Sidebar groups and destinations are generated from role configuration.
- Mobile menu opens and closes the navigation drawer.
- Selecting a navigation destination updates the active state and page context.
- Responsive layouts for desktop, tablet and mobile.
- Visible focus styles and reduced-motion handling.

## Product scope guardrails

Preskool contains many modules that are not currently part of the SchoolOS approved scope. Do not copy its entire navigation catalogue. The prototype should only represent current SchoolOS domains and plausible near-term workflows already present in the product roadmap.

Do not add library, transport, hostel, cafeteria, biometric, AI, payroll or other modules merely because they appear in the reference template. Such modules require separate roadmap approval.

## Prototype limitations

- All displayed school names, people, metrics and records are synthetic demonstration data.
- Search, notifications, export, quick-add actions, panel links and help centre are visual placeholders.
- No authentication, tenant resolution, authorization, persistence, API calls or backend integration.
- No real student or school information is represented.
- Charts and percentages are illustrative, not backed by real datasets.
- The prototype is a design artifact only and must not be copied into the production application before design approval.
- Full browser rendering and responsive QA have not yet been completed.

## Review checklist

- [ ] Review the overall visual resemblance to the requested school ERP reference without copying its proprietary template.
- [ ] Inspect 360px and 390px mobile widths; check no page-level horizontal overflow.
- [ ] Inspect tablet widths around 768px and 1024px.
- [ ] Inspect desktop widths around 1280px and 1440px.
- [ ] Review sidebar grouping, naming and information architecture against the SchoolOS roadmap.
- [ ] Review administrator, teacher and parent navigation labels and priorities.
- [ ] Review dashboard density, panel ordering and information hierarchy for each persona.
- [ ] Validate colour contrast for actual text, status, focus and control combinations.
- [ ] Review mobile drawer and bottom-navigation usability.
- [ ] Review screen-reader names, keyboard order and focus visibility.
- [ ] Record product-owner changes before calling any foundation approved.
