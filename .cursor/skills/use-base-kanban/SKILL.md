---
name: use-base-kanban
description: >-
  LifePlannerFront kanban structure (BaseKanban). Use when rendering status
  columns, alone or as the DataView kanban presentation.
---

# Use BaseKanban

`LifePlanner.html` `#estrutura-kanban`. One board is one field. Each column is one value of that field. The card moves when the feature persists the new value. The guide's prototype is the visual reference. Do not paginate the board.

## Paths

| Piece | Path |
| --- | --- |
| Export | `components/structures/kanban/core/BaseKanban.tsx` |
| Frame | `components/structures/kanban/layout/frame/BaseKanbanFrame.tsx` |
| Column | `components/structures/kanban/layout/column/BaseKanbanColumnView.tsx` |
| Card shell | `components/structures/kanban/layout/card/BaseKanbanCardShell.tsx` |
| Drag | `components/structures/kanban/actions/drag/useBaseKanbanDrag.ts` |
| Menu | `components/structures/kanban/actions/menu/BaseKanbanCardMenu.tsx` |
| Props | `shared/types/app/components/structures/kanban/BaseKanbanTypes.ts` |
| Helpers | `shared/utils/components/structures/kanban/baseKanbanHelpers.ts` |

## Params

`field` names the attribute the columns represent (`status`, `priority`, …). `columns` (`id`, `label`, optional `icon`, optional `limit`), `data`, `getColumnId`, `getRowId`. `renderCard` is the feature's card body. Optional `cardActions`, `onMove`, `onCreate`, `isLoading`.

`onMove` receives `{ row, rowId, field, fromColumnId, toColumnId, source }`. `source` is `drag`, `next`, or `menu`. The structure does not call the API. The feature sends the PUT. `buildKanbanFieldPatch(change)` returns `{ [field]: toColumnId }` for that body.

Drag, the **Move** button (next column), and **Move to** in the card menu all call `onMove`. The same column and a column at its limit refuse the change. **Move** stays visible whenever `onMove` is set and is disabled on the last column or when the next column is full. The actions button and the secondary button open the same menu: feature `cardActions`, then the other columns.

`onCreate` receives `{ field, columnId }`. **New** sits on the column. The page opens the same `CreateModal` with that field set to `columnId`, and the field stays visible. The feature creates the record from that modal. `cardActions` are a list the feature builds. Each item has its own `onSelect`. Open and edit are those items, not a board action.

`renderCard({ row, rowId, columnId })` is the only card content. Title, due date, and priority live in the feature, not in this package.

## Usage

Standalone: render `BaseKanban`. Inside DataView: pass `kanban` on the renderer when `presentation` is `kanban`. The shell hides the footer. Search and filters stay on the DataView header.

A status board and a priority board are the same component with a different `field`, `columns`, and `onMove`.

## Do not

- Paginate the board.
- Import another structure. `renderCard` is the feature's card.
- Put the PUT, the task card, or a status enum inside this package.
