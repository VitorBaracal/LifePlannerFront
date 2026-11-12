---
name: use-base-cards
description: >-
  LifePlannerFront card-grid structure. Use when changing BaseDataViewCardGrid
  or mounting it inside or outside DataView. A task, sprint, or budget card is a
  Shared proposal in LifePlanner.html, not this structure.
---

# Use BaseDataViewCardGrid

## Paths

| Piece | Path |
| --- | --- |
| Export | `components/structures/cards/core/BaseDataViewCardGrid.tsx` |
| Item | `components/structures/cards/layout/item/BaseDataViewCardGridItem.tsx` |
| States | `components/structures/cards/states/BaseDataViewCardGridState.tsx` |
| Props | `shared/types/app/components/structures/cards/BaseDataViewCardGridTypes.ts` |
| Styles | `shared/styles/components/structures/cards/BaseDataViewCardGrid.css` |

## Params

| Param | Role |
| --- | --- |
| `data` | Rows of the current page. The grid does not call an endpoint. |
| `getRowId` | Stable id for each card. |
| `renderCard` | Feature-owned card. This is what changes per module. |
| `cardActions` | Optional. The actions button and the secondary button open that menu. The feature builds the list. Each item has its own `onSelect`. Open and edit are those items, not a grid action. |
| `loading`, `emptyMessage` | Grid states. A full empty state with an action is Shared, not this grid. |

## Usage

`LifePlanner.html` `#t-estrutura-cards`. The grid does not know task, sprint, or budget. `renderCard` is the screen's card. Core `BaseCard` stays a primitive. Standalone: render the grid with the params above. Inside DataView: pass them through `BaseDataViewPresentationRenderer` when `presentation` is `cards`. The shell footer may paginate. Density is fixed. Sort stays in a screen menu, not in column headers.

## Do not

- Import the table, list, or other Structures.
- Treat Core `BaseCard` or a task/sprint card as this structure.
