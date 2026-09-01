# BaseTable reference

## File map

```text
components/shared/table/
├── core/BaseTable.tsx              Grid only
├── cells/BaseTableFieldCells.tsx   status/priority/datetime/text cells
└── layout/
    ├── shell/
    │   ├── BaseTableShell.tsx
    │   └── BaseTableShellContext.ts   toggleDrawer, isDrawerOpen
    ├── header/
    │   ├── BaseTableHeader.tsx
    │   └── BaseTableHeaderToolbar.tsx
    ├── body/BaseTableBody.tsx        thin wrapper → BaseTable
    ├── footer/
    │   ├── BaseTableFooter.tsx
    │   ├── BaseTableFooterRegistry.tsx
    │   └── BaseTableFooterPagination.tsx
    └── panels/BaseTableSideDrawer.tsx

shared/types/app/components/shared/table/   All *Types.ts
shared/utils/components/shared/table/       Pure helpers
shared/styles/components/shared/table/      Mirrored CSS
shared/enums/app/core/
├── EnumBaseTableFieldRegistry.ts       accessorKey → presentation
└── EnumBaseTableCommonColumnRegistry.ts column defaults
```

## Types overview

### BaseTableColumnDef&lt;TRow&gt;

Runtime column passed to the grid:

- `id`, `header`, `accessorKey` | `accessorFn`, `cell`
- `sortable`, `hideable`, `defaultVisible`, `align`, `className`

### BaseTableColumnDefinition

Registry shape (no React `header` node — string only):

- `id`, `accessorKey`, optional `header`, flags, `presentation` override

### BaseTableShellProps

- `header`, `body`, `footer?`
- `filtersPanel?`, `groupsPanel?`, `settingsPanel?` + optional titles
- `accentColor?`, `className?`

### BaseTableHeaderProps

- `title`, `search?`, `primaryActionLabel?`, `onPrimaryActionClick?`

## Utils

| Function | Role |
| --- | --- |
| `buildTableColumnsFromDefinitions` | Registry → `BaseTableColumnDef[]` with cell renderers |
| `filterVisibleColumns` | Filter columns by visible id list |
| `getDefaultVisibleColumnIds` | Initial visible columns from `defaultVisible` |
| `getSortableColumnOptions` | Sort dropdown options from columns |
| `filterRowsByQuickSearch` | Client search on loaded rows |
| `getBaseTableCellValue` | Resolve cell value for sort/search |
| `buildVisiblePages` | Pagination page number window |

## Hook responsibilities (entity list)

`use<Entity>List` should own:

1. `build<Entity>TableColumns()` memo
2. `visibleColumnIds` + `filterVisibleColumns`
3. API fetch effect on `page` / `pageSize`
4. `loading`, `rows`, `pagination`
5. Optional: `searchQuery`, `sort`, `selectedRowIds` (client-side on page)
6. Handlers: `onPageChange`, `onPageSizeChange`, etc.

Return only what the view needs.

## View responsibilities

`<Entity>ListView` should:

1. Call the hook
2. Map hook state to shell slots
3. Set `accentColor` from `MODULE_REGISTRY`
4. Derive `emptyMessage` when needed
5. Pass drawer panels when implemented

No API calls or column registry logic in the view.

## CSS variables

- `--dt-accent` — module accent (shell `accentColor`)
- `--dt-accent-text` — contrast text on accent buttons

Used by: toolbar CTA, pagination active page, row selection, status badge accent.

## Data flow (Sprint)

```text
TasksDashboardPage
  → SprintListView
      → useSprintList
          → tskDispatcher.getSprints({ page, recordsPerPage })
          → buildSprintTableColumns()
              → getSprintTableColumnList()
              → buildTableColumnsFromDefinitions(..., { extendBaseColumns: false })
      → BaseTableShell / Header / Body / Footer
```

## Future: dynamic filters drawer

Placement when implemented:

- Generic UI: `components/shared/table/layout/panels/filters/BaseTableFiltersPanel.tsx`
- Entity schema: `shared/utils/modules/<mod>/<entity>/build<Entity>FilterSchema.ts`
- Filter state: extend `use<Entity>List` or `use<Entity>ListFilters.ts`
- Wire: `filtersPanel={<BaseTableFiltersPanel schema={...} ... />}` on shell
