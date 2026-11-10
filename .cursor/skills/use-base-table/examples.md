# BaseTable / BaseDataView examples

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
import { BaseDataView } from '@/components/structures/dataview/core/BaseDataView'
import { BaseDataViewPresentationRenderer } from '@/components/structures/dataview/core/BaseDataViewPresentationRenderer'
import { BaseDataViewBody } from '@/components/structures/dataview/layout/body/core/BaseDataViewBody'
import { BaseDataViewFooter } from '@/components/structures/dataview/layout/footer/core/BaseDataViewFooter'
import { BaseDataViewHeader } from '@/components/structures/dataview/layout/header/core/BaseDataViewHeader'

export function SprintListView() {
  const [presentation, setPresentation] = useState<BaseDataViewPresentation>('list')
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
    <BaseDataView
      accentColor={MODULE_REGISTRY[EnumModuleSystem.TASKS].accentColor}
      header={
        <BaseDataViewHeader
          title="Sprint List"
          search={{
            value: searchQuery,
            onChange: onSearchChange,
            placeholder: 'Search this page',
          }}
          presentation={presentation}
          onPresentationChange={setPresentation}
          primaryActionLabel="Sprint"
        />
      }
      body={
        <BaseDataViewBody presentation={presentation}>
          <BaseDataViewPresentationRenderer
            presentation={presentation}
            list={{
              columns: visibleColumns,
              data: rows,
              getRowId: (row) => String(row.id),
              loading,
              emptyMessage: 'No sprints found.',
              sort,
              onSortChange,
              selectedRowIds,
              onSelectedRowIdsChange,
              'aria-label': 'Sprint list',
            }}
          />
        </BaseDataViewBody>
      }
      footer={
        pagination ? (
          <BaseDataViewFooter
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

## Shell with settings drawer

```tsx
<BaseDataView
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
