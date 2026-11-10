---
name: use-base-kanban
description: >-
  LifePlannerFront kanban structure (BaseKanban). Use when rendering status
  columns, alone or as the DataView kanban presentation.
---

# Use BaseKanban

`LifePlanner.html` `#t-estrutura-kanban`. Columns are status. The card moves when the status changes. The guide's prototype is the visual reference. The component exists at the path below. Do not paginate the board.

## Paths

| Piece | Path |
| --- | --- |
| Export | `components/structures/kanban/core/BaseKanban.tsx` |
| Props | `shared/types/app/components/structures/kanban/BaseKanbanTypes.ts` |
| Helpers | `shared/utils/components/structures/kanban/baseKanbanHelpers.ts` |
| Styles | `shared/styles/components/structures/kanban/core/BaseKanban.css` |

## Params

`data`, `columns` (`id`, `label`, optional `limit`), `getColumnId`, `getRowId`, `renderCard`, optional `onMove`.

Drag onto a column, or the Move select, calls `onMove(row, toColumnId)`. A column at its limit does not accept a drop.

## Usage

Standalone: render `BaseKanban`. Inside DataView: pass `kanban` on the renderer when `presentation` is `kanban`. The shell hides the footer for this presentation. Search and filters stay on the DataView header.

## Do not

- Paginate the board.
- Import the card grid or the table from this package. `renderCard` is the screen's card.
