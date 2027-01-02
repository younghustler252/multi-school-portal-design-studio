# SchoolOS application shell prototype

A static, mobile-first UI/UX prototype for reviewing the SchoolOS application shell and selected school-administration screens.

## Run locally

Serve the prototype over HTTP because browsers restrict JavaScript ES modules opened directly through `file://`. From the repository root, run `python3 -m http.server 8000`, then open `http://localhost:8000/prototypes/application-shell-v1/`. No build step or package installation is required. An internet connection is used for the optional Inter font and Lucide icon library.

## Project structure

```text
application-shell-v1/
├── index.html
└── assets/
    ├── css/
    │   ├── main.css
    │   ├── tokens.css
    │   ├── base.css
    │   ├── shell.css
    │   ├── typography-and-controls.css
    │   ├── dashboard.css
    │   └── branch-management.css
    └── js/
        ├── app.js
        ├── data/
        │   └── navigation-profiles.js
        ├── components/
        │   ├── account-menu.js
        │   └── theme-toggle.js
        └── pages/
            └── branch-management.js
```

## Architecture boundaries

- `index.html` owns the semantic shell and shared page-heading region.
- `assets/css/main.css` is the CSS entry point; each imported stylesheet has a defined concern.
- `tokens.css` owns design tokens; `base.css` owns reset and global defaults.
- `shell.css` owns the application shell and shared navigation layout.
- `typography-and-controls.css` owns refinements and shared controls.
- `dashboard.css` owns dashboard-specific layout and components.
- `branch-management.css` owns branch-directory and editor styling.
- JavaScript uses native ES modules. Navigation data, account menu, theme control and branch-management behaviour are isolated from the application entry point.

## Branch management behaviour

The branch directory starts with two illustrative campuses. Add and edit actions update an in-memory array and re-render the cards and summary counts for the current page session. New entries receive zero staff/student counts until those workflows are designed. This is local preview state only: it does not persist across reloads, update the branch switcher, call an API, or modify SchoolOS data.

## Scope and limitations

All names, addresses, metrics and activity are synthetic. There is no backend, authentication, authorization, tenant resolution, persistence or production integration. Preview access profiles are design-review presets only. This prototype is not approved for production implementation.
