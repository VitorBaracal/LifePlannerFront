---
name: component-library
description: >-
  Defines LifePlannerFront component layers, the file-header comment contract,
  and prop order. Use when classifying a component, removing type, function, or
  prop comments, ordering props, or writing a per-component usage agent.
---

# Component library

Follow `lifeplanner-core`, `module-placement`, `documentation-standards`, and `clean-architecture`. This skill locks the comment pass. It does not add a screen, a call, or a behavior change.

## Sources

- Visual behavior, variants, states, and accessibility: `LifePlannerDocs/LifePlanner.html`. Start at `#t-cidx` and `#t-cp`, then the piece section (`#t-btn` for buttons).
- Folder and layer: `lifeplanner-context` and `LifePlannerDocs/Pattern/Client/03-Interface-pieces.md`.
- The HTML "Lugar" / "Hoje no front" column is a snapshot. Do not move a structure back under `components/core/` or `components/shared/`.

## Pass order

Work in this order. One public component per commit.

1. **Core** — `components/core/`. Buttons first, then the guide shelf.
2. **Modules** — shell in `components/modules/fnt/` before `tsk`, `fin`, and `trv`.
3. **Shared** — `components/shared/`. Today that is `BaseDateRangeField`, then `CreateModal`.
4. **Structures** — the eight forms, in guide order: DataView, table, list, cards, timeline, charts, kanban, calendar.

Classify with the context decision order before scheduling the pass. The first line that fits wins.

## Layers

| Piece | Home | Imports |
| --- | --- | --- |
| Primitive | `components/core/<category>/` | Does not import Shared or a Structure. |
| Shell | `components/modules/fnt/` | Core. |
| Module UI | `components/modules/<tsk\|fin\|trv\|usr\|sys>/` | Core. |
| Shared widget | `components/shared/` | Core. Not a collection form. |
| Structure | `components/structures/<form>/` | Core. Does not import another structure. |

`BaseList` and `BaseCard` are Core. `BaseRecordList` and `BaseDataViewCardGrid` are structures. The guide calls filter, group, and settings panels Shared; on disk they live in the table package. Clean them in the table commit. Do not add a second copy. A task, sprint, or budget record card is a Shared proposal, not `BaseCard` and not the card grid.

## Comment contract

Applies to a component `.tsx` only. Enums, API calls, dispatchers, and `{component}Helpers.ts` keep their TSDoc.

**Stays** — the file header, and only that:

```text
/**
 * Created at: <DD/MM/YYYY>
 * Author: Vitor Guimarães TI
 * Module: <Module>
 * Description: <one or two short sentences>
 */
```

Omit `Module` only when peers in that folder omit it.

**Goes** — a TSDoc block on a type, on the function, and on a prop. Nothing sits between props. On `BaseButton`, that is the blocks on `BaseButtonVariant`, `BaseButtonSize`, and `BaseButton`, plus the `isLoading` line.

## Prop order

The props type and the destructure use the same order. No comment between props.

1. Appearance — `variant`, `size`
2. Semantics — `type`, `form`, `name`, `id`, `aria-*`
3. State — `disabled`, `isLoading`, `value`, `checked`
4. Content — `children`, label, icon
5. Events — `onClick`, `onChange`, other `on*`
6. `className` last

A prop that is not in the list joins the group it belongs to. Do not invent a prop to fill a group.

## Commit unit

- One public export (the component a screen mounts) per commit.
- A named child shares that commit when the public component is the group: `BaseRadio` with `BaseRadioGroup`, `BaseTabs` with `BaseTabPanel`, `BaseMenu` with `BaseMenuItem`, `ProfileDropdown` with `ProfileDropdownItem`.
- `*Context` is cleaned in the parent's commit and gets no agent.
- An internal structure file is cleaned in the form's commit. It does not get its own agent.
- The form agents already exist. Add a Parameters section there. Do not create a second specialist.
- The commit touches that `.tsx` (and the named child) plus the usage agent. No CSS, no helper, no new prop.

Component commit message: `docs: document <Component> usage and drop inline component comments.`

## Usage agent

Path: `.cursor/agents/lifeplanner-<kebab-name>.md` (for example `lifeplanner-base-button.md`). Readonly. Fill every section from the component and the HTML anchor. Do not restate this skill.

```text
# <Component>

## Place
Layer and folder.

## Guide
HTML anchor. When to use. When not to use.

## Variants and states
What the guide and the file actually support.

## Props
Each prop: type, default, effect. Same order as the type.

## Peer
The file to copy.
```

A structure form writes that same matter as a Parameters section on `lifeplanner-dataview-structure`, `lifeplanner-table-structure`, `lifeplanner-list-structure`, `lifeplanner-cards-structure`, `lifeplanner-timeline-structure`, `lifeplanner-chart-structure`, `lifeplanner-kanban-structure`, or `lifeplanner-calendar-structure`.
