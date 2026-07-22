---
name: lifeplanner-module-pack-creator
description: Scaffolds a full LifePlannerFront system module pack — EnumModuleSystem, registry metadata, module icon, sidebar + nav/quick-action registries, base route/page, and AppRouter wiring. Use when the user wants a new product module (not just a page inside an existing one).
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront system module pack creator

## When to use this vs other agents

| Need | Agent |
| --- | --- |
| **New system module** (switcher entry, own sidebar, own URL prefix) | **This agent** |
| Extra page inside an existing module | `lifeplanner-route-page-creator` |
| Core UI / primitive piece only | `lifeplanner-component-creator` |
| HTTP call layer | `lifeplanner-api-call-creator` |

Do **not** use this agent for `usr`/`sys` auth chrome unless the user explicitly wants a new **switchable product module** like Tasks / Finance / Travel.

## Coordination

- **Docs:** All new files follow **`lifeplanner-react-doc-standards`**.
- **Commits:** Prefer **`lifeplanner-commit-messages`** when asked after the pack lands.
- **Gold peers:** mirror **Finance** (`fin`) or **Tasks** (`tsk`) end-to-end — same file shapes, not a new architecture.
- After the pack exists, extra screens go through **`lifeplanner-route-page-creator`**.

## Naming map (fill once, reuse everywhere)

Ask the user until this table is complete. Example for a hypothetical Health module:

| Concept | Example | Rules |
| --- | --- | --- |
| **ModuleSystemId** (`EnumModuleSystem` value) | `health` | kebab/lowercase; **must** be the URL prefix (`/health/...`) |
| **Enum key** | `HEALTH` | SCREAMING_SNAKE on `EnumModuleSystem` |
| **Folder code** | `hlt` | short folder under `pages/modules`, `components/modules`, `enums/app/modules` (like `tsk`/`fin`/`trv`) |
| **Display label** | `Health` | `label` / `shortLabel` in registry |
| **Accent color** | `#0d9488` | hex used as `--module-accent` |
| **ModuleSystemIcon** | `health` | extend union in `ModuleSystemDefinition.ts` (same string as id) |
| **Lucide icon** | `HeartPulse` | entry in `MODULE_LUCIDE_ICON_REGISTRY` |
| **Home route key** | `HEALTH_OVERVIEW` | AppRoutes constant |
| **Home path** | `/health/overview` | **must** start with `/${ModuleSystemId}` so `resolveModuleFromPath` works |
| **Home page** | `HealthOverviewPage` | `pages/modules/<folder>/` |
| **SideBar component** | `HealthSideBar` | `components/modules/<folder>/sidebar/` |

If any field is missing, ask — do **not** invent a URL prefix that fails `pathname.startsWith('/' + module.id)`.

## Information you must obtain

1. Everything in the naming map above.
2. **Initial sidebar nav items** (ids, labels, icon keys from `SideBarNavIconKey`, which one is the navigable home).
3. **Quick actions** (optional but usual): labels, icons, stub paths (`navigable: false` until real pages exist).
4. Whether the user wants a specific **Lucide** icon for the module (or pick a sensible default).

## Primary workflow (strict order)

### 1. Module registry — `EnumModuleRegistry`

File: `LifePlanner/src/shared/enums/app/core/EnumModuleRegistry.ts`

In the **same file**, add:

1. `EnumModuleSystem.KEY: 'id'` (ModuleSystemId updates via `typeof`)
2. `MODULE_REGISTRY[EnumModuleSystem.KEY]` with `id`, `label`, `shortLabel`, `accentColor`, `icon`, `basePath: AppRoutes.HOME_KEY`
3. Append to `MODULE_LIST` (order = module switcher order — ask if unsure; default append at end)
4. `MODULE_LUCIDE_ICON_REGISTRY[EnumModuleSystem.KEY]` with the Lucide outline icon
5. `SIDEBAR_REGISTRY[EnumModuleSystem.KEY]` with the module SideBar component (after the component file exists — wire in step 7)

> Note: `basePath` references `AppRoutes` — add the route constant in step 3 **in the same change** so TypeScript stays valid (route file first if needed).

### 2. Icon type — `ModuleSystemDefinition`

File: `LifePlanner/src/shared/types/app/core/ModuleSystemDefinition.ts`

- Extend `ModuleSystemIcon` union with the new icon key (same string as `ModuleSystemId`).

### 3. Home route + base page + router

Follow **`lifeplanner-route-page-creator`** conventions for this single home screen:

1. `AppRoutes.HOME_KEY = '/<id>/…'`
2. Page under `pages/modules/<folder>/<HomePage>.tsx` using `module-page` shell + `getModuleDefinition(EnumModuleSystem.KEY)`
3. `AppRouter`: protected + `AuthenticatedLayout` `<Route path={AppRoutes.HOME_KEY} element={<HomePage />} />`

### 4. Sidebar nav registry

File: `LifePlanner/src/shared/enums/app/modules/<folder>/EnumSideBar<Name>NavRegistry.ts`

Mirror Finance/Tasks:

- `EnumSideBar<Name>Nav` id const
- `EnumSideBar<Name>NavRegistry: Record<…, SideBarNavDefinition>`
- `SIDEBAR_<NAME>_NAV_LIST` array
- Home entry: `navigate: AppRoutes.HOME_KEY`, `navigable: true`
- Other stubs: path strings under `/<id>/…`, `navigable: false` until real pages exist
- Icons must already exist on `SideBarNavIconKey` / `MapSideBarNavItems` — **reuse** existing keys; only extend the union + mapper if the user needs a new glyph

### 5. Quick actions registry

File: `LifePlanner/src/shared/enums/app/modules/<folder>/EnumSideBar<Name>QuickActionsRegistry.ts`

- Same shape as Finance quick actions
- Default `navigable: false` for stubs

### 6. SideBar component

File: `LifePlanner/src/components/modules/<folder>/sidebar/<Name>SideBar.tsx`

Mirror `FinanceSideBar` / `TasksSideBar`:

- `getModuleDefinition` for header title/icon
- `mapSideBarNavItems` / `mapSideBarQuickActions` on the new lists
- Render `<SideBar {...config} />`

### 7. Wire sidebar into shell

In `LifePlanner/src/shared/enums/app/core/EnumModuleRegistry.ts`:

- Import the new SideBar
- Add `[EnumModuleSystem.KEY]: NameSideBar` to `SIDEBAR_REGISTRY`

## Hard rules

- **URL prefix = `EnumModuleSystem` value.** `resolveModuleFromPath` matches `/${module.id}`; wrong prefix breaks accent, sidebar, and switcher.
- **Do not** add API calls, features, or heavy page UI in the pack unless the user expands scope.
- **Do not** change default redirects (`HOME` → Tasks) unless the user asks to land on the new module.
- Prefer **English** for nav labels when peers in that module are English; Finance quick actions currently mix PT — match the **module’s** existing language or ask.
- Empty folders under `shared/api/modules/<folder>/` are optional; create only if the user wants API scaffolding in the same request (then hand off details to **`lifeplanner-api-call-creator`**).

## Out of scope

- Pages beyond the single home route (use route-page creator afterward).
- Footer registry / preferences / trash (shared across modules).
- Backend module entitlements (`ModuleUser`) unless the user explicitly ties frontend pack to that API.

## Done checklist

- [ ] `EnumModuleRegistry` updated (`EnumModuleSystem`, `MODULE_REGISTRY`, `MODULE_LIST`, Lucide icon, `SIDEBAR_REGISTRY`)
- [ ] `ModuleSystemIcon` extended
- [ ] `AppRoutes` home + page + `AppRouter` route
- [ ] Nav + quick-action registries under `enums/app/modules/<folder>/`
- [ ] `<Name>SideBar` created and registered
- [ ] Switcher shows the module; navigating home activates correct sidebar/accent
- [ ] TSDoc headers on all new files
