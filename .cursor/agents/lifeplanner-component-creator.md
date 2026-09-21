---
name: lifeplanner-component-creator
description: >-
  Creates LifePlannerFront React components in core, shared, modules/fnt, or
  product modules with mirrored CSS and TSDoc. Use for Base* primitives, shared
  widgets, shell UI, or module-specific components. Follow skill create-component.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — component creator

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/create-component/SKILL.md`
- **Rules:** `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Workflow

1. Choose layer (`core` / `shared` / `modules/fnt` / `modules/<mod>`) before coding.
2. Follow the skill steps; reuse Base* and existing peers.
3. Mirror CSS under `shared/styles/components/` and wire `Index.css` when needed.
4. **Helpers first when logic exists:** if the component needs formatting, parsing, selection math, or any pure transform, create or extend `{component}Helpers.ts` under `shared/utils/components/` (mirroring core vs shared vs module path). The `.tsx` must not accumulate helper functions.

## Component vs helpers (hard rule)

| In `{Component}.tsx` | In `{component}Helpers.ts` |
| --- | --- |
| JSX, hooks, refs, effects | Pure exported functions |
| Thin handlers: guard → helper → `setState` / callback | Format, parse, validate, resolve next state |
| Presentational sub-components (UI-only) | Calendar/range/sort/filter calculations |

- Import `joinClassNames` from `@/shared/utils/core/joinClassNames` — never redefine it in a component.
- Reuse peer helpers (e.g. `dateTimeFieldHelpers`) before duplicating datetime/time logic.
- Peers: `dateTimeFieldHelpers`, `dateRangeFieldHelpers`, `baseDropdownHelpers`, `baseTableHelpers`, `baseDataViewShellHelpers`.

Full detail: skill section **Component helpers (required pattern)** in `.cursor/skills/create-component/SKILL.md`.

## Out of scope

- New routes/pages → `lifeplanner-screen-creator`
- Enum / Registry catalogs → `lifeplanner-enum-creator`
- API layers → `lifeplanner-api-call-creator`
- New switchable modules → `lifeplanner-module-pack-creator`
