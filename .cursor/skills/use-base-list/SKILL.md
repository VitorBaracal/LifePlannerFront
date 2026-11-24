---
name: use-base-list
description: >-
  LifePlannerFront record-list structure (BaseRecordList). Use when rendering
  one column of records, alone or as the DataView list presentation.
---

# Use BaseRecordList

`LifePlanner.html` `#t-estrutura-lista`. This is the record column. Core `BaseList` is a menu, not this structure.

## Paths

| Piece | Path |
| --- | --- |
| Export | `components/structures/list/core/BaseRecordList.tsx` |
| Row | `components/structures/list/layout/row/BaseRecordListRow.tsx` |
| States | `components/structures/list/states/BaseRecordListState.tsx` |
| Props | `shared/types/app/components/structures/list/BaseRecordListTypes.ts` |
| Styles | `shared/styles/components/structures/list/core/BaseRecordList.css` |

## Params

`data`, `getRowId`, `renderRow` (the feature's row body), `density` (`comfortable` | `compact`), optional `onRowActivate` (the whole row opens that one destination and receives `{ row, rowId }`), optional `rowActions` (the actions button and the secondary button open the same menu), `loading`, `emptyMessage`.

The structure does not call the API. `rowActions` is a list the feature builds. Each item has its own `onSelect`. Open and edit are those items, not a list action. Activate stays `onRowActivate`.

## Usage

Standalone: render `BaseRecordList`. Inside DataView: pass the same props as `list` on `BaseDataViewPresentationRenderer` when `presentation` is `list`. The grid uses presentation `table` and the `table` prop. The footer may paginate a list. The groups tool appears for `table`, and for `list` when the shell receives `groupsPanel`. The list itself stays one column; the screen draws the sections.

## Do not

- Use Core `BaseList` for records.
- Add table columns, header sort, or mass selection to this structure.
