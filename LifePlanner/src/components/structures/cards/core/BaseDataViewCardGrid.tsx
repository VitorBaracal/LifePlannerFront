import { useState } from 'react'
import { BasePointerMenu } from '@/components/shared/menu/BasePointerMenu'
import { BaseDataViewCardGridItem } from '@/components/structures/cards/layout/item/BaseDataViewCardGridItem'
import { BaseDataViewCardGridState } from '@/components/structures/cards/states/BaseDataViewCardGridState'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'
import type { BasePointerMenuPoint } from '@/shared/utils/components/shared/menu/basePointerMenuHelpers'
import type { BaseDataViewCardGridProps } from '@/shared/types/app/components/structures/cards/BaseDataViewCardGridTypes'

/**
 * Created at: 22/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Responsive card grid for BaseDataView card presentations.
 */

type CardMenuState = {
  readonly rowId: string
  readonly point: BasePointerMenuPoint
  readonly items: readonly BaseMenuEntry[]
}

/**
 * Maps each row to a feature card. Standalone, or as the DataView `cards` body.
 */
export function BaseDataViewCardGrid<TRow>({
  'aria-label': ariaLabel = 'Card grid',
  loading = false,
  data,
  renderCard,
  cardActions,
  emptyMessage,
  getRowId,
  className,
}: BaseDataViewCardGridProps<TRow>) {
  const [menu, setMenu] = useState<CardMenuState | null>(null)
  const dictionary = useAppDictionary()
  const resolvedEmpty = emptyMessage ?? dictionary(EnumAppDictionary.structures.CARDS_EMPTY)
  const rootClassName = joinClassNames('base-data-view-card-grid', className)

  if (loading) {
    return (
      <BaseDataViewCardGridState aria-label={ariaLabel} message={dictionary(EnumAppDictionary.structures.CARDS_LOADING)} className={rootClassName} />
    )
  }

  if (data.length === 0) {
    return (
      <BaseDataViewCardGridState aria-label={ariaLabel} message={resolvedEmpty} className={rootClassName} />
    )
  }

  return (
    <div className={rootClassName} role="list" aria-label={ariaLabel}>
      {data.map((row) => {
        const rowId = getRowId(row)
        const context = { row, rowId }
        const items = cardActions?.(context) ?? []

        return (
          <BaseDataViewCardGridItem
            key={rowId}
            showMenu={items.length > 0}
            onOpenMenu={(point) => setMenu({ rowId, point, items })}
            onToggleMenu={(point) => {
              setMenu((current) => (current?.rowId === rowId ? null : { rowId, point, items }))
            }}
          >
            {renderCard(context)}
          </BaseDataViewCardGridItem>
        )
      })}
      <BasePointerMenu
        aria-label={dictionary(EnumAppDictionary.structures.CARDS_CARD_ACTIONS)}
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
