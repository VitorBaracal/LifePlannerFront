---
name: use-base-cards
description: >-
  LifePlannerFront card-grid structure. Use when changing BaseDataViewCardGrid
  or mounting it inside or outside DataView. Record cards are Shared, not this
  structure.
---

# Use BaseDataViewCardGrid

## Paths

| Piece | Path |
| --- | --- |
| Export | `components/structures/cards/BaseDataViewCardGrid.tsx` |
| Props | `shared/types/app/components/structures/cards/BaseDataViewCardGridTypes.ts` |
| Styles | `shared/styles/components/structures/cards/BaseDataViewCardGrid.css` |

## Params

| Param | Role |
| --- | --- |
| `data` | Rows of the current page. The grid does not call an endpoint. |
| `getRowId` | Stable id for each card. |
| `renderCard` | Screen-owned card. This is what changes per module. |
| `loading`, `emptyMessage` | Grid states. A full empty state with an action is Shared, not this grid. |

## Usage

Standalone: render the grid with those params. Inside DataView: pass the same props through `BaseDataViewPresentationRenderer` when `presentation` is `cards`. The shell footer may paginate. Density is fixed. Sort stays in a screen menu, not in column headers.

## Do not

- Import the table, list, or other Structures.
- Treat Core `BaseCard` or a task/sprint card as this structure.
