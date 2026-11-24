---
name: create-component
description: >-
  Creates a LifePlannerFront React component in core, shared, modules/fnt, or
  product modules with mirrored CSS and a file header. Use when adding Base*
  primitives, shared widgets, shell UI, or module-specific components. A
  collection form belongs to its structure specialist, not this skill.
---

# Create component

Follow always-on rules: `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Collect before coding

1. Name (PascalCase) matching file name
2. Layer: `core` | `shared` | `modules/fnt` | `modules/<tsk|fin|trv|usr|sys>`
3. Category folder (e.g. `buttons`, `navigation/topbar/children`)
4. Props / variants / behavior
5. Whether new CSS is needed (mirror under `shared/styles/components/...`)
6. If it is a **Structure** (DataView, table, list, cards, timeline, charts, kanban, calendar): stop. The form specialist owns `components/structures/<form>/`. This skill does not create that package.

## Structures packages

When building or extending a Structure form:

- **One public export** composed of internal classes under a macro skeleton: `core/`, `layout/`, `views/` or `types/` as needed.
- Params are the personalization API; support **standalone** and **DataView body** usage.
- Do not import another Structure package; meet only in DataView.
- The guide classifies filter, group, and settings panels as Shared, not as a structure. On disk they live in `components/structures/table/layout/panels/`. Do not add a second copy under `components/shared/`.
- Dedicated structure agents/skills (when present) override generic placement for that form.

## Steps

1. Place the file under `components/core/`, `components/shared/`, or `components/modules/`. Do not put a primitive in a module, and do not put a structure here. A mark used by a screen is module UI. Do not open `features/<mod>/<something>/` for it. A feature folder is one page and has no subfolders.
2. Named export; `readonly` props; extend Base* when possible.
3. Add CSS next to the mirrored styles tree; import in `Index.css` if peers are there.
4. File header only (`Created at`, `Author`, `Module` when the folder uses it, `Description`). No TSDoc on the props type, the function, or a prop. Order props as in skill `component-library`: appearance, semantics, state, content, events, `className` last. The destructure matches. Enums, calls, and helpers keep their TSDoc.
5. Prefer existing peers (`BaseButton`, `FinanceSideBar`, fnt topbar pieces) over new patterns.
6. **Extract pure logic into component helpers** (see below) — never leave formatting, parsing, selection math, or state-resolution functions inline in the `.tsx`.

## Component helpers (required pattern)

**Rule:** The `.tsx` file is for **UI, hooks, and wiring** (`setState`, callbacks, effects). Any **pure function** belongs in a sibling helpers module under `shared/utils/components/`.

### Placement

| Component layer | Helpers path |
| --- | --- |
| `components/core/<category>/` | `shared/utils/components/core/<category>/` |
| `components/shared/<category>/` | `shared/utils/components/shared/<category>/` |
| `components/structures/<form>/` | `shared/utils/components/structures/<form>/` |
| `components/modules/fnt/...` | `shared/utils/components/modules/fnt/...` |
| `components/modules/<mod>/...` | `shared/utils/components/modules/<mod>/...` |

Mirror the same relative folder structure as the component when the helper is category-specific (e.g. `core/inputs/`, `shared/table/core/`).

### Naming

- File: **`{camelCaseComponent}Helpers.ts`** (exported functions, not classes).
- Drop the `Base` prefix when peers already do (e.g. `BaseDateTimeField` → `dateTimeFieldHelpers.ts`).
- One helpers file per component when logic grows beyond trivial JSX; split by sub-area only when a single file becomes unwieldy.

### What goes in helpers

- Formatting and parsing (dates, times, labels, display text)
- Selection / sort / filter state **resolution** (returns next value; no React)
- Calendar grids, range math, validation, option filtering
- Trigger label/icon resolution, drawer content resolution, etc.

### What stays in the component

- JSX and layout
- `useState` / `useMemo` / `useEffect` / refs. A hook shared by more than one component of a module lives in `shared/hooks/modules/<mod>/<category>/`, the same category as the component. Do not leave it loose in `shared/hooks/modules/<mod>/`. An entity hook stays in `<entity>/`.
- Handlers that **only** guard + call a helper + apply result via `setState` / `onChange`
- Small **presentational sub-components** in the same file (`SortIcon`, endpoint panel shell) when they are UI-only

### Shared utilities vs component helpers

| Kind | Path | Example |
| --- | --- | --- |
| Generic cross-cutting util | `shared/utils/core/` | `joinClassNames.ts` |
| Component-specific helper | `shared/utils/components/{core\|shared\|modules}/...` | `dateTimeFieldHelpers.ts` |

- Do **not** copy `joinClassNames` into components — import `@/shared/utils/core/joinClassNames`.
- Do **not** put generic utils under `shared/utils/components/`; that tree is only for `{component}Helpers` tied to a component.
- Reuse existing helpers before adding new ones (e.g. datetime helpers for time inputs shared by `BaseDateTimeField` and `BaseDateRangeField`).

### Examples (repo peers)

| Component | Helpers file |
| --- | --- |
| `BaseDateTimeField` | `shared/utils/components/core/inputs/dateTimeFieldHelpers.ts` |
| `BaseDateRangeField` | `shared/utils/components/shared/inputs/dateRangeFieldHelpers.ts` |
| `BaseDropdown` | `shared/utils/components/core/dropdowns/baseDropdownHelpers.ts` |
| `BaseTable` | `shared/utils/components/structures/table/core/baseTableHelpers.ts` |
| `BaseDataView` | `shared/utils/components/structures/dataview/baseDataViewShellHelpers.ts` |
| `BaseDataViewPresentationRenderer` | `shared/utils/components/structures/dataview/baseDataViewPresentationHelpers.ts` |

Each helpers file must include the standard export TSDoc header (`Created at`, `Author`, `Description`, optional `Module`).

## Done checklist

- [ ] Correct layer path
- [ ] Styles mirrored (if any)
- [ ] File header present; no type, function, or prop TSDoc; props ordered with `className` last
- [ ] Reuses Base*/icons when applicable
- [ ] No axios / magic endpoints in UI
- [ ] Pure logic lives in `{component}Helpers.ts` under `shared/utils/components/` (not inline in `.tsx`)
- [ ] Component handlers are thin wiring only; no duplicated `joinClassNames`
