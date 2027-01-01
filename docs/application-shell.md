# SchoolOS application shell — workspace-based admin concept

**Status:** Revised concept for product-owner review; not approved  
**Branch:** `prototype/mobile-first-shell-v1`  
**Updated:** 2027-01-01

## Reference study

Reference supplied by the product owner:
https://preskool.dreamstechnologies.com/html/index.html

The supplied screenshot and reference page were reviewed. The useful design characteristics are:

- A persistent, substantial left navigation with grouped domain modules.
- A clear school identity / campus switcher near the top of the sidebar.
- A slim utility header with prominent search, compact icon actions and a recognisable user profile.
- Strong page titles and contextual breadcrumbs.
- A school-context welcome panel with a distinct icon block and direct operational actions.
- Dashboard cards with visible borders, purposeful spacing and a more confident typographic hierarchy.
- Distinctive highlight panels and richer dashboard widgets instead of a repeated grid of identical generic KPI tiles.
- A coherent profile dropdown / account area rather than a text-only avatar placeholder.

The SchoolOS concept should learn from this craft and information hierarchy without copying the template, branding, exact composition or its full module catalogue.

## Key product decision: one application, multiple workspaces

A school administrator has several substantial responsibilities. A single flat sidebar containing every function becomes difficult to scan, while separate applications for each department fragment the school context and create unnecessary navigation overhead.

The proposed model is **one SchoolOS application with switchable management workspaces**.

A workspace selector in the topbar switches the administrator's working context. The sidebar then changes to show the navigation for that domain. The user remains in the same school, tenant, account and application shell.

### Proposed workspaces

| Workspace | Purpose | Example navigation |
|---|---|---|
| School overview | Cross-school situational awareness and shortcuts | Dashboard, calendar, students, teachers, admissions, academics, finance, analytics |
| Finance management | Day-to-day school finance | Finance dashboard, fee structures, invoices, receipts, fee collection, payment records, reconciliation, expenses, ledger, financial reports |
| Academic management | Academic administration | Classes, subjects, timetable, lesson plans, assignments, attendance, examinations, report cards, academic analytics |
| People & HR | Student and workforce records | Student directory, admissions, student records, teachers, staff, leave and attendance, roles |
| School operations | Day-to-day administration | Calendar, attendance, announcements, documents, communication, settings |
| Reports & analytics | Cross-domain reporting | Enrolment, finance, attendance and academic reports |

These are proposed navigation groupings, not a request to implement every listed function immediately. The final menu must be reconciled against the approved SchoolOS roadmap and implemented capabilities.

### Workspace behaviour

- The selector displays the current workspace clearly.
- Selecting a workspace updates the sidebar navigation and page context without a full application switch.
- The school/campus identity remains visible and independent of workspace selection.
- The academic-year control remains a global context control where relevant.
- Search, notifications, messages and account access remain in the global topbar.
- Workspace selection is a navigation convenience, not a permission boundary. Backend authorization remains authoritative.
- Users only see workspaces and actions permitted by their role and school configuration.
- Deep links should resolve to the correct workspace context.
- Preserve useful page context when switching back and forth where practical; do not unexpectedly discard unsaved work.

## Visual direction revision

The first prototypes were judged too generic, too small in typography and visually muted. The current concept changes the visual language:

- More confident blue / indigo as the primary interactive accent, with distinct cyan, violet, green and amber data accents.
- Stronger heading and body hierarchy.
- Larger sidebar labels, controls, card headings, metadata and KPI values.
- Nunito Sans as the prototype font candidate, replacing the previous Plus Jakarta Sans candidate for this exploration.
- Real line icons through Lucide rather than Unicode glyphs / emoji-like substitutes.
- Portrait photography for administrator identity and avatars rather than initials in coloured circles.
- Clearly outlined cards, slightly more defined elevation, larger radii on major containers and carefully structured panels.
- A more expressive welcome panel and stronger operational action buttons.

Colour and font changes are exploration candidates. They are not yet approved foundations. Verify all text and icon contrast in the rendered design.

## Current prototype contents

File: `prototypes/application-shell-v1/index.html`

- School overview workspace with enrolment, attendance, staff, finance snapshot, capacity, trend and activity panels.
- Finance management workspace with finance KPIs, recent invoices and finance shortcuts.
- Topbar workspace selector with School overview, Finance management, Academic management, People & HR, School operations and Reports & analytics options.
- Sidebar changes by selected workspace.
- Search field, global calendar/messages/notifications controls and account portrait.
- School/campus selector visual.
- Responsive sidebar drawer for narrower screens.
- Responsive dashboard grids and reduced-motion support.

The workspace selector and sidebar navigation are prototype interactions. Other visible controls are mostly visual examples, not fully wired product functionality.

## Persona / role model

This prototype now focuses on the administrator's multi-domain work. It does not remove the need for separate teacher and parent experiences. Those should be designed as role-specific product surfaces with the same shared component system, but should not be squeezed into the administrator's navigation model.

## Scope guardrails

- Keep the concept within SchoolOS roadmap scope.
- Do not import Preskool-only modules such as transport, hostel, cafeteria, library, biometric access or AI features without product-roadmap approval.
- Do not imply that illustrative finance data is real.
- Do not treat workspace visibility as authorization.
- Do not transfer the prototype directly into the production application before explicit design approval.

## Prototype data and limitations

- School, staff, student, invoice and finance records are synthetic examples.
- The administrator portrait is a stock-photo placeholder, not a real SchoolOS user.
- External Google Fonts, Lucide and image assets require network access.
- The prototype has no authentication, tenant resolution, API calls, persistence, real permission checks or real finance calculations.
- Search, quick actions, notifications, profile and many panel links are visual placeholders.
- Browser-based visual QA at all target breakpoints remains outstanding.

## Review checklist

- [ ] Is workspace switching clearer than a flat all-modules sidebar?
- [ ] Does the current workspace remain obvious at all times?
- [ ] Are global controls clearly separated from workspace-specific navigation?
- [ ] Does switching workspaces preserve school/campus context?
- [ ] Are workspace contents consistent with the SchoolOS roadmap?
- [ ] Is the typography now comfortably readable at desktop and mobile sizes?
- [ ] Are the blue/indigo palette and data accents more distinctive without becoming noisy?
- [ ] Do the iconography, portrait imagery, borders, radii and card treatments feel cohesive?
- [ ] Review 360px, 390px, 768px, 1024px, 1280px and 1440px layouts.
- [ ] Validate contrast, keyboard focus, screen-reader names and mobile drawer behaviour.
- [ ] Review administrator overview and finance workspace before designing teacher/parent screens.



## Code-structure and navigation correction — 2027-01-01

The prototype source has been cleaned up without changing the visual direction.

### File structure

- `prototypes/application-shell-v1/index.html` — semantic page structure and content.
- `prototypes/application-shell-v1/styles.css` — stylesheet, responsive rules and reduced-motion handling.
- `prototypes/application-shell-v1/app.js` — workspace configuration, sidebar rendering and interactions.

The HTML now references the external stylesheet and script. Keep future styling and behaviour changes in their respective files; do not re-inline them into the HTML.

### Navigation bug fixed

The previous renderer marked the first navigation item in every group as active. This caused multiple active items in the sidebar at the same time.

The corrected renderer tracks a single `activeNavigationItem` for the current workspace. Only the matching navigation button receives the `active` class and `aria-current="page"`. Switching workspaces resets the active item to the first item in that workspace.

### Incomplete workspace state

Only the School overview and Finance management content panels are currently designed. Selecting another workspace previously hid both panels and left an empty content area. A clearly labelled workspace-preview state now appears instead. This is intentional and avoids presenting another workspace's content under the wrong heading.

### Validation performed

- Confirmed the HTML references both external assets.
- Confirmed the CSS opening and closing brace counts match.
- Confirmed the active navigation logic no longer marks the first item in every group.
- Confirmed the workspace-preview state is wired for workspaces without detailed screens.
- Full browser execution, responsive rendering and interactive QA are still outstanding; source checks are not a substitute for browser testing.


## SchoolOS source-branch alignment — 2027-01-01

The prototype navigation was reconciled against `younghustler252/multi-school-portal` branch `refactor/modules`, snapshot commit `03d4d439293a0e33daca6a9240442cb57eab7fab`.

See [SchoolOS feature inventory](schoolos-feature-inventory.md) for the module-by-module inventory, role implications, exclusions and verification caveats.

### Navigation corrections

Removed generic or unsupported destinations from the previous menu, including standalone academic analytics, timetable, lesson plans and assignments. Replaced broad placeholder labels with source-backed module concepts.

The current prototype navigation now represents:
- School overview: school dashboard, sessions/terms, branches, students, guardians, staff, classes/subjects, enrolment, attendance, grades, report cards, finance modules, notifications, automation, audit, settings and roles.
- Finance management: fee types/structures, discounts, invoices, instalments, adjustments, statements/reports, payments, receipts/allocations, credit/refunds, gateway settlements, ledger, periods, bank reconciliation, vendors, expenses, budgets, recurring expenses, payroll, salary transfers and finance policies.
- Academic management: sessions/terms, classes/subjects, enrolment/promotion, attendance, teaching assignments, grading and report cards.
- People management: student records/admissions/import/transfers/graduation, guardian relationships/invitations, staff, branch assignments and portal roles.
- School administration: branches, school settings, roles/permissions, notifications, message templates, automation and audit.

### Product architecture and permissions

SchoolOS is a modular monolith with a separate Next.js web app and Express API. Its tenant model is PostgreSQL schema-per-school. The frontend must not treat role labels or navigation visibility as authorization. The actual permission model uses school/platform realms, scopes and separate plan entitlements.

Default-role distinctions matter:
- Principal has oversight and approval/sign-off capabilities, but default access to change school configuration, message templates and automation was revoked.
- Bursar has finance capabilities and narrow student lookup, not full student-record or enrolment-list access by default.
- Teacher, student and guardian experiences must remain permission-, assignment- and relationship-scoped.

### Workspace selector status

The topbar workspace selector remains a **design exploration**, not a confirmed existing SchoolOS product feature. The branch documentation describes permission-driven web navigation; the actual web navigation model still needs direct source inspection before this selector can be accepted. Do not represent the workspace selector as an already implemented application feature.

### Feature maturity warning

A backend module and route mount do not establish that a matching web page exists or that the workflow is production-ready. Many module guides explicitly list pending runtime, migration, HTTP, provider, concurrency or integration verification. Prototype destinations are therefore a product-scope map, not a release-readiness statement.
