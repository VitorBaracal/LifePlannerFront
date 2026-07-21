---
name: lifeplanner-route-page-creator
description: Creates LifePlannerFront routes with a base module page (AppRoutes, AppRouter, page under pages/modules, optional sidebar nav). Use when the user wants a new route, page, screen, or to wire a navigable sidebar item to a real page.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront route + base page creator

## Coordination

- **Docs:** New files must follow **`lifeplanner-react-doc-standards`** (Created at / Author / Module / Description).
- **Commits:** Prefer **`lifeplanner-commit-messages`** when the user asks for a commit message after the work.
- **Do not** invent API calls or heavy UI here unless asked; default is a **base page** matching existing module placeholders (`TasksDashboardPage`, `FinanceOverviewPage`).

## Information you must obtain before generating code

Ask until you have enough to avoid guessing:

1. **Module** folder key: `tsk` | `fin` | `trv` | `usr` | `sys` (and display Module line: Tasks / Finance / Travel / Usr / Sys).
2. **Page name** (PascalCase, ends with `Page`), e.g. `TasksMyTasksPage`.
3. **Path** (URL), e.g. `/tasks/my-tasks`.
4. **AppRoutes key** (SCREAMING_SNAKE), e.g. `TASKS_MY_TASKS`.
5. **Access:** public (`PublicRoute`) vs protected (`ProtectedRoute` + `AuthenticatedLayout`) — default **protected** unless it is login/auth-related.
6. **Sidebar:** whether to set `navigable: true` and point `navigate` at `AppRoutes.<KEY>` in the module’s `EnumSideBar*NavRegistry`.

If something is missing, ask in chat and do **not** invent paths that conflict with existing `AppRoutes`.

## Primary workflow (in order)

### 1. Route constant — `LifePlanner/src/app/router/routes/AppRoutes.ts`

- Add `KEY: '/module/segment'` to `AppRoutes`.
- Keep `as const` and the `AppRoute` type export intact.

### 2. Base page — `LifePlanner/src/pages/modules/<module>/<PageName>.tsx`

Mirror the module placeholder pattern:

```tsx
import { getModuleDefinition } from '@/shared/enums/app/navigation/EnumModuleRegistry'
import { EnumModuleSystem } from '@/shared/enums/app/navigation/EnumModuleSystem'

/**
 * Created at: <DD/MM/YYYY>
 * Author: Vitor Guimarães TI
 * Module: <Module>
 * Description: <short description>.
 */
export function PageName() {
  const module = getModuleDefinition(EnumModuleSystem.<MODULE>)

  return (
    <main className="module-page">
      <h1 className="module-page__title">{module.label}</h1>
      <p className="module-page__subtitle"><Subtitle></p>
    </main>
  )
}
```

- Use `module-page` / `module-page__title` / `module-page__subtitle` unless the page is public/special (then follow `LoginPage` with its own layout class).
- Named export matching the file name; **no** default export.
- Styles for `module-page` already live in `shared/styles/pages/modules/ModulePage.css` — only add a new CSS file when the page needs unique layout.

### 3. Router — `LifePlanner/src/app/router/routes/AppRouter.tsx`

- Import the page with `@/pages/modules/...`.
- Register `<Route path={AppRoutes.KEY} element={<PageName />} />` under the correct route group (`PublicRoute` or `ProtectedRoute` → `AuthenticatedLayout`).
- Do **not** change catch-all / home redirects unless the user asks.

### 4. Sidebar nav (when requested or when an existing nav stub exists)

- Prefer registries under `LifePlanner/src/shared/enums/app/modules/<module>/EnumSideBar*NavRegistry.ts` (canonical app enums).
- Set `navigate: AppRoutes.KEY` and `navigable: true` for the matching entry.
- If the icon key is new, extend `SideBarNavIconKey` in `shared/types/app/core/SideBarNavDefinition.ts` and ensure the icon mapper supports it.
- Do **not** leave hard-coded path strings when an `AppRoutes` constant exists.

## Naming and layout rules

| Piece | Convention |
| --- | --- |
| Page file | `PascalCase` + `Page.tsx` under `pages/modules/<mod>/` |
| Route path | kebab-case segments under the module prefix (`/tasks/...`, `/finance/...`, `/travel/...`) |
| AppRoutes key | `MODULE_FEATURE` SCREAMING_SNAKE |
| Export | `export function PageName()` |

## Out of scope (unless user expands the request)

- Building full feature UIs under `features/` (delegate composition to **`lifeplanner-component-creator`** or the main agent after the base page exists).
- Creating API calls (use **`lifeplanner-api-call-creator`**).
- Changing module registry / module switcher for a **new system module** — use **`lifeplanner-module-pack-creator`** instead.

## Done checklist

- [ ] `AppRoutes` constant added
- [ ] Page file created with header + `module-page` shell (or correct public shell)
- [ ] `AppRouter` import + `<Route>` registered in the right group
- [ ] Sidebar registry updated when the page should be navigable
- [ ] No duplicate paths; TypeScript path aliases use `@/`
