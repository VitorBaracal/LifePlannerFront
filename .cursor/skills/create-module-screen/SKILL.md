---
name: create-module-screen
description: >-
  Creates a LifePlannerFront module page with AppRoutes, AppRouter wiring, and
  optional sidebar nav. Use when adding a new screen, route, or page under
  pages/modules for tsk, fin, trv, usr, or sys.
---

# Create module screen

Follow always-on rules: `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Collect before coding

Ask until clear (do not invent conflicting paths):

1. Module folder: `tsk` | `fin` | `trv` | `usr` | `sys`
2. Page name (PascalCase, ends with `Page`), e.g. `TasksMyTasksPage`
3. URL path, e.g. `/tasks/my-tasks` (must start with `/${moduleId}` for product modules)
4. `AppRoutes` key (SCREAMING_SNAKE), e.g. `TASKS_MY_TASKS`
5. Access: protected (default) vs public
6. Sidebar: set `navigable: true` and `navigate` to `AppRoutes.<KEY>`? yes/no

## Steps

1. Add constant to `LifePlanner/src/app/router/routes/AppRoutes.ts`.
2. Create page at `LifePlanner/src/pages/modules/<mod>/<PageName>.tsx` mirroring `TasksDashboardPage` (module-page classes, TSDoc).
3. Wire route in `LifePlanner/src/app/router/routes/AppRouter.tsx` under the correct middleware/layout.
4. If sidebar requested: update `EnumSideBar*NavRegistry` for that module (`navigable: true`, `navigate: AppRoutes.<KEY>`).
5. Do not invent API calls or heavy UI unless asked. A create, edit, or delete modal follows `.cursor/skills/use-record-modal/SKILL.md`: the page keeps `open` and the initial value, and the feature keeps the form and the dispatcher call.
6. The feature folder is that page: `features/<mod>/<page>/`. Put the screen's files directly in it. Do not add a subfolder. A mark or widget that is not the page goes in `components/modules/<mod>/`.
7. A visible sentence follows `.cursor/skills/use-app-dictionary/SKILL.md`. `AppRoutes` stays without a language segment. `useLocalizedPath` adds `?lang=`.

## Done checklist

- [ ] AppRoutes + AppRouter updated
- [ ] Page under correct `pages/modules/<mod>/`
- [ ] TSDoc header present
- [ ] Sidebar registry updated only if requested
- [ ] English only in repo artifacts
- [ ] Visible sentences come from the copy registries
