# BaseTable reference

## File map

```text
components/structures/dataview/
├── core/
│   ├── BaseDataView.tsx                    Shell (header + body + footer + drawer)
│   ├── BaseDataViewContext.ts
│   ├── useDataViewShellDrawer.ts
│   └── BaseDataViewPresentationRenderer.tsx  Resolves active presentation (list → BaseTable)
├── layout/
│   ├── header/
│   │   ├── core/BaseDataViewHeader.tsx
│   │   └── components/                     Toolbar, switcher, drawer tools, CTA
│   ├── body/core/BaseDataViewBody.tsx
│   ├── footer/
│   │   ├── core/BaseDataViewFooter.tsx
│   │   └── components/                     Pagination + registry wrappers
│   └── panels/BaseDataViewSideDrawer.tsx

shared/types/app/components/structures/dataview/
├── BaseDataViewTypes.ts
├── BaseDataViewPresentationRendererTypes.ts
└── layout/BaseDataViewHeaderTypes.ts

shared/utils/components/structures/dataview/
├── baseDataViewShellHelpers.ts
├── baseDataViewPresentationHelpers.ts
└── layout/header/baseDataViewPresentationSwitcherHelpers.ts

components/structures/table/
├── core/BaseTable.tsx              Grid only
├── cells/BaseTableFieldCells.tsx   status/priority/datetime/text cells
├── grouping/
│   ├── BaseTableGroupedView.tsx    stacked grouped list presentation
│   ├── BaseTableGroupFieldBadge.tsx  pipe + tint badge (group headers)
│   └── BaseTableGroupValueBadge.tsx
└── layout/
    ├── footer/
    │   ├── BaseTableFooterRegistry.tsx
    │   └── BaseTableFooterPagination.tsx
    └── panels/
        ├── filters/
        │   ├── BaseTableFilterField.tsx
        │   └── BaseTableFiltersPanel.tsx
        ├── groups/
        │   └── BaseTableGroupsPanel.tsx
        └── settings/
            ├── BaseTableSettingsPanel.tsx       root Customize Table menu
            ├── fields/BaseTableFieldsPanel.tsx  column visibility sub-panel
            └── export/BaseTableExportPanel.tsx  export sub-panel

shared/types/app/components/structures/table/   All *Types.ts (mirrors components)
shared/utils/components/structures/table/       Pure helpers (mirrors components)
shared/styles/components/structures/table/      Mirrored CSS
shared/enums/app/components/structures/table/layout/panels/settings/
  EnumBaseTableSettingsMenuRegistry.ts
shared/enums/app/core/
├── EnumBaseTableFieldRegistry.ts              accessorKey → presentation
├── EnumBaseTableCommonColumnRegistry.ts       column defaults (+ widthPercent)
└── EnumBaseTableGroupablePresentationRegistry.ts  groupable field presentations
```

## Types overview

### BaseTableColumnDef&lt;TRow&gt;

Runtime column passed to the grid:

- `id`, `header`, `accessorKey` | `accessorFn`, `cell`
- `sortable`, `hideable`, `defaultVisible`, `align`, `className`, `widthPercent?`

### BaseTableColumnDefinition

Registry shape (no React `header` node — string only):

- `id`, `accessorKey`, optional `header`, flags, `presentation` override, `groupable?`, `widthPercent?`

### BaseTable grouped list props (on `BaseTableProps`)

- `groupByColumnId?` — active group column; when set, renderer uses `BaseTableGroupedView`
- `groupColumnDefinitions?` — registry defs used to resolve group header badge presentation
- `groupSortOrder?` — normalized value keys defining section order (entity-specific; optional)

### BaseDataViewProps

- `header`, `body`, `footer?`
- `filtersPanel?`, `groupsPanel?`, `settingsPanel?` + optional titles
- `accentColor?`, `className?`

### BaseDataViewHeaderProps

- `title`, `search?`, `presentation?`, `onPresentationChange?`, `primaryActionLabel?`, `onPrimaryActionClick?`

### BaseDataViewPresentationRendererProps&lt;TRow&gt;

- `presentation` — active view id (`list` | `cards` | `kanban` | `calendar`)
- `list?` — `BaseTableProps<TRow>`; required when `presentation === 'list'`

## Utils

| Function | Role |
| --- | --- |
| `buildTableColumnsFromDefinitions` | Registry → `BaseTableColumnDef[]` with cell renderers |
| `resolveBaseTableColumnWidthPercents` | Normalize visible column `widthPercent` values to sum 100 |
| `groupTableRowsByColumn` | Bucket rows by column value; sort with optional `groupSortOrder` |
| `resolvePrimaryGroupColumnId` | Pick first selected groupable column from drawer selection |
| `filterVisibleColumns` | Filter columns by visible id list |
| `getDefaultVisibleColumnIds` | Initial visible columns from `defaultVisible` |
| `getSortableColumnOptions` | Sort dropdown options from columns |
| `filterRowsByQuickSearch` | Client search on loaded rows |
| `getBaseTableCellValue` | Resolve cell value for sort/search |
| `buildVisiblePages` | Pagination page number window |
| `buildFieldsMenuMeta` | Fields row meta (`"4 shown"`) |
| `mapColumnsToFieldItems` | Column defs → fields sub-panel checkboxes |
| `exportTableRowsToCsv` | Client-side CSV export (entity hook) |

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

- `--dv-accent` — module accent on `BaseDataView` (`accentColor` prop)
- `--dv-accent-text` — contrast text on DataView accent controls
- `--dt-*` — temporary aliases on `.base-data-view` so legacy `BaseTable` styles work inside the shell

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
      → BaseDataView / Header / Body / BaseDataViewPresentationRenderer / Footer
```

## Settings sub-panel navigation

`BaseTableSettingsPanel` owns internal view state (`menu` | `fields` | `export`).

Sub-panels call `setDrawerNavigation` on `useDataViewShellDrawer()` so `BaseDataViewSideDrawer` shows back button + title override.

Core dependencies for settings rows: `components/core/list/BaseList`, `components/core/switch/BaseSwitch` (direct markup with `.base-list-item*` classes — no `BaseListItem` yet).
