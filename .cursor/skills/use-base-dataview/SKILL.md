---
name: use-base-dataview
description: >-
  LifePlannerFront BaseDataView shell — regions, drawer slots, presentation
  renderer, and footer rules. Use when changing the collection shell, not the
  table grid or a single entity list screen.
---

# Use BaseDataView

Follow always-on rules: `lifeplanner-core`, `module-placement`, `clean-architecture`, `documentation-standards`.

## Guide

`LifePlanner.html` `#t-tab`. Header, body, and optional footer. The shell does not draw the record. One child structure at a time. Filter, group, and settings panels are not this structure. The guide calls them Shared. The files live with the table. A chart, a timeline, a kanban, and a calendar do not paginate.

It is the shell, not a standalone record view. Every child form also works alone, outside this shell.

## Paths

| Piece | Path |
| --- | --- |
| Public export | `components/structures/dataview/core/BaseDataView.tsx` |
| Presentation renderer | `components/structures/dataview/core/BaseDataViewPresentationRenderer.tsx` |
| Header / body / footer / drawer | `components/structures/dataview/layout/` |
| Props | `shared/types/app/components/structures/dataview/BaseDataViewTypes.ts` |
| Footer + drawer helpers | `shared/utils/components/structures/dataview/baseDataViewShellHelpers.ts` |
| Styles | `shared/styles/components/structures/dataview/` |

## Composition

Internal classes meet in **one** export:

- `BaseDataViewHeader` + toolbar (search, presentation switcher, drawer tools, primary action)
- `BaseDataViewBody` (required) — hosts the active child
- `BaseDataViewFooter` (optional) — page size + pagination
- `BaseDataViewSideDrawer` — slot, not a Structure

## Params

| Param | Role |
| --- | --- |
| `header` | Required. Title and toolbar. An empty title is omitted. The primary action renders only when `onPrimaryActionClick` is set. The shell does not know which modal it opens. |
| `quickFilter` on the header | Optional control in the header toolbar, after search. The screen owns it and it filters at once. It is not a row under the header. Its trigger uses the search field radius (`--radius-md`), gray fill (`--search-field-background`), and border (`--color-border`). It is not a pill. |
| `toolbarAlign` on the header | `start` or `end`. Places the search and the quick filters on that side. The view switcher and the drawer tools stay at the end. Omit for `end`. |
| `body` | Required. The active Structure. |
| `footer` | Optional. Omitted means no footer region. |
| `presentation` | Optional. When set, the shell hides the footer for `kanban` and `calendar`. `list` and `cards` keep it. Omit to always honor `footer`. |
| `filtersPanel`, `groupsPanel`, `settingsPanel` | Panel slots. Panel components live with the table package; they are not Structures. Filters and groups open a floating panel from their toolbar buttons. Settings stays the side drawer and renders only when `settingsPanel` is set. The groups tool renders for `table`, and for `list` when `groupsPanel` is set. |
| `accentColor` | Optional module accent. |
| Bulk bar | Not a shell slot. `BaseDataViewBulkBar` sits in the body, above the collection, when the screen has a selection. The screen passes the count sentence and any number of actions. Clear selection stays on the bar. |
| `presentations` on the header | Optional. Limits the switcher to those forms, in the order given. Omit to offer every form. |

Search renders only when the screen passes `search` on the header toolbar. A quick filter renders only when the screen passes `quickFilter` on the header, in the toolbar after search. The presentation switcher renders only when the screen passes `onPresentationChange`.

## Footer rule

Paging a board or a calendar cuts the reading. `shouldRenderBaseDataViewFooter` returns false for `kanban` and `calendar`. Timeline and charts follow the same rule when those ids exist. Switching presentation does not swap the header chrome.

## Renderer

`BaseDataViewPresentationRenderer` mounts one child:

- `table` → `BaseTableGroupedView` (`table` prop)
- `list` → `BaseRecordList` (`list` prop)
- `cards` → `BaseDataViewCardGrid`
- `kanban` → `BaseKanban`
- `calendar` → `BaseCalendar`
- `timeline` → `BaseTimeline`
- `chart` → `BaseChart`

Do not import sibling Structures from header, footer, or drawer code. Only the renderer chooses the child.

## Do not

- Put a quick filter in a row under the header. It belongs in the header toolbar.
- Put the shell back under `components/core/`.
- Put filter, groups, or settings panels in a new Structure package.
- Paginate kanban or calendar.
- Teach table columns, density, or cell registries here — that is `use-base-table`.
