# BaseTable examples

## Sprint list (reference implementation)

| Artifact | Path |
| --- | --- |
| View | `features/tsk/sprint/SprintListView.tsx` |
| Hook | `shared/hooks/modules/tsk/sprint/useSprintList.ts` |
| Column builder | `shared/utils/modules/tsk/sprint/buildSprintTableColumns.ts` |
| Column registry | `shared/enums/app/modules/tsk/EnumSprintTableColumnRegistry.ts` |
| Page | `pages/modules/tsk/TasksDashboardPage.tsx` |

## Minimal view composition

```tsx
export function SprintListView() {
  const {
    visibleColumns,
    rows,
    pagination,
    pageSize,
    loading,
    searchQuery,
    onSearchChange,
    sort,
    onSortChange,
    selectedRowIds,
    onSelectedRowIdsChange,
    onPageChange,
    onPageSizeChange,
  } = useSprintList()

  return (
    <BaseTableShell
      accentColor={MODULE_REGISTRY[EnumModuleSystem.TASKS].accentColor}
      header={
        <BaseTableHeader
          title="Sprint List"
          search={{
            value: searchQuery,
            onChange: onSearchChange,
            placeholder: 'Search this page',
          }}
          primaryActionLabel="Sprint"
        />
      }
      body={
        <BaseTableBody
          columns={visibleColumns}
          data={rows}
          getRowId={(row) => String(row.id)}
          loading={loading}
          emptyMessage="No sprints found."
          sort={sort}
          onSortChange={onSortChange}
          selectedRowIds={selectedRowIds}
          onSelectedRowIdsChange={onSelectedRowIdsChange}
          aria-label="Sprint list"
        />
      }
      footer={
        pagination ? (
          <BaseTableFooter
            pagination={pagination}
            pageSize={pageSize}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
          />
        ) : null
      }
    />
  )
}
```

## Column builder

```typescript
export function buildSprintTableColumns(): readonly BaseTableColumnDef<ResponseGetSprintRowType>[] {
  return buildTableColumnsFromDefinitions<ResponseGetSprintRowType>(
    getSprintTableColumnList(),
    { extendBaseColumns: false },
  )
}
```

## Module registry entry (common field — minimal)

```typescript
[EnumSprintTableColumn.STATUS]: {
  id: EnumSprintTableColumn.STATUS,
  accessorKey: 'status',
},
```

## Module registry entry (entity-specific)

```typescript
[EnumSprintTableColumn.NAME]: {
  id: EnumSprintTableColumn.NAME,
  accessorKey: 'name',
  header: 'Name',
  sortable: true,
  hideable: true,
  defaultVisible: true,
},
```

## Shell with settings drawer (when panel exists)

```tsx
<BaseTableShell
  accentColor={accentColor}
  settingsPanel={
    <BaseTableSettingsPanel
      columns={allColumns}
      visibleColumnIds={visibleColumnIds}
      onVisibleColumnIdsChange={onVisibleColumnIdsChange}
    />
  }
  /* header, body, footer */
/>
```

(`BaseTableSettingsPanel` — to be implemented as generic drawer content.)
