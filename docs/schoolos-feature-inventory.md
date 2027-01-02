# SchoolOS feature inventory for design alignment

**Source repository:** https://github.com/younghustler252/multi-school-portal  
**Source branch:** `refactor/modules`  
**Branch snapshot inspected:** `2f18251b0bfb23fc89e62ba9a028efff325ffc69`  
**Review date:** 2027-01-01  
**Purpose:** Align the design-studio prototype with the SchoolOS modules and workflows actually represented in the source branch. This is a design inventory, not a release-readiness certification.

## How to read this inventory

Three distinctions matter:

1. **Route/module present:** the branch's route inventory and module documentation identify a backend module and its HTTP surface.
2. **Source-reviewed:** module documentation describes inspected source behavior, but may still list runtime, integration, migration or test gaps.
3. **Verified operationally:** requires actual build/test/database/provider/worker/runtime evidence. This design review did not execute those checks.

The existence of a module or route does not prove every screen is implemented in the web app, that every migration is deployed, or that the workflow is production-ready.

## Product architecture

- CORE / SchoolOS is a multi-tenant school-management SaaS for Nigerian primary and secondary schools.
- It is a modular monolith backend with a separate Next.js 16 / React 19 web application and shared contracts package.
- Backend stack: Express 5, TypeScript, PostgreSQL, Prisma 7, Redis and BullMQ.
- Tenant data is isolated using a separate PostgreSQL schema per school, alongside a public schema.
- School and platform administration are separate permission realms.
- School permissions use scopes including ALL, BRANCH, ASSIGNED and OWN.
- Role/persona names do not replace permission checks. Navigation must be permission-driven and backend authorization remains authoritative.
- Subscription features and limits are separate from user permissions.

## School modules represented in the branch

| Product area | Confirmed module capabilities represented in source | Design treatment |
|---|---|---|
| School profile & dashboard | School profile, verification documents, settlement/payment setup, setup checklist, dashboard sections for people, academics, fees and attendance, subject to permissions | School overview and school settings |
| Branches | Branch directory, lifecycle, plan limits and visibility scopes | Branch selector in the school shell; branch management preview |
| Staff | Staff records, branch assignment, portal access/invitations, role assignment, activation/deactivation | Staff directory and staff detail |
| Students | Directory, profile, lifecycle, graduation reversal, branch transfer, private photo, CSV template/preview/import, narrow student lookup | Student directory, admissions and import |
| Guardians | Guardian records, student links, primary relationship, invitations and guardian child view | Guardian directory and relationships |
| Classes & subjects | Classes, subjects, teaching assignments and progression | Class and subject setup |
| Enrolment | Term-specific placement, capacity, scoped lists and promotion | Enrolment and promotion |
| Sessions | Academic sessions, terms, current period and calendar events | Sessions and terms |
| Attendance | Class registers, daily marks, corrections, scopes, summaries and audit history | Attendance registers and summaries |
| Grades | Grading scales, assessment schemes, mark sheets, score entry, approval/publication and published-result access | Assessment setup and mark sheets |
| Report cards | Calculation snapshots, remarks, generation, publication/unpublication, family access, PDF rendering and notifications | Report-card workspace |
| Fees | Fee types/structures, discounts, invoices, adjustments, instalments, opening balances, late fees, ageing, defaulters, collections and statements | Fee management |
| Payments | Manual/online payment lifecycle, allocations, receipts, student credit, refunds, reversals and gateway settlement | Payment desk and payment records |
| Ledger | Chart of accounts, journals, periods, reports, integrity checks and immutable posting/reversal | Accounting |
| Expenses | Vendors, expenses/bills, approvals, outgoing payments, budgets, recurring expenses and reports | Expense management |
| Payroll | Pay components/profiles, monthly runs, payslips, loans and remittances | Payroll |
| Salary transfers | Bank salary transfers, provider state machine, reconciliation and retries | Salary transfers |
| Finance settings | School finance policy registry, defaults, validation and consumers | Finance policy settings |
| Bank reconciliation | Statement import, bank/book matching, missing entries, sign-off and reopen | Bank reconciliation |
| Finance reports | Report catalogue, financial statements, finance dashboard and CSV export | Finance reports |
| Gateway settlements | Itemized online-payment settlement reports, clearing reconciliation and settlement reversal | Gateway settlements |
| Roles & permissions | Permission catalogue, role templates, school role management, scopes and registry synchronization | Roles and permissions |
| Subscriptions & billing | Public plans, school subscription lifecycle, plan changes, invoices, payment attempts, renewals, dunning and platform billing | Platform administration; school billing entry points as permitted |
| Plans & entitlements | Platform plan catalogue and feature/limit grants | Platform administration |
| Audit | School and platform activity logs, actor attribution and audit failure reporting | Activity/audit log |
| Notifications | School announcements/inboxes, platform notices, dispatch outbox and email/SMS delivery | Notifications |
| Message templates | Code-owned message catalogue, school overrides, placeholders and SMS segment preview | Message templates |
| Automation | Scheduled school messages, rules, dry-run, manual execution and cross-school scheduler | Automation rules |
| Webhooks | Provider signature verification, event processing, idempotency, retries and platform review | Platform operations |
| Platform settings | Global platform branding, support, maintenance, registration and billing defaults | Platform settings |
| Feedback | Bug reports, suggestions, complaints, praise and platform support review | Feedback/support |

The mounted route inventory lists 46 module route files and their mounts. It is a route-composition inventory, not a complete operation-level API contract.

## Role and access implications for the design

The branch's role model includes School Admin, Principal and Bursar defaults, plus teacher, student and guardian personas.

Important current distinctions from the latest role changes in the inspected branch:

- **School Admin:** broad school administration, subject to school permissions and plan entitlements.
- **Principal:** school-wide oversight, grade/report-card sign-off and approvals for expenses/payroll; no longer has default permission to change school configuration, message templates or automation rules.
- **Bursar:** finance workflows, student lookup and school-wide head-count metrics; no default access to full student records or enrolment/class lists.
- **Teacher:** access is permission- and assignment-scoped; do not assume all teachers can see all students, classes or results.
- **Guardian:** own linked children and family-visible published results/fees; not staff administration.
- **Student:** own record and published results/fees; not staff administration.

These are default templates and permission boundaries, not hard-coded UI personas. Custom roles and school-specific permissions can change the visible navigation. UI visibility is never an authorization control.

## Actual web navigation model reviewed

The Next.js web application was inspected directly at this branch snapshot, including:

- `apps/web/src/lib/routes.ts`
- `apps/web/src/lib/route-access.ts`
- `apps/web/src/lib/nav-model.ts`
- `apps/web/src/components/layout/sidebar.tsx`
- `apps/web/src/components/layout/topbar.tsx`
- `apps/web/src/components/layout/dashboard-shell.tsx`
- `apps/web/src/components/layout/route-access-guard.tsx`

The actual navigation is **not** based on a topbar workspace selector. It is a single permission-derived sidebar. The same route rules drive both menu visibility and the page access guard. The API remains the authorization authority.

### School-side navigation groups

| Navigation context | Source-backed entries | Notes |
|---|---|---|
| Home | Home | Separate from the School group |
| School | Staff, Students, Guardians, Classes, Subjects, Attendance, Grades, Report cards, Fees, Payments, Notifications, Announcements, Settings | Individual entries appear only when the session satisfies the corresponding permission and scope rule |
| Teaching | Overview, My classes, Attendance, Grades, Report cards | Visible only when a staff session has one of the teaching permissions at exactly ASSIGNED scope; school versions of Attendance, Grades and Report cards are hidden from the menu while the Teaching versions are shown |
| Finance | Overview | Fees and Payments are shared page destinations and remain listed once under School; the finance aliases do not create duplicate menu items |
| Insights | Overview, Attendance, Grades | School-wide read-only pages requiring ALL scope |

The actual route paths are:

- Home: `/home`
- School: `/school/staff`, `/school/students`, `/school/guardians`, `/school/classes`, `/school/subjects`, `/school/attendance`, `/school/grades`, `/school/report-cards`, `/school/fees`, `/school/payments`, `/school/notifications`, `/school/announcements`, `/school/settings`
- Teaching: `/teaching/dashboard`, `/teaching/classes`, `/teaching/attendance`, `/teaching/grades`, `/teaching/report-cards`
- Finance: `/finance/dashboard` (with `/finance/fees` and `/finance/payments` aliases covered by the same access rules)
- Insights: `/insights/overview`, `/insights/attendance`, `/insights/grades`

### Menu-to-route permission map

The table below follows the current `route-access.ts` rules. “OR” means the rule accepts any listed key. Scope is a minimum unless marked “exactly OWN”. Staff entries also require the STAFF persona.

| Menu entry | Route | Required permission / condition |
|---|---|---|
| Home | `/home` | Signed-in school session |
| Staff | `/school/staff` | `staff.view`, ASSIGNED or broader |
| Students | `/school/students` | `students.view`, ASSIGNED or broader |
| Guardians | `/school/guardians` | `guardians.view`, ASSIGNED or broader |
| Classes | `/school/classes` | `classes.view`, ASSIGNED or broader |
| Subjects | `/school/subjects` | `classes.view`, ASSIGNED or broader |
| School Attendance | `/school/attendance` | `attendance.view` OR `attendance.mark`, ASSIGNED or broader |
| School Grades | `/school/grades` | `grades.view` OR `grades.enter`, ASSIGNED or broader |
| School Report cards | `/school/report-cards` | `report_cards.view`, ASSIGNED or broader |
| Fees | `/school/fees` | `fees.invoices.view` OR `fees.setup.view`, ASSIGNED or broader |
| Payments | `/school/payments` | `payments.view`, ASSIGNED or broader |
| Notifications | `/school/notifications` | `notifications.view`, ASSIGNED or broader |
| Announcements | `/school/announcements` | `notifications.send`, ASSIGNED or broader |
| Settings | `/school/settings` | `school_settings.view` OR `school.view`, ASSIGNED or broader |
| Teaching Overview | `/teaching/dashboard` | `classes.view`, ALL |
| My classes | `/teaching/classes` | `classes.view`, ALL |
| Teaching Attendance | `/teaching/attendance` | `attendance.view` OR `attendance.mark`, ASSIGNED or broader |
| Teaching Grades | `/teaching/grades` | `grades.view` OR `grades.enter`, ASSIGNED or broader |
| Teaching Report cards | `/teaching/report-cards` | `report_cards.view`, ASSIGNED or broader |
| Finance Overview | `/finance/dashboard` | `school.dashboard.view`, ALL |
| Insights Overview | `/insights/overview` | `school.dashboard.view`, ALL |
| Insights Attendance | `/insights/attendance` | `attendance.view`, ALL |
| Insights Grades | `/insights/grades` | `grades.view`, ALL |

Teaching group visibility has an additional group-level condition: at least one of `attendance.view`, `attendance.mark`, `grades.view`, `grades.enter` or `report_cards.view` must be held at exactly ASSIGNED scope. The source then hides the duplicate School menu entries for Attendance, Grades and Report cards when their Teaching counterparts are visible.

Guardian pages require GUARDIAN persona and exactly OWN scope for the permission-backed entries: My children (`students.view`), Fees (`fees.view`), Payments (`payments.pay`) and Report cards (`report_cards.view`). Guardian Notifications is persona-only.

Student pages require STUDENT persona. Dashboard is persona-only; Attendance (`attendance.view`), Grades (`grades.view`), Report cards (`report_cards.view`) and Fees (`fees.view`) require exactly OWN scope.

### Family and student navigation

Guardian and student menus are separate, persona-scoped experiences:

- Guardian: My children, Fees, Payments, Report cards, Notifications.
- Student: Dashboard, Attendance, Grades, Report cards, Fees.

These entries use own-scope permissions where applicable. They do not inherit the staff sidebar.

### Platform administration

Platform administration is a separate realm and shell, not a school workspace. Its current menu entries are Dashboard, Schools, Users, Plans, Subscriptions, Feedback, Notifications and Settings, subject to platform permissions.

### Role and permission implications

- Navigation is not hard-coded to role names. The source uses the API-provided persona, permission keys and scopes.
- The sidebar uses the same rules as the route guard, so the menu and page visibility are intended to agree.
- A visible menu item is not authorization; API endpoints enforce access independently.
- School Admin, Principal and Bursar are role templates, but actual visible items depend on the permission grants and scopes. Do not infer a universal menu solely from a role label.
- Subscription entitlements and plan feature gates are distinct from user permissions and may affect whether a workflow is available.

### Prototype alignment changes

- Removed the unsupported topbar workspace selector from the prototype.
- Removed the invented Finance, Academic, People and Operations workspace menus.
- Replaced them with the actual Home, School, Teaching, Finance and Insights navigation groups.
- Added guardian and student navigation previews.
- Added a clearly labelled **Preview access model** selector for design review only. It is not a proposed production feature and its presets are illustrative permission shapes, not exact role templates.
- The finance navigation preview now exposes the actual Finance overview entry. Detailed finance modules remain documented as backend capabilities, not falsely represented as current frontend sidebar pages.
- Clicking a navigation entry shows a route placeholder unless a corresponding detailed screen already exists in the prototype.

The selector is a prototype testing aid only. The actual product does not currently expose an access-profile selector in the topbar or sidebar.

## Features intentionally not represented as confirmed modules

The reviewed route inventory and module index do not establish dedicated modules for:

- Transport management
- Hostel/boarding management
- Cafeteria/meal management
- Library management
- Biometric access
- Timetable management as a dedicated module
- Lesson-plan and assignment management as dedicated modules
- A standalone general-purpose analytics module

Do not add these as live navigation destinations based only on common school-software conventions. Some may be future roadmap ideas or could be represented by narrower existing functionality; confirm before designing them as product features.

## Important verification caveats

The branch's documentation itself records outstanding items across modules. Examples include migration execution against populated schemas, HTTP route integration coverage, PostgreSQL concurrency checks, provider/webhook operations, worker/Redis/storage verification and several module-specific remediation items.

The source docs for the route inventory and many modules are snapshots from November 2026. The latest branch commit inspected is later than some of those snapshots, but this review did not run the full test suite or independently re-audit every implementation file.

## Next design alignment pass

Before treating the navigation as final:

1. Inspect the actual web application's current navigation model and permission filtering on `refactor/modules`.
2. Reconcile each prototype destination with a real web route/page, not only a backend API mount.
3. Check which screens are present, partial, missing or placeholders in the web app.
4. Build the admin experience around School Admin's real permissions; separately model Principal and Bursar differences.
5. Keep module navigation labels consistent with product terminology and avoid showing actions the current role cannot perform.
