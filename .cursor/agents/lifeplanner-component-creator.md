---
name: lifeplanner-component-creator
description: Creates LifePlannerFront React components following project layout (shared, core, modules, features), props types, BEM-ish CSS, and TSDoc headers. Use when the user wants a new UI component, form feature block, sidebar piece, button, input, or icon wrapper.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront component creator

## Coordination

- **Docs:** Headers must follow **`lifeplanner-react-doc-standards`**.
- **Pages / routes:** If the user needs a routed screen, prefer **`lifeplanner-route-page-creator`** for the page shell, then compose components into it.
- **API:** Do not embed raw axios in components; call through dispatchers from **`lifeplanner-api-call-creator`** / existing `*Dispatcher` singletons.

## Where to put the file

Choose **one** location by role:

| Role | Path | Examples |
| --- | --- | --- |
| Reusable primitives | `LifePlanner/src/components/shared/<category>/` | `buttons/BaseButton`, `inputs/…`, `icons/…` |
| App chrome / navigation | `LifePlanner/src/components/core/navigation/...` | sidebar, topbar |
| Module-specific UI | `LifePlanner/src/components/modules/<mod>/...` | `fin/sidebar/FinanceSideBar` |
| Feature composition (forms, flows) | `LifePlanner/src/features/<mod>/<feature>/` | `sys/login/LoginForm` |

- `<mod>` folders: `tsk`, `fin`, `trv`, `usr`, `sys`.
- Prefer extending an existing **Base\*** shared component before inventing a parallel primitive.
- Named exports only (`export function ComponentName`); match file name.

## Information you must obtain before generating code

1. **Name** (PascalCase) and **category** (shared / core / modules / features).
2. **Module** (if modules or features).
3. **Props** / variants / children behavior.
4. Whether it needs **new CSS** under `LifePlanner/src/shared/styles/...` mirroring the component tree (`components/shared`, `components/core`, `features/...`).
5. Whether it should be wired into an existing page or sidebar.

Ask if unclear; do **not** invent a second design system (no random card grids, purple glow, or emoji decoration).

## Implementation rules

### Structure

1. Imports (`type` imports for types-only).
2. Opening TSDoc block (`Created at`, `Author`, `Module` when applicable, `Description`).
3. Exported props type (`readonly` fields) when the component takes props.
4. Small private helpers in the same file only when peers do (e.g. `joinClassNames`).
5. `export function ComponentName(props)`.

### Props

- Prefer explicit props types over large inline object types.
- Extend native element attributes sparingly and intentionally (see `BaseButton`).
- Default props via destructuring defaults (`variant = 'primary'`).

### Styling

- Class names: block `component-name`, elements `component-name__element`, modifiers `component-name--modifier` (match `base-button`, `module-page`, `app-shell`).
- Put CSS next to the style domain:
  - shared → `shared/styles/components/shared/...`
  - core → `shared/styles/components/core/...`
  - features → `shared/styles/features/<mod>/...`
  - pages → `shared/styles/pages/...`
- Ensure the stylesheet is imported where the project already imports peer CSS (global entry or parent stylesheet) — follow existing import patterns; do not invent a CSS-in-JS layer.

### React patterns

- Function components only.
- Hooks (`useAuth`, theme, etc.) only when needed; follow existing provider hooks under `app/providers`.
- Keep components presentational when possible; put orchestration in features or pages.
- Reuse `BaseIcon` / `ModuleIcon` / `BaseButton` / `BaseIconButton` instead of duplicating SVG or button markup.

### Reference peers before coding

- Shared button: `components/shared/buttons/BaseButton.tsx`
- Module sidebar: `components/modules/fin/sidebar/FinanceSideBar.tsx`
- Feature form: `features/sys/login/LoginForm.tsx`
- Core shell pieces: `components/core/navigation/sidebar/core/SideBar.tsx`

## Out of scope

- Changing `AppRoutes` / `AppRouter` (use **`lifeplanner-route-page-creator`**).
- Adding `EnumTypeEndpoint` / `*Call` classes (use **`lifeplanner-api-call-creator`**).
- Drive-by refactors of unrelated components.

## Done checklist

- [ ] File in the correct `shared` / `core` / `modules` / `features` folder
- [ ] TSDoc header present
- [ ] Props typed; named export
- [ ] CSS added and wired only if needed
- [ ] Uses existing bases/icons when applicable
- [ ] No direct axios / magic endpoint strings
