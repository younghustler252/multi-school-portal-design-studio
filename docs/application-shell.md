# SchoolOS application shell — source-aligned navigation concept

**Status:** Design prototype aligned to the current web navigation source; visual approval pending  
**Design branch:** `prototype/mobile-first-shell-v1`  
**Application source branch:** `refactor/modules`  
**Application source snapshot:** `2f18251b0bfb23fc89e62ba9a028efff325ffc69`  
**Updated:** 2027-01-01

## Source files reviewed

The actual Next.js navigation and shell were inspected in:

- `apps/web/src/lib/routes.ts`
- `apps/web/src/lib/route-access.ts`
- `apps/web/src/lib/nav-model.ts`
- `apps/web/src/lib/nav-config.ts`
- `apps/web/src/components/layout/sidebar.tsx`
- `apps/web/src/components/layout/topbar.tsx`
- `apps/web/src/components/layout/dashboard-shell.tsx`
- `apps/web/src/components/layout/route-access-guard.tsx`
- `apps/web/src/app/(dashboard)/layout.tsx`
- `apps/web/src/components/layout/admin-sidebar.tsx`

## Navigation architecture — confirmed source behaviour

The current web app uses a permission-derived sidebar, but this design exploration is not required to reproduce that UI. The prototype keeps the **sidebar as the primary navigation**. The four-square workspace launcher was removed because it duplicated destinations already present in the sidebar. The branch selector changes campus context; it is not a module switcher. The backend and route review informs capability and access boundaries; it does not dictate the visual architecture.

The route registry defines the page paths. The route-access registry defines persona, permission, scope, labels, icons and grouping. The navigation model derives visible menu entries from those same rules. The route guard uses the same rules to decide whether a page may render. The API independently enforces authorization.

### School-side menu

| Group | Menu entries |
|---|---|
| Home | Home |
| School | Staff, Students, Guardians, Classes, Subjects, Attendance, Grades, Report cards, Fees, Payments, Notifications, Announcements, Settings |
| Teaching | Overview, My classes, Attendance, Grades, Report cards |
| Finance | Overview |
| Insights | Overview, Attendance, Grades |

Important rules:

- Teaching appears only when a staff session has at least one teaching permission at exactly ASSIGNED scope.
- While Teaching is visible, the School versions of Attendance, Grades and Report cards are hidden from the menu in favour of their Teaching destinations. Both route families remain covered by access rules.
- Finance currently contributes one sidebar entry: its overview.
- Fees and Payments remain under School because the Finance aliases use the same page destinations; they should not appear twice.
- Insights are school-wide read-only overviews and require ALL scope.
- Other School entries are individually filtered by permission and scope.
- The menu does not infer access from role names.

### Guardian and student menus

Guardian and Student are separate personas with own-data experiences:

- Guardian: My children, Fees, Payments, Report cards, Notifications.
- Student: Dashboard, Attendance, Grades, Report cards, Fees.

Their navigation is not a reduced School Admin menu.

### Platform administration

Platform administration uses a separate realm and shell. The platform sidebar is permission-filtered and currently includes Dashboard, Schools, Users, Plans, Subscriptions, Feedback, Notifications and Settings. It is not a school workspace.

## Design implications

1. Treat the workspace selector as a proposed new UX pattern, not an existing application feature.
2. Keep one coherent design system while allowing each workspace to have its own contextual navigation.
3. Treat Finance as a first-class workspace; distinguish designed frontend destinations from backend capabilities that still need dedicated screens.
4. Avoid duplicate entries when a feature has multiple route aliases.
5. Keep Guardian, Student and Platform experiences distinct while sharing the component system.
6. Permission visibility is a UX concern only; it does not replace API authorization.
7. Distinguish backend modules from current web pages. Finance contains substantial backend capabilities (ledger, reconciliation, expenses, budgets, payroll, settlements and reports), but the current web sidebar does not expose each as a dedicated page. Their frontend availability needs to be confirmed before adding them to the prototype as destinations.

## School Admin dashboard\n\n- The landing page is designed as an operational command centre: school metrics, an attention queue, a financial snapshot, school indicators, recent activity and quick actions.\n- The attention queue illustrates expense approvals, incomplete attendance registers, fee balances, student records and report-card review. These are sample UI scenarios, not live data.\n- Dashboard figures and activity names are synthetic and are explicitly labelled as prototype data.\n- Quick actions navigate to their relevant workspace or a clearly labelled design placeholder; they do not submit real records.\n\n## Workspace and account interactions\n\n- The four-square topbar control opens a workspace switcher with Overview, Finance, People, Academics, School Settings, Automations and Insights.\n- Finance opens the existing illustrative finance dashboard. Other workspaces currently open clearly labelled design placeholders, not claims of completed screens.\n- The profile control opens an anchored account dropdown with My Profile, Settings, Activity, Billing, Privacy & Security, Help Center and Logout. Actions without implemented destinations remain preview-only; Logout is not connected to authentication.\n- Workspace selection is separate from the permission-preview selector.\n\n## Prototype review tooling

The prototype has a **Preview access model** selector with four illustrative permission-shape presets:

- School-wide staff access
- Assigned staff access
- Guardian access
- Student access

This selector exists only to help reviewers inspect the different menu shapes. It is not a product requirement, is not an authentication mechanism, and does not reproduce every possible custom permission combination. Actual menus are derived from the user's API-provided permissions and scope.

The prototype uses the reviewed source as a capability reference while exploring a distinct workspace-first interface. The overview and finance dashboards contain synthetic data; non-finance workspaces currently show design placeholders.

## Shell details retained for visual exploration

- Substantial grouped sidebar and visible school identity.
- Utility header with search, theme control, notifications and account identity.
- Responsive sidebar drawer for narrow screens.
- Inter typography, stronger display hierarchy and restrained body/navigation weight.
- Lucide icons and stock portrait placeholders.
- More defined borders and panel hierarchy.

These are design explorations, not statements about the current production UI implementation. The existing source topbar contains search, theme, notification and account controls; the prototype now removes the unsupported workspace selector and calendar/messages actions.

## Known differences and limitations

- The access-preview selector is prototype-only.
- The school name, campus, avatar and all dashboard figures are synthetic.
- Search, theme, notifications and account controls are visual examples, not connected to the real application.
- Detailed screens for most routes have not yet been designed.
- The prototype's permission presets are representative examples, not a full reimplementation of `visibleNav()`, `satisfies()` or `canOpenRoute()`.
- No live authentication, API calls, tenant resolution or server-side authorization are present.
- Full browser-based visual and interaction QA remains outstanding.

## Next review checkpoint

Before expanding the dashboard, review:

- [ ] Does the source-aligned sidebar hierarchy make sense for a school-wide staff user?
- [ ] Is the distinction between School, Teaching, Finance and Insights understandable?
- [ ] Are guardian and student menus appropriately separate?
- [ ] Should Finance remain one visible navigation entry until additional finance pages exist in the web app?
- [ ] Is the access-preview selector useful for review, or should it be removed after navigation approval?
- [ ] Does the current visual language remain readable at 360px, 390px, 768px, 1024px, 1280px and 1440px?
- [ ] Validate keyboard focus, screen-reader labels, contrast and mobile drawer behaviour.



## Multi-branch school context

- The sample school, Greenfield Academy, is represented with two branches: Ikeja · Main campus and Lekki · East campus.
- The sidebar school identity control opens a branch selector. Selecting a branch updates the active branch label and selected state locally.
- Manage branches routes to the School Settings branch-management preview. This is prototype interaction only; it does not change backend data or prove branch-specific data filtering.
- The branch directory, lifecycle, plan limits and visibility scopes are grounded in the source feature inventory. Sample branch names and addresses are illustrative.
\n\n## Branch management screen\n\n- School Settings opens a dedicated management view for the two illustrative campuses: Ikeja Main and Lekki East.\n- The view includes branch summary, branch cards, sample staff/student counts, addresses, opening dates, edit and add-branch form interactions, and branch access notes.\n- Add/edit interactions are local prototype-only and do not persist records or mutate SchoolOS backend data.\n- The four-square workspace launcher is removed from the School Admin header because it duplicated sidebar navigation. The sidebar remains primary navigation; the branch selector changes campus context.\n- Permission-scope preview is labelled and visually separated as prototype-only.\n

## Prototype access-preview placement correction

- The “Prototype only · Preview as” control belongs in the sidebar, directly below the school branch selector and above the role-specific navigation.
- It must not appear in the main content area or between the page header and dashboard.
- Keep the control visibly labelled as a prototype/testing aid; it does not represent a production SchoolOS setting and does not grant permissions.
