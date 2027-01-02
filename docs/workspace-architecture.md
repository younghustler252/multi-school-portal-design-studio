# School workspace architecture proposal

**Status:** Design proposal for review; not an implementation specification for the main SchoolOS application.

## Decision

Retain the four-square launcher as a workspace switcher. Its responsibility is to change the active operating area and contextual sidebar, not repeat links already in the sidebar.

## Proposed school workspaces

| Workspace | Intended scope | Current source alignment |
|---|---|---|
| Overview | School-wide command centre | Existing Home/dashboard concept |
| Academics | Classes, subjects, attendance, grades and report cards | Existing school and teaching routes |
| People & HR | Staff directory, employee records, access and future HR workflows | Staff route exists; payroll backend capabilities are inventoried; detailed HR web routes must be verified |
| Finance | Fees, invoices, payments, ledger, expenses, payroll financial postings and reports | Finance overview route and backend finance capabilities exist; prototype Finance overview is a design screen |
| School operations | Calendar, events, announcements and operational notices | Academic sessions/terms and calendar events are represented in backend inventory; dedicated calendar web route not verified |
| Insights | School-wide read-only performance views | Existing insights routes |
| Administration | School identity, branches, roles, permissions and settings | Existing school settings and branch design preview |

These are workspaces within one school application, not separately deployed applications. They share authentication, tenant context, branch context, design system and authorization infrastructure.

## Interaction model

- Workspace launcher: switches operating area.
- Contextual sidebar: shows destinations within the active workspace.
- Shared topbar: global search, notifications, theme and profile. Calendar quick access can be added after a verified calendar route exists.
- Branch selector: changes active campus context independently of workspace.
- Access control: determines available workspaces and destinations; launcher visibility is never authorization.

## People & HR boundary

SchoolOS source inventory represents staff records, branch assignment, invitations/portal access, role assignment, activation/deactivation, payroll profiles and runs, payslips, loans/remittances and salary transfers. This supports a People & HR workspace concept, but does not prove a complete HR suite. Recruitment, leave management, appraisals and other unverified capabilities must not be presented as existing features. Payroll has an employee-management surface in HR and financial posting/reporting integration with Finance; avoid duplicating payroll records or workflows.

## Calendar and events boundary

The source inventory identifies academic sessions, terms and calendar events, and notifications/announcements. A unified school calendar is a sensible workspace destination, but the detailed screen remains a concept until a dedicated web route and available operations are verified. Do not invent a full event lifecycle or personal calendar functionality.

## Prototype limitations

Workspace selection and contextual navigation are local prototype behaviour only. Access-preview presets are illustrative, not a substitute for real session permissions. Some workspace destinations open design placeholders because the source route is absent or has not yet been verified. No backend, API, database, main application repository or production permissions are changed by this proposal.

## Review sequence

1. Review launcher and contextual sidebar on desktop and mobile.
2. Verify workspace visibility against School Admin, Principal, Bursar and assigned-staff permission shapes.
3. Verify actual web routes for staff, payroll and calendar before detailed screen design.
4. Continue Finance workflow design with Invoices & receipts after Finance overview approval.
