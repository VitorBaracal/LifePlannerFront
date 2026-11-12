import { useState } from 'react'
import { BasePointerMenu } from '@/components/shared/menu/BasePointerMenu'
import { BaseRecordListRow } from '@/components/structures/list/layout/row/BaseRecordListRow'
import { BaseRecordListState } from '@/components/structures/list/states/BaseRecordListState'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'
import type { BasePointerMenuPoint } from '@/shared/utils/components/shared/menu/basePointerMenuHelpers'
import type { BaseRecordListProps } from '@/shared/types/app/components/structures/list/BaseRecordListTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: One-column record list. Not Core BaseList, which is for menus.
 */

type ListMenuState = {
  readonly rowId: string
  readonly point: BasePointerMenuPoint
  readonly items: readonly BaseMenuEntry[]
}

/**
 * Renders one reading row per record. Standalone, or as the DataView `list` body.
 * The feature draws the row and handles each action.
 */
export function BaseRecordList<TRow>({
  'aria-label': ariaLabel = 'Record list',
  density = 'comfortable',
  loading = false,
  data,
  renderRow,
  rowActions,
  emptyMessage,
  getRowId,
  onRowActivate,
  className,
}: BaseRecordListProps<TRow>) {
  const [menu, setMenu] = useState<ListMenuState | null>(null)
  const dictionary = useAppDictionary()
  const resolvedEmpty = emptyMessage ?? dictionary(EnumAppDictionary.structures.LIST_EMPTY)
  const rootClassName = joinClassNames('base-record-list', className)

  if (loading) {
    return <BaseRecordListState aria-label={ariaLabel} message={dictionary(EnumAppDictionary.structures.LIST_LOADING)} className={rootClassName} />
  }

  if (data.length === 0) {
    return <BaseRecordListState aria-label={ariaLabel} message={resolvedEmpty} className={rootClassName} />
  }

  return (
    <div
      className={joinClassNames(rootClassName, `base-record-list--${density}`)}
      role="list"
      aria-label={ariaLabel}
    >
      {data.map((row) => {
        const rowId = getRowId(row)
        const context = { row, rowId }
        const items = rowActions?.(context) ?? []
        const activatable = onRowActivate != null

        return (
          <BaseRecordListRow
            key={rowId}
            activatable={activatable}
            showMenu={items.length > 0}
            onActivate={onRowActivate ? () => onRowActivate(context) : undefined}
            onOpenMenu={(point) => setMenu({ rowId, point, items })}
            onToggleMenu={(point) => {
              setMenu((current) => (current?.rowId === rowId ? null : { rowId, point, items }))
            }}
          >
            {renderRow(context)}
          </BaseRecordListRow>
        )
      })}
      <BasePointerMenu
        aria-label={dictionary(EnumAppDictionary.structures.LIST_ROW_ACTIONS)}
        open={menu != null}
        point={menu?.point ?? null}
        items={menu?.items ?? []}
        onOpenChange={(open) => {
          if (!open) {
            setMenu(null)
          }
        }}
      />
    </div>
  )
}
