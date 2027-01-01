# SchoolOS feature inventory for design alignment

**Source repository:** https://github.com/younghustler252/multi-school-portal  
**Source branch:** `refactor/modules`  
**Branch snapshot inspected:** `03d4d439293a0e33daca6a9240442cb57eab7fab`  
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
| Branches | Branch directory, lifecycle, plan limits and visibility scopes | Branch management |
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

## Navigation changes made in the prototype

The previous prototype contained invented or weakly grounded menu entries such as generic academic analytics, timetable, lesson plans and assignments. Those have been removed from the navigation configuration.

The updated prototype groups source-backed modules into these design contexts:

1. **School overview:** school dashboard, sessions/terms, branches, people, academic modules, finance modules and administration links.
2. **Finance management:** fee setup, invoices, adjustments, instalments, reports, payments, credits/refunds, settlements, ledger, reconciliation, expenses, budgets, recurring expenses, payroll and finance settings.
3. **Academic management:** sessions/terms, classes/subjects, enrolment/promotion, attendance, teaching assignments, grading and report cards.
4. **People management:** student records/admissions/import/lifecycle, guardian relationships/invitations and staff/branch/portal access.
5. **School administration:** branches, school settings, roles/permissions, notifications, message templates, automation and audit oversight.

These are **prototype navigation groupings**, not a claim that the current web application has a topbar workspace switcher. The current product's navigation should be permission-driven. The selector is retained as an unapproved design exploration until the actual web navigation model is inspected and the product owner approves it.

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
