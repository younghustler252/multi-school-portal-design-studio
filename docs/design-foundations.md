# SchoolOS Design Foundations

**Specification:** v0.1  
**Status:** Provisional defaults — subject to visual review  
**Last updated:** 2027-01-01  
**Design repository:** https://github.com/younghustler252/multi-school-portal-design-studio  
**Product repository:** https://github.com/younghustler252/multi-school-portal

## 1. Purpose and design workflow

This repository is the independent design studio for the SchoolOS multi-school portal. Its purpose is to establish, prototype, review and approve the complete UI/UX before transferring approved designs into the product repository.

The existing SchoolOS application is not to be changed as part of this design-first phase.

### Provisional, not permanent

All decisions in this document are **provisional defaults**. They provide a consistent starting point for visible prototypes; they are not irreversible product requirements. The product owner may revise any decision after reviewing the rendered UI. When a decision changes, update this document and the relevant prototype in the same design checkpoint.

### Workflow

1. Establish and document design foundations.
2. Build mobile-first HTML/CSS/JavaScript prototypes.
3. Review actual rendered screens at mobile, tablet and desktop sizes.
4. Revise foundations and prototypes based on visual feedback.
5. Mark designs approved only after explicit product-owner approval.
6. Prepare an implementation handover for the existing SchoolOS repository.

Do not treat a proposed design as approved merely because it appears in this document.

## 2. Overall visual direction

The chosen direction combines:

- **A — Modern minimal:** clean, spacious, professional SaaS layout.
- **C — Modern education:** approachable, friendly and welcoming details.

The intended result is a professional school-management platform, not a generic school website or a childish educational app.

### Persona expression

- School administrators and accountants: professional, organised, information-rich interfaces.
- Teachers: task-oriented interfaces that make daily work easy to find.
- Parents and students: more welcoming and approachable experiences.
- All personas: one shared design system, with role-appropriate information architecture.

## 3. Mobile-first principle

**Mobile-first is a governing requirement for every new prototype.**

Design the narrow-screen experience first, then progressively enhance the layout for tablet and desktop. Do not create a desktop-only design and simply shrink it.

Every prototype must consider:

- Readable content without horizontal page overflow.
- Touch-friendly controls and adequate spacing.
- Clear navigation on narrow screens.
- Tables that remain usable through responsive layouts or deliberate horizontal scrolling.
- Forms that work with mobile keyboards and viewport constraints.
- Dialogs, menus and overlays that fit the available screen.
- Responsive typography and content hierarchy.
- Keyboard accessibility and visible focus states at every viewport.

The provisional mobile navigation direction is **role-aware bottom navigation**: each persona receives task-relevant primary destinations within the shared design system. A compact top bar provides brand context and utility actions. Secondary destinations are expected to live under a More entry. This direction is recorded for prototype evaluation, not final approval. Tablet navigation remains under review.

## 4. Typography

### 4.1 Font policy

- Primary application UI: **Plus Jakarta Sans**.
- UI font weights: 400, 500, 600, 700 and 800.
- Formal printable documents, including report cards, may use a separate font selected and documented during document-template design.
- Avoid introducing additional font families into the application UI without a design-system review.

### 4.2 Type scale

| Token | Size | Weight | Usage |
|---|---:|---:|---|
| Display | 36px | 700 | Special introductions |
| H1 | **30px** | 700 | Main page titles |
| H2 | 24px | 700 | Major sections |
| H3 | 20px | 700 | Subsections |
| H4 | 17px | 600 | Card headings |
| Large body | 16px | 400 | Important descriptions |
| Body | **14px** | 400 | Standard interface text |
| Small body | 13px | 400 | Secondary content |
| Labels | 13px | 600 | Form labels |
| Captions | 12px | 500 | Helper text |
| Metadata | **12px** | 500 | Dates and supporting information |

### 4.3 Text behaviour

| Property | Default |
|---|---|
| Heading line-height | 1.2 |
| Body line-height | 1.5 |
| Label line-height | 1.4 |
| Heading letter spacing | -0.035em |
| Body letter spacing | 0 |
| Numeric figures | Tabular numerals |
| Default alignment | Left |
| Text transformation | Sentence case |

Use bold and confident headings. ExtraBold (800) is reserved for exceptional emphasis, not routine headings. Avoid excessive uppercase text. Colour must not be the only means of communicating hierarchy or status.

### 4.4 Responsive type defaults

| Element | Desktop | Mobile |
|---|---:|---:|
| H1 | 30px | 24px |
| H2 | 24px | 20px |
| H3 | 20px | 18px |
| H4 | 17px | 16px |
| Body | 14px | 14px |
| Large body | 16px | 15px |
| Metadata | 12px | 12px |

## 5. Spacing system

Use a 4px-based spacing scale. Components should use spacing tokens rather than arbitrary one-off values.

| Token | Value |
|---|---:|
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-5 | 20px |
| space-6 | 24px |
| space-8 | 32px |
| space-10 | 40px |
| space-12 | 48px |
| space-16 | 64px |

These values are a starting scale; prototype review may justify additional tokens or adjustments.

## 6. Layout and grid

### 6.1 Provisional desktop shell dimensions

| Region | Default |
|---|---:|
| Expanded sidebar | 256px |
| Collapsed sidebar | 76px |
| Header | 68px |
| Main content padding | 32px |
| Maximum content width | 1600px |
| Standard card padding | 24px |
| Input height | 44px |
| Standard button height | 44px |

These are desktop-oriented reference dimensions, not constraints on the mobile layout. Mobile shell and navigation dimensions remain to be designed.

### 6.2 Grid

Use a responsive 12-column grid as the desktop layout foundation.

- Desktop: use available width while maintaining readable content widths.
- Tablet: generally use two-column groupings where appropriate.
- Mobile: prioritise a single-column flow; use two columns only when content remains readable and controls remain usable.
- KPI cards: four across on suitable desktop widths, two across on tablet, and one or two across on mobile depending on content.

Do not force every screen into the same grid. Tables, forms, dashboards and detail pages may need different layout patterns.

## 7. Responsive breakpoints

Provisional CSS breakpoints:

| Name | Width | Intended behaviour |
|---|---:|---|
| Small mobile | Below 480px | Narrow single-column layouts |
| Mobile / large mobile | 480px–767px | Mobile navigation and compact layouts |
| Tablet | 768px–1023px | Tablet navigation and two-column layouts |
| Desktop | 1024px–1279px | Full application shell |
| Large desktop | 1280px and above | Expanded dashboard layouts |

Use content-driven breakpoints where a component needs them; do not force every component to change at every global breakpoint. Test at 360px width as a minimum narrow-screen check, as well as common mobile, tablet and desktop sizes.

## 8. Surfaces, borders and depth

### 8.1 Surface colours

These are provisional neutral surface values:

| Token | Value | Purpose |
|---|---|---|
| Application background | `#F5F7F6` | Main application canvas |
| Surface | `#FFFFFF` | Cards, forms and panels |
| Surface secondary | `#EDF3EF` | Nested sections and selected areas |
| Surface muted | `#F8FAF9` | Subtle content backgrounds |
| Border default | `#E5EAE7` | Standard outlines |
| Border strong | `#D5DED8` | Stronger separation |

### 8.2 Radius

| Token | Value | Typical use |
|---|---:|---|
| radius-xs | 4px | Tiny details |
| radius-sm | 6px | Small controls |
| radius-md | 10px | Inputs and buttons |
| radius-lg | 12px | Standard cards and panels |
| radius-xl | 16px | Larger feature containers |

Default direction: moderate rounding. Avoid making every surface excessively rounded.

### 8.3 Shadows

Use borders as the primary separation method. Apply shadows selectively to elements that genuinely need elevation.

| Token | Provisional value |
|---|---|
| shadow-sm | `0 1px 2px rgb(20 40 30 / 5%)` |
| shadow-md | `0 4px 12px rgb(20 40 30 / 8%)` |
| shadow-lg | `0 12px 32px rgb(20 40 30 / 12%)` |

Typical use:
- Cards: border, usually no prominent shadow.
- Tables: subtle row separators.
- Inputs: border.
- Dropdowns and popovers: border plus subtle shadow.
- Modals: border plus stronger shadow.
- Sidebar: separator border.
- Hover states: restrained elevation only where useful.

## 9. Colour system — provisional teal direction

The product owner selected **C — Teal: friendly and contemporary** as the provisional brand direction on 2027-01-01, with no additional adjustment requested. This selects the direction, not final approval of the exact colour values. The palette below is a working proposal for prototype evaluation.

### 9.1 Brand scale

| Token | Value | Intended use |
|---|---|---|
| Teal 50 | `#F0FDFA` | Very soft brand-tinted surfaces |
| Teal 100 | `#CCFBF1` | Selected backgrounds and subtle highlights |
| Teal 200 | `#99F6E4` | Decorative accents and focus-ring support |
| Teal 300 | `#5EEAD4` | Focus-ring and non-text accent candidate |
| Teal 400 | `#2DD4BF` | Secondary brand accents |
| Teal 500 | `#14B8A6` | Bright brand accent |
| Teal 600 | `#0D9488` | Secondary interactive emphasis |
| Teal 700 | `#0F766E` | Primary buttons, links and active navigation |
| Teal 800 | `#115E59` | Hover state and stronger emphasis |
| Teal 900 | `#134E4A` | Pressed state and deepest brand text |

Use Teal 700 as the initial primary action colour, Teal 800 for hover and Teal 900 for pressed. Confirm these states in the rendered prototype; do not use the brightest teal for long-form text.

### 9.2 Neutral palette

| Token | Value | Intended use |
|---|---|---|
| Neutral 950 | `#17211F` | Primary text |
| Neutral 800 | `#293632` | Headings and strong icons |
| Neutral 700 | `#40504B` | Secondary headings |
| Neutral 600 | `#52615D` | Secondary text |
| Neutral 500 | `#71817B` | Muted metadata and icons |
| Neutral 300 | `#D5DED8` | Strong borders |
| Neutral 200 | `#E5EAE7` | Default borders and dividers |
| Neutral 100 | `#EDF3EF` | Secondary surface |
| Neutral 50 | `#F5F8F7` | Application background |
| White | `#FFFFFF` | Cards, forms and elevated surfaces |

These values refine the earlier neutral surface proposal. The prototype should check that muted text remains readable and that borders remain visible against adjacent surfaces.

### 9.3 Semantic status colours

Status colours must communicate meaning consistently and must not be confused with the brand colour.

| Semantic role | Foreground | Soft background | Typical use |
|---|---|---|---|
| Success | `#166534` | `#DCFCE7` | Paid, verified, completed, present |
| Warning | `#92400E` | `#FEF3C7` | Pending, attention required, approaching due date |
| Error | `#991B1B` | `#FEE2E2` | Failed, overdue, rejected, absent where appropriate |
| Information | `#1E40AF` | `#DBEAFE` | Informational notices and neutral updates |

Pair each status colour with a text label or icon. Do not rely on colour alone. Domain-specific statuses (attendance, payments, academics and verification) should reuse these semantic roles unless a tested workflow establishes a clear reason to distinguish them.

### 9.4 Interaction states

| State | Proposed treatment |
|---|---|
| Primary default | Teal 700 `#0F766E` with white text |
| Primary hover | Teal 800 `#115E59` with white text |
| Primary pressed | Teal 900 `#134E4A` with white text |
| Secondary default | White surface, Neutral 200 border, Neutral 950 text |
| Secondary hover | Neutral 50 surface and Neutral 300 border |
| Focus | Clearly visible 2px outline using Teal 400/300 with adequate offset |
| Disabled | Neutral 100 surface, Neutral 500 text, no misleading hover treatment |
| Selected navigation | Teal-tinted surface, Teal 800 text and a non-colour-only selected indicator |

Disabled controls must remain legible. Focus indicators must be visible on both light surfaces and brand-coloured controls; verify the final combination in browser prototypes.

### 9.5 Dark mode

Dark mode is **not yet specified**. Do not mechanically invert the light palette. Define dark surface, text, border, semantic and interaction tokens only after the light-mode prototype is reviewed. Check contrast and status legibility independently.

### 9.6 Contrast and validation

Treat WCAG 2.2 AA as the target for prototype validation: at least 4.5:1 for normal text and 3:1 for large text, with applicable non-text contrast checks for meaningful UI components and graphics. Test actual foreground/background pairs, including hover, focus, disabled, selected and status states. Hex values in this proposal are candidates, not a claim that every possible pairing already passes.

## 10. Accessibility and interaction requirements

Accessibility is a design requirement, not a later polish task.

Prototypes must be reviewed for:
- Text and non-text contrast.
- Visible keyboard focus.
- Logical heading hierarchy.
- Semantic HTML and accessible names.
- Keyboard-operable menus, dialogs and forms.
- Appropriate dialog focus management.
- Touch target size and spacing.
- Reduced-motion preferences where animation is used.
- Status communication that does not rely on colour alone.

Exact interaction patterns and accessibility test criteria will be expanded as components are designed.

## 11. Decision register

| Area | Current default | Status |
|---|---|---|
| Visual direction | Modern minimal + modern education | Provisional |
| Design approach | Mobile-first | Governing principle |
| UI font | Plus Jakarta Sans | Provisional |
| Document font policy | Separate font may be selected for formal documents | Provisional |
| Typography scale | H1 30px, body 14px, metadata 12px | Provisional |
| Heading personality | Bold and confident | Provisional |
| Spacing | 4px-based scale | Provisional |
| Grid | Responsive 12-column desktop foundation | Provisional |
| Desktop sidebar | 256px / 76px collapsed | Provisional |
| Desktop header | 68px | Provisional |
| Surface palette | Neutral, soft green-grey surfaces | Provisional |
| Brand direction | Teal — friendly and contemporary (choice C) | Provisional selection |
| Brand and semantic palette | Teal scale, neutral scale and semantic status colours in Section 9 | Proposed; visual and contrast review pending |
| Interaction colour states | Default, hover, pressed, focus, disabled and selected tokens | Proposed; prototype validation pending |
| Dark mode | Not specified | Pending |
| Standard card radius | 12px | Provisional |
| Shadows | Subtle and selective | Provisional |
| Exact palette values | Teal proposal documented in Section 9 | Provisional; pending visual review |
| Mobile navigation | Role-aware bottom navigation with compact top bar; secondary destinations under More | Provisional selection; prototype review pending |
| Component library | Not designed yet | Pending |
| Dashboard and persona screens | Not designed yet | Pending |

## 12. Change control

When a design decision is revised:

1. Update the relevant section in this document.
2. Update the decision register and status.
3. Update affected prototypes and shared tokens.
4. Record why the change was made and which screens/components it affects.
5. Keep previous approved versions or decision history where the change is significant.

A decision is considered **approved** only after explicit product-owner approval. Until then, it remains a provisional default.

## 13. Immediate next steps

1. Define the full semantic colour system, including light and dark modes.
2. Define mobile navigation and application-shell behaviour.
3. Build the first visible mobile-first HTML/CSS prototype.
4. Review the rendered result before approving or freezing any of the provisional foundations.

---

**Guiding principle:** Design first, render early, review honestly, revise freely, and implement only after approval.


## 14. Revised administrator workspace and visual exploration — 2027-01-01

The initial generic SaaS dashboard direction was rejected after review against the product owner's supplied PreSkool reference. The administrator experience is now being explored as a school-management product with multiple substantial work domains.

### Navigation architecture proposal

Adopt **one SchoolOS application with switchable management workspaces** rather than one flat sidebar containing every module or separate disconnected applications.

The topbar workspace selector is proposed to switch among:
- School overview
- Finance management
- Academic management
- People & HR
- School operations
- Reports & analytics

The selected workspace changes the sidebar module groups and page context. School/campus identity, account, global search and notifications remain in the shared application shell. Workspace selection is navigation only; backend permissions remain authoritative. This is a provisional design proposal pending product-owner approval.

### Visual exploration revision

The next prototype explores:
- Nunito Sans instead of Plus Jakarta Sans.
- Larger typography: body around 14–15px, navigation 14px, card headings 17px, page title 30px and KPI values 29px.
- Stronger blue/indigo interactive colour, with purposeful cyan, violet, green and amber data accents.
- Lucide line icons instead of Unicode symbols.
- Portrait-photo placeholders instead of initials-only avatars.
- More defined borders, stronger card hierarchy, deliberate panel composition and modest elevation.
- A more expressive welcome panel and operational quick actions.

These are experimental values, not approved permanent design tokens. The earlier teal direction remains a historical selection, but this newer visual exploration intentionally tests a more vivid blue/indigo direction after feedback that the teal prototype felt dull.

### Decision status

| Decision | Status |
|---|---|
| One application with switchable management workspaces | Proposed; needs product-owner review |
| Topbar workspace selector | Proposed; prototype interaction available |
| Workspace-specific sidebar navigation | Proposed; prototype interaction available |
| Nunito Sans | Exploration candidate |
| Blue/indigo primary accent | Exploration candidate; replaces teal in this prototype only |
| Larger type scale | Exploration candidate; validate on actual devices |
| Lucide icons | Prototype implementation |
| Portrait-photo avatars | Stock placeholder only; final asset policy pending |
| Finance workspace as a first-class admin area | Proposed; scope must be reconciled to approved finance roadmap |

Do not mark these decisions approved until the product owner explicitly confirms them. Update the earlier typography, font, colour and navigation entries above when the new direction is approved.
