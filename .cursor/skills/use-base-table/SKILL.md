---
name: use-base-table
description: >-
  LifePlannerFront BaseTable shared data table widget — architecture, layering,
  column registries, hooks, views, drawers, pagination, and customization.
  Use when adding or changing entity list screens, table columns, filters drawer,
  BaseTable shell/header/body/footer, or sprint-style list integrations.
---

# Use BaseTable

Follow always-on rules: `lifeplanner-core`, `module-placement`, `clean-architecture`, `documentation-standards`.

Deep API and file map: [reference.md](reference.md). Sprint example paths: [examples.md](examples.md).

## What BaseTable is

Cross-module **data table widget** (not a page). It provides:

- Grid with sort, row selection, loading/empty states (`BaseTable`)
- Layout shell: header + body + footer + right side drawer (`BaseTableShell`)
- Toolbar: quick search, filter/groups/settings drawers, primary action (`BaseTableHeader`)
- Server-side pagination footer (`BaseTableFooter`)
- Shared cell renderers for common API fields (`BaseTableFieldCells`)
- Column builders from module registries (`buildTableColumnsFromDefinitions`)

**Do not** put entity-specific logic inside `components/shared/table/`. Entity wiring lives in hooks, utils, enums, and features.

## Layering (mandatory)

| Concern | Path |
| --- | --- |
| Shared widget (UI) | `components/shared/table/` |
| Widget types | `shared/types/app/components/shared/table/` |
| Widget utils | `shared/utils/components/shared/table/` |
| Common column + field registries | `shared/enums/app/core/EnumBaseTable*` |
| Entity column registry | `shared/enums/app/modules/<mod>/Enum<Entity>TableColumnRegistry.ts` |
| Entity column builder (`.ts`) | `shared/utils/modules/<mod>/<entity>/build<Entity>TableColumns.ts` |
| Entity list hook (`.ts`) | `shared/hooks/modules/<mod>/<entity>/use<Entity>List.ts` |
| Screen composition (`.tsx`) | `features/<mod>/<entity>/<Entity>ListView.tsx` |
| Routed page | `pages/modules/<mod>/` — renders the feature view |

**Features** hold only the view composition (`SprintListView`). Hooks and builders are **not** features.

## Component tree

```text
BaseTableShell (accentColor, drawer slots)
├── header → BaseTableHeader (title + BaseTableHeaderToolbar)
├── body   → BaseTableBody → BaseTable (grid)
├── footer → BaseTableFooter (pagination)
└── BaseTableSideDrawer (filters | groups | settings content)
```

Toolbar buttons call `useBaseTableShell().toggleDrawer(...)`. Drawer content is passed via shell props: `filtersPanel`, `groupsPanel`, `settingsPanel`.

## Quick start — new entity list

1. **API** — paginated GET + dispatcher method (see `create-api-call` skill).
2. **Column registry** — `Enum<Entity>TableColumnRegistry.ts` under `shared/enums/app/modules/<mod>/`.
3. **Builder** — `build<Entity>TableColumns.ts` calling `buildTableColumnsFromDefinitions`.
4. **Hook** — `use<Entity>List.ts`: fetch, pagination state, optional client quick search/sort on loaded page.
5. **View** — `<Entity>ListView.tsx` in `features/`: compose `BaseTableShell` slots only.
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

## Shell & header customization

| Prop | Where | Purpose |
| --- | --- | --- |
| `accentColor` | `BaseTableShell` | Sets `--dt-accent` (use `MODULE_REGISTRY[module].accentColor`) |
| `title` | `BaseTableHeader` | Left title |
| `search` | `BaseTableHeader` | Quick search field (`value`, `onChange`, `placeholder`) |
| `primaryActionLabel` / `onPrimaryActionClick` | `BaseTableHeader` | Split CTA (e.g. "+ Sprint") |
| `filtersPanel`, `groupsPanel`, `settingsPanel` | `BaseTableShell` | Drawer body (generic panels — future dynamic schema) |
| `*PanelTitle` | `BaseTableShell` | Drawer title override |

Omit `search` to hide quick search. Omit footer when no pagination.

## Body & grid customization

Pass through `BaseTableBody` / `BaseTable`:

- `columns`, `data`, `getRowId` (required)
- `loading`, `emptyMessage`
- `sort`, `onSortChange` — client-side on current page (MVP)
- `selectedRowIds`, `onSelectedRowIdsChange` — omit to disable selection column

Use `filterVisibleColumns` + `getDefaultVisibleColumnIds` in the hook for column visibility. Wire the settings drawer via `BaseTableSettingsPanel`.

## Footer & pagination

**Server-side pagination** — hook calls API with `page` + `recordsPerPage`; pass `pagination` from API to `BaseTableFooter`.

Defaults: `DEFAULT_BASE_TABLE_PAGE_SIZE` (50), options in `BaseTableFooterTypes`.

**Quick search** — client-side on loaded page only (`filterRowsByQuickSearch`) until API search exists. Placeholder convention: `"Search this page"`.

## Drawer panels (filters / groups / settings)

Generic drawer shell: `BaseTableSideDrawer` (supports optional back navigation for sub-panels).

### Filters (API-driven schema)

```text
components/shared/table/layout/panels/filters/
  BaseTableFilterField.tsx
  BaseTableFiltersPanel.tsx   (dynamic schema from structure=true)
```

Filter structure types: `shared/types/api/core/structures/WebServiceFilterFieldDefinitionType.ts`.

Entity list hooks fetch structure once, keep draft/applied filter values, and pass filters on list GET. View wires `filtersPanel={<BaseTableFiltersPanel ... />}`.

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

Sub-panel navigation uses `setDrawerNavigation` on `useBaseTableShell()` to drive drawer back button and title override.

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
- [ ] `<Entity>ListView.tsx` composes shell/header/body/footer + filters/settings panels
- [ ] Page renders feature view
- [ ] Module accent on shell
