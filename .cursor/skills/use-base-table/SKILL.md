---
name: use-base-table
description: >-
  LifePlannerFront BaseTable structure — grid, columns, grouping, cells, and the
  filter, groups, and settings panels. Use when changing the table, not the
  DataView shell and not the record-list structure.
---

# Use BaseTable

Follow always-on rules: `lifeplanner-core`, `module-placement`, `clean-architecture`, `documentation-standards`.

Deep API and file map: [reference.md](reference.md). Sprint example paths: [examples.md](examples.md).

## What BaseTable is

`LifePlanner.html` `#t-estrutura-tabela`. The grid: columns, sort, selection, density, grouping. Pagination sits in the DataView footer. The guide calls the filter, groups, and settings panels Shared. They are not a structure. Their files live in this package, under `layout/panels/`.

`BaseTable` provides:

- Grid with sort, row selection, loading/empty states (`BaseTable`)
- It does not own the DataView shell (`components/structures/dataview/`)
- Presentation `table` mounts this grid. Presentation `list` mounts `BaseRecordList`.
- Server-side pagination is the DataView footer, not a second footer inside the grid when the grid is the DataView body
- Shared cell renderers for common API fields (`BaseTableFieldCells`)
- Column builders from module registries (`buildTableColumnsFromDefinitions`)

**Do not** put entity-specific logic inside `components/structures/table/`. Entity wiring lives in hooks, utils, enums, and features.

## Layering (mandatory)

| Concern | Path |
| --- | --- |
| DataView shell + presentations | `components/structures/dataview/` |
| DataView types / utils | `shared/types/app/components/structures/dataview/`, `shared/utils/components/structures/dataview/` |
| Table structure (grid + panels) | `components/structures/table/` |
| Table widget types | `shared/types/app/components/structures/table/` |
| Table widget utils | `shared/utils/components/structures/table/` |
| Common column + field registries | `shared/enums/app/components/structures/table/core/` |
| Entity column registry | `shared/enums/app/modules/<mod>/Enum<Entity>TableColumnRegistry.ts` |
| Entity column builder (`.ts`) | `shared/utils/modules/<mod>/<entity>/build<Entity>TableColumns.ts` |
| Entity list hook (`.ts`) | `shared/hooks/modules/<mod>/<entity>/use<Entity>List.ts` |
| Screen composition (`.tsx`) | `features/<mod>/<page>/<Entity>ListView.tsx` — that page folder, files only, no subfolders |
| Routed page | `pages/modules/<mod>/` — renders the feature view |

**Features** hold only the view composition (`SprintListView`). Hooks and builders are **not** features.

## Component tree

```text
BaseDataView (accentColor, drawer slots)
├── header → BaseDataViewHeader (title + BaseDataViewHeaderToolbar)
├── body   → BaseDataViewBody → BaseDataViewPresentationRenderer (table → BaseTable grid; list → BaseRecordList)
├── footer → BaseDataViewFooter (pagination + page-size registry)
└── BaseDataViewSideDrawer (filters | groups | settings content)
```

Toolbar buttons call `useBaseDataView().toggleDrawer(...)`. Drawer content is passed via shell props: `filtersPanel`, `groupsPanel`, `settingsPanel`. Shared panels (`BaseTableFiltersPanel`, `BaseTableSettingsPanel`) use `useDataViewShellDrawer()`.

## Quick start — new entity list

1. **API** — paginated GET + dispatcher method (see `create-api-call` skill).
2. **Column registry** — `Enum<Entity>TableColumnRegistry.ts` under `shared/enums/app/modules/<mod>/`.
3. **Builder** — `build<Entity>TableColumns.ts` calling `buildTableColumnsFromDefinitions`.
4. **Hook** — `use<Entity>List.ts`: fetch, pagination state, optional client quick search/sort on loaded page.
5. **View** — `<Entity>ListView.tsx` in `features/`: compose `BaseDataView` slots only.
6. **Page** — import and render the feature view.

## Column customization

### Module registry

Declare columns in `Enum<Entity>TableColumnRegistry`. For fields shared across modules (`status`, `priority`, dates), declare **only** `id` + `accessorKey`; header/sortable/hideable defaults come from `EnumBaseTableCommonColumnRegistry`.

### Common fields (automatic)

| accessorKey | Presentation | UI |
| --- | --- | --- |
| `status` | STATUS | badge |
| `priority` | PRIORITY | colored badge |
| `createdAt`, `updatedAt`, `startDate`, `dueDate` | DATETIME | formatted date |

Extend `EnumBaseTableFieldRegistry` + `EnumBaseTableCommonColumnRegistry` when adding new cross-module fields.

### Builder options

```typescript
buildTableColumnsFromDefinitions<TRow>(columns, { extendBaseColumns: false })
```

- `extendBaseColumns: true` (default) — append base common columns not listed in module registry.
- `extendBaseColumns: false` — use registry order only (Sprint uses this).

### Custom cell

Override in registry with `presentation` or build a custom `BaseTableColumnDef` with `cell: ({ row, value }) => ...` after the builder (avoid unless necessary).

### Column width (`widthPercent`)

Each registry column may declare `widthPercent` (0–100). Percentages describe the column share of the **total table width**.

- Declared on `BaseTableColumnDefinition` in module or `EnumBaseTableCommonColumnRegistry`.
- Flows through `buildTableColumnsFromDefinitions` into `BaseTableColumnDef.widthPercent`.
- `BaseTable` renders a `<colgroup>` with `table-layout: fixed` and normalizes visible columns to sum to 100%.
- Long text truncates with ellipsis inside `.base-table__cell-content`; full value is exposed via `title`.
- Selection and Actions columns keep fixed widths (`2.75rem` / `5rem`) outside the percentage budget.

Example:

```typescript
[EnumSprintTableColumn.NAME]: {
  id: EnumSprintTableColumn.NAME,
  accessorKey: 'name',
  header: 'Name',
  widthPercent: 22,
},
```

Helpers: `resolveBaseTableColumnWidthPercents`, `getBaseTableColumnWidthStyle` in `baseTableColumnWidthHelpers.ts`.

## Shell & header customization

| Prop | Where | Purpose |
| --- | --- | --- |
| `accentColor` | `BaseDataView` | Sets `--dv-accent` (use `MODULE_REGISTRY[module].accentColor`) |
| `title` | `BaseDataViewHeader` | Left title |
| `search` | `BaseDataViewHeader` | Quick search field (`value`, `onChange`, `placeholder`) |
| `presentation` / `onPresentationChange` | `BaseDataViewHeader` | View switcher (list, cards, kanban, calendar) |
| `primaryActionLabel` / `onPrimaryActionClick` | `BaseDataViewHeader` | Split CTA (e.g. "+ Sprint") |
| `filtersPanel`, `groupsPanel`, `settingsPanel` | `BaseDataView` | Drawer body (generic panels — future dynamic schema) |
| `hasActiveGroups` | `BaseDataViewHeader` | Highlights the Layers toolbar button when grouping is active |
| `*PanelTitle` | `BaseDataView` | Drawer title override |

Omit `search` to hide quick search. Omit footer when no pagination.

## Body & grid customization

Pass through `BaseDataViewPresentationRenderer` / `BaseTable`:

- `columns`, `data`, `getRowId` (required)
- `loading`, `emptyMessage`
- `sort`, `onSortChange` — client-side on current page (MVP)
- `selectedRowIds`, `onSelectedRowIdsChange` — omit to disable selection column
- `groupByColumnId?`, `groupColumnDefinitions?`, `groupSortOrder?` — when set, list presentation renders `BaseTableGroupedView` instead of a flat grid

Use `filterVisibleColumns` + `getDefaultVisibleColumnIds` in the hook for column visibility. Wire the settings drawer via `BaseTableSettingsPanel`.

### Grouped list presentation

When `groupByColumnId` is set, `BaseDataViewPresentationRenderer` renders stacked sections via `BaseTableGroupedView`:

- Each section: collapse toggle, colored group label badge (pipe + tint), count box, nested `BaseTable`.
- Groupable fields: discrete presentations registered in `EnumBaseTableGroupablePresentationRegistry` (`status`, `priority`) or `groupable: true` on the column definition.
- Group sort order is **module-specific** — pass `groupSortOrder` from entity utils (e.g. sprint status/priority enums); shared helper `groupTableRowsByColumn` only buckets and sorts by the provided order.
- Drawer: `BaseTableGroupsPanel` + `groupsPanel` shell prop. Toolbar Layers icon appears only when `presentation === 'list'`.

## Footer & pagination

**Server-side pagination** — hook calls API with `page` + `recordsPerPage`; pass `pagination` from API to `BaseDataViewFooter`.

Defaults: `DEFAULT_BASE_TABLE_PAGE_SIZE` (50), options in `BaseTableFooterTypes`.

**Quick search** — client-side on loaded page only (`filterRowsByQuickSearch`) until API search exists. Placeholder convention: `"Search this page"`.

## Drawer panels (filters / groups / settings)

Generic drawer shell: `BaseDataViewSideDrawer` (supports optional back navigation for sub-panels).

### Filters (API-driven schema)

```text
components/structures/table/layout/panels/filters/
  BaseTableFilterField.tsx
  BaseTableFiltersPanel.tsx   (dynamic schema from structure=true)
```

Filter structure types: `shared/types/api/core/structures/WebServiceFilterFieldDefinitionType.ts`.

Entity list hooks fetch structure once, keep draft/applied filter values, and pass filters on list GET. View wires `filtersPanel={<BaseTableFiltersPanel ... />}`.

### Groups (enum-like columns)

```text
components/structures/table/layout/panels/groups/
  BaseTableGroupsPanel.tsx
shared/utils/.../groups/baseTableGroupsPanelHelpers.ts
shared/enums/app/components/structures/table/core/EnumBaseTableGroupablePresentationRegistry.ts
components/structures/table/grouping/
  BaseTableGroupedView.tsx
  BaseTableGroupFieldBadge.tsx
  BaseTableGroupValueBadge.tsx
```

View wires `groupsPanel={<BaseTableGroupsPanel columns={...} selectedGroupColumnIds={...} onSelectedGroupColumnIdsChange={...} />}` and passes `groupByColumnId`, `groupColumnDefinitions`, and optional `groupSortOrder` on list props. Set `hasActiveGroups={selectedGroupColumnIds.length > 0}` on the header.

### Settings / Customize Table (static menu + sub-panels)

File map (components, types, styles, utils mirrored): see [reference.md](reference.md) — `panels/settings/` with `fields/` and `export/` subfolders.

Uses core `BaseList` + `BaseSwitch`; row markup is direct in panel files (`.base-list-item*` classes).

Registry: `EnumBaseTableSettingsMenuRegistry.ts`.

Hook exposes: `visibleColumnIds`, `onVisibleColumnIdsChange`, `showSubtasks`, `isDefaultView`, `onExportCsv`.

View wires:

```tsx
settingsPanel={
  <BaseTableSettingsPanel
    columns={allColumns}
    visibleColumnIds={visibleColumnIds}
    onVisibleColumnIdsChange={onVisibleColumnIdsChange}
    showSubtasks={showSubtasks}
    onShowSubtasksChange={onShowSubtasksChange}
    isDefaultView={isDefaultView}
    onIsDefaultViewChange={onIsDefaultViewChange}
    onExportCsv={onExportCsv}
  />
}
```

Sub-panel navigation uses `setDrawerNavigation` on `useDataViewShellDrawer()` to drive drawer back button and title override.

**Do not** create separate list components for static menus vs API data — use `BaseList` with mappers and panel-local row markup.

## Naming

| Kind | File pattern |
| --- | --- |
| React component | `PascalCase.tsx` |
| Hook / builder / util | `camelCase.ts` (never `.tsx` without JSX) |
| Types | `ComponentNameTypes.ts` in `shared/types/app/components/...` (no `.types.ts`) |

## Do / Don't

**Do**

- Reuse BaseTable for every module list screen.
- Keep shared widget free of module imports.
- Mirror new component CSS under `shared/styles/components/...`.
- Wire styles in `shared/styles/core/Index.css`.

**Don't**

- Put hooks or column builders in `features/` or `components/modules/`.
- Duplicate badge/date cell markup — use field registry + `BaseTableFieldCells`.
- Implement filter dropdowns in toolbar — use side drawer pattern.
- Assume quick search or sort is server-side without API support.

## Checklist — new list screen

- [ ] API call + paginated response type
- [ ] `Enum<Entity>TableColumnRegistry` + `get<Entity>TableColumnList()`
- [ ] `build<Entity>TableColumns.ts`
- [ ] `use<Entity>List.ts` (fetch, pagination, columns, search/sort state)
- [ ] `<Entity>ListView.tsx` composes `BaseDataView` slots + `BaseDataViewPresentationRenderer` + filters/settings panels
- [ ] Page renders feature view
- [ ] Module accent on shell
