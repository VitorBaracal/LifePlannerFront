---
name: create-module-pack
description: >-
  Scaffolds a new LifePlannerFront switchable product module: EnumModuleSystem,
  registry metadata, Lucide icon, sidebar component, nav/quick-action registries,
  home AppRoute/page, and AppRouter wiring. Use when adding a new product module
  like Tasks/Finance/Travel — not for a single page inside an existing module.
---

# Create module pack

Follow always-on rules: `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Collect naming map first

| Concept | Example |
| --- | --- |
| ModuleSystemId | `health` (URL prefix) |
| Enum key | `HEALTH` |
| Folder code | `hlt` |
| Labels | Health / Health |
| Accent color | `#0d9488` |
| Lucide icon | `HeartPulse` |
| Home route key / path | `HEALTH_OVERVIEW` / `/health/overview` |
| Home page / SideBar | `HealthOverviewPage` / `HealthSideBar` |

Path **must** start with `/${ModuleSystemId}` so `resolveModuleFromPath` works.

## Steps

1. Extend `EnumModuleRegistry.ts` (EnumModuleSystem, MODULE_REGISTRY, MODULE_LIST, Lucide registry, SIDEBAR_REGISTRY).
2. Extend `ModuleSystemIcon` in `ModuleSystemDefinition.ts`.
3. Add AppRoutes + page + AppRouter (follow `create-module-screen` patterns).
4. Create `components/modules/<folder>/sidebar/<Name>SideBar.tsx` mirroring Finance/Tasks.
5. Add `EnumSideBar*NavRegistry` + quick-actions registry under `shared/enums/app/modules/<folder>/`.
6. Do not treat `usr`/`sys` as switchable product modules unless the user explicitly wants that.

## Done checklist

- [ ] Module appears in switcher (MODULE_LIST)
- [ ] Sidebar resolves for the module id
- [ ] Home route/page wired
- [ ] Nav registries present
- [ ] English TSDoc on new files
