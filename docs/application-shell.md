# SchoolOS application shell — prototype specification

**Status:** First visual prototype; provisional and not approved  
**Branch:** `prototype/mobile-first-shell-v1`  
**Date:** 2027-01-01

## Navigation decision

The product owner selected **role-aware navigation**. Administrators, teachers and parents receive role-specific destinations within one shared visual system. Navigation visibility is a usability choice, not an authorization boundary; server-side permissions remain authoritative.

## Responsive shell

### Mobile (below 768px)
- Compact 58px top bar with SchoolOS wordmark, role preview, search and notifications.
- Persistent bottom navigation with five destinations.
- The fifth destination is a More entry for secondary modules; its detailed menu interaction is not yet implemented.
- Content uses a single-column flow, with KPI cards arranged in two columns when readable.
- Bottom navigation accounts for device safe-area insets.
- Initial narrow viewport target: 360px; validate at 320px as an additional stress case.

### Tablet (768px–1100px)
- Retain the full navigation rail/sidebar in this first iteration, at a narrower width.
- Use two-column KPI cards and stack dashboard panels where required.
- This is a deliberately conservative first pass; a dedicated tablet navigation treatment remains open for review.

### Desktop (above 1100px)
- 256px fixed sidebar, 68px sticky header and content padding.
- Main content uses a flexible dashboard grid and a maximum content width.
- Sidebar navigation labels and school context remain visible.

## Role configurations in prototype

| Persona | Primary destinations | Dashboard emphasis |
|---|---|---|
| School administrator | Dashboard, Students, Academics, Finance, Attendance, Staff, Settings | Enrolment, attendance, collections, staffing and school activity |
| Teacher | Dashboard, My classes, Attendance, Assignments, Results, Messages | Classes, lesson schedule, attendance and work to review |
| Parent | Overview, Academics, Payments, Attendance, Messages | Children, learning progress, fee balance and school updates |

## Interaction included
- Role selector switches between administrator, teacher and parent sample dashboards.
- Desktop and mobile navigation are rendered from role configuration.
- Selecting a navigation item updates the active state and page heading.
- Responsive layout, keyboard focus and reduced-motion handling are included.

## Prototype limitations
- All content is synthetic demonstration data.
- Search, notifications, report download, create actions, help centre, calendar and More navigation are visual placeholders.
- No authentication, tenant resolution, authorization, persistence, API calls or backend integration.
- No real student or school information is represented.
- The chart is illustrative, not a data visualization backed by a dataset.
- Tablet navigation and the More menu require another interaction pass.
- The prototype is a design artifact only and must not be copied into the production application before design approval.

## Review checklist
- [ ] Inspect 360px and 390px mobile widths; check no horizontal page overflow.
- [ ] Inspect tablet widths around 768px and 1024px.
- [ ] Inspect desktop widths around 1280px and 1440px.
- [ ] Review administrator, teacher and parent navigation labels and priorities.
- [ ] Validate colour contrast for actual text, status, focus and control combinations.
- [ ] Review mobile bottom-nav usability and More destination behaviour.
- [ ] Review screen-reader names, keyboard order and focus visibility.
- [ ] Confirm whether the dashboard density is appropriate for each persona.
- [ ] Record product-owner changes before calling any foundation approved.
