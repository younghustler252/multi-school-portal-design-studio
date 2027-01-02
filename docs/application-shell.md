# SchoolOS application shell — design prototype

**Status:** Design prototype; visual and interaction approval pending  
**Design branch:** `prototype/mobile-first-shell-v1`  
**Application source branch reviewed:** `refactor/modules`  
**Application source snapshot:** `2f18251b0bfb23fc89e62ba9a028efff325ffc69`  
**Updated:** 2027-01-02

## Scope and guardrails

This work is limited to the separate design repository. It does not modify the SchoolOS application repository. All records and operational metrics shown are illustrative. The prototype has no backend, authentication, authorization, tenant resolution, API integration or production persistence.

## Navigation model

The sidebar remains the primary navigation. The four-square workspace launcher was removed because it duplicated sidebar destinations. The branch selector changes the active campus context in this local prototype; it is not a module switcher.

The prototype includes preview presets for school-wide staff, assigned staff, guardians and students. These presets exist only to review navigation shapes. They do not grant permissions or reproduce every custom permission combination. Actual application authorization remains server-side.

The source review confirmed that SchoolOS derives navigation from route-access rules and permission scope. The route registry defines destinations; the route-access registry defines persona, permission, scope, labels, icons and groups; the navigation model and route guard consume those rules. The API independently enforces authorization.

## Current screen inventory

- School Admin overview: synthetic school metrics, student capacity, attendance, attention queue, financial snapshot, activity and quick actions.
- Finance: finance overview with collection performance, items needing attention, recent invoices and entry points to fee structures, invoices, payments, expenses, reconciliation and reports.
- Branch management: branch directory, summary counts, add/edit form and branch access notes.
- Other navigation destinations: clearly labelled route/design placeholders.

## Finance workspace

The Finance workspace uses the shared application page heading as its single page title. Its overview contains four summary metrics, collection progress, outstanding-fee and pending-invoice attention items, a recent-invoices table and six workflow shortcuts. Shortcut actions open clearly labelled design placeholders; the underlying finance workflows are not yet implemented. Figures and family names are synthetic sample data. Collection progress is calculated from the illustrative collected and outstanding totals.

## Branch management

The shared application page heading is the single source of page title and description. The branch screen begins with summary cards and a branch list; its Add branch action sits within the branch-list heading. This avoids a second page title inside the content area.

The directory starts with two sample branches: Ikeja Main and Lekki East. Editing updates the matching in-memory record. Adding creates a local preview record with zero staff/student counts and an unset opening date. The directory and summary counts re-render after save. Data exists only in memory for the current page session and is lost on reload. It does not update the sidebar branch selector, persist to storage, call an API or mutate SchoolOS records.

## Frontend architecture

The prototype uses plain HTML, CSS and native JavaScript ES modules without introducing a framework or build tool. Serve it over HTTP (for example, `python3 -m http.server 8000` from the repository root) because browsers block local ES-module imports from a `file://` URL.

### CSS

- `tokens.css`: design tokens.
- `base.css`: reset, global element defaults and focus treatment.
- `shell.css`: sidebar, header, content frame and responsive shell.
- `typography-and-controls.css`: type hierarchy, shared controls and account/menu refinements.
- `dashboard.css`: dashboard-only layout and components.
- `branch-management.css`: branch directory and editor.

Load order is centralised in `main.css`. Page-specific styles should remain scoped under a page root class to avoid unintended changes to other screens.

### JavaScript

- `app.js`: application entry point, navigation state and page orchestration.
- `data/navigation-profiles.js`: illustrative access-preview navigation data.
- `components/account-menu.js`: anchored account dropdown.
- `components/theme-toggle.js`: local theme preview.
- `pages/branch-management.js`: branch directory state, rendering and add/edit interactions.

Keep page state and event handlers inside their owning page module. Shared shell components should receive explicit callbacks rather than reaching into page internals.

## QA status and next checkpoint

Source-level corrections are included for the duplicate heading and branch form behaviour. A rendered browser QA pass has **not** yet been completed because the connected browser could not provide the local prototype page. Before expanding the design, inspect the rendered desktop, tablet and mobile layouts; test keyboard focus, Escape/outside-click behaviour, branch add/edit, mobile navigation, theme toggle and dashboard preservation. Check at 360px, 390px, 768px, 1024px, 1280px and 1440px. Verify WCAG 2.2 AA contrast and touch-target sizing before design approval.


## Workspace launcher and contextual navigation

The four-square control in the shared topbar is the **workspace launcher**. It switches the active operating area; it is not a duplicate page menu. The sidebar then shows only navigation entries relevant to the selected workspace and current prototype access profile. The school/branch selector remains a separate control for changing campus context.

The design prototype exposes Overview, Academics, People & HR, Finance, School operations, Insights and Administration. These are conceptual groupings over one school tenant and shared application shell, not separate applications, databases or authentication realms. People & HR currently uses the existing Staff web route as its grounded destination; payroll and broader HR screens remain placeholders pending frontend route verification. School calendar and events appear in the backend feature inventory, but a dedicated calendar web route has not been verified.

The launcher is a design proposal and does not alter backend permissions. Actual menu visibility and API authorization remain permission-driven. Platform administration remains a separate realm and is not included in the school workspace launcher.

The School dashboard's duplicate Finance at a glance strip has been removed. Financial snapshot remains the single dashboard finance summary and links to Finance overview.
