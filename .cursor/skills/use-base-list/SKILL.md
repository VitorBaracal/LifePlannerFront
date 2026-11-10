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
| Props | `shared/types/app/components/structures/list/BaseRecordListTypes.ts` |
| Styles | `shared/styles/components/structures/list/core/BaseRecordList.css` |

## Params

`data`, `getRowId`, `renderRow`, `density` (`comfortable` | `compact`), optional `onRowActivate` (the whole row is clickable only for that single destination), `loading`, `emptyMessage`.

## Usage

Standalone: render `BaseRecordList`. Inside DataView: pass the same props as `list` on `BaseDataViewPresentationRenderer` when `presentation` is `list`. The grid uses presentation `table` and the `table` prop. The footer may paginate a list. Groups in the toolbar appear only for `table`.

## Do not

- Use Core `BaseList` for records.
- Add table columns, header sort, or mass selection to this structure.
