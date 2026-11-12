---
name: create-enum-registry
description: >-
  Creates LifePlannerFront Enum + Registry pairs under shared/enums (ids,
  typed Record, ordered list helper) for nav, menus, toasts, and similar
  catalogs. Use when adding or extending Enum* / Enum*Registry files.
---

# Create enum registry

Follow always-on rules: `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Placement

| Kind | Path |
| --- | --- |
| Language, module system, dictionary, toast | `shared/enums/app/core/<language\|module\|dictionary\|toast>/` |
| Structure catalog | `shared/enums/app/components/structures/<form>/` |
| Front shell (fnt) | `shared/enums/app/modules/fnt/` |
| Product module | `shared/enums/app/modules/<tsk\|fin\|trv\|usr\|sys>/` |
| API endpoints | `shared/enums/api/core/` (existing endpoint enum peers) |
| Frontend exceptions | `shared/enums/app/exceptions/` |

File name: `Enum<Area><Purpose>Registry.ts` (e.g. `EnumSideBarTasksNavRegistry.ts`, `EnumProfileDropdownRegistry.ts`).

## Collect before coding

1. Module (`Core` / `Fnt` / `Tsk` / …) and folder path
2. Purpose (sidebar nav, quick actions, dropdown, toast types, …)
3. Entry fields (id, name, icon, route/`to`, `navigable`, …)
4. Whether a shared definition type already exists (prefer `SideBarNavDefinition` etc.)

## Pattern (preferred for catalogs)

Match peers such as sidebar / profile dropdown registries:

1. **Ids const** — `Enum<Area><Purpose>` with `as const` (SCREAMING_SNAKE keys, kebab or snake string values).
2. **Id type** — `type <Area><Purpose>Id = (typeof Enum…)[keyof typeof Enum…]`.
3. **Definition type** — reuse shared type or local `readonly` shape.
4. **Registry** — `Enum<Area><Purpose>Registry: Record<Id, Definition>` keyed by id consts.
5. **Ordered list** — `get…List()` or `SIDEBAR_…_LIST` const array in stable UI order.
6. **TSDoc** on each export: `Enum responsible for …` / `Registry of …` (English).

Simple single-object enums (e.g. toast types) may stay as one `as const` + type alias when peers do that — do not over-structure.

## Rules

- Visible labels are `AppDictionaryId` values from `EnumAppDictionary`, not sentences. Add the sentence in both dictionary registries. TSDoc stays English.
- Prefer existing definition types under `shared/types/` over inventing new ones.
- Wire `AppRoutes` for navigable entries when a route already exists; mark `navigable: false` for placeholders.
- Do not put registry data inside React components.
- Ask once if module/placement or entry shape is unclear.

## Done checklist

- [ ] Correct `shared/enums/...` path
- [ ] Ids + Registry (+ ordered list when UI needs order)
- [ ] TSDoc on exports
- [ ] Reuses shared definition types when applicable
- [ ] Consumers can import without duplicating catalogs in UI
