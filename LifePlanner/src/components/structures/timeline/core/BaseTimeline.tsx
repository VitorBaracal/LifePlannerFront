import { useState, type ReactNode } from 'react'
import { BasePointerMenu } from '@/components/shared/menu/BasePointerMenu'
import { BaseTimelineTypeSwitcher } from '@/components/structures/timeline/layout/chrome/BaseTimelineTypeSwitcher'
import { BaseTimelineItem } from '@/components/structures/timeline/layout/item/BaseTimelineItem'
import { BaseTimelineEmpty } from '@/components/structures/timeline/states/BaseTimelineEmpty'
import { BaseTimelineAgendaView } from '@/components/structures/timeline/types/agenda/BaseTimelineAgendaView'
import { BaseTimelineHorizontalView } from '@/components/structures/timeline/types/horizontal/BaseTimelineHorizontalView'
import { BaseTimelineMarkerView } from '@/components/structures/timeline/types/vertical/BaseTimelineMarkerView'
import { BaseTimelineSpanView } from '@/components/structures/timeline/types/span/BaseTimelineSpanView'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'
import type { BasePointerMenuPoint } from '@/shared/utils/components/shared/menu/basePointerMenuHelpers'
import type {
  BaseTimelineItemContext,
  BaseTimelineProps,
  BaseTimelineType,
} from '@/shared/types/app/components/structures/timeline/BaseTimelineTypes'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Records in sequence. Marker types do not encode duration; span does.
 */

type TimelineMenuState = {
  readonly rowId: string
  readonly point: BasePointerMenuPoint
  readonly items: readonly BaseMenuEntry[]
}

/**
 * Renders one timeline type. Standalone, or as the DataView `timeline` body.
 * DataView must not paginate this structure. The feature draws each item.
 */
export function BaseTimeline<TRow>({
  'aria-label': ariaLabel,
  type,
  dateField,
  data,
  renderItem,
  itemActions,
  emptyMessage,
  getRowId,
  getDate,
  getSpan,
  onTypeChange,
  onItemActivate,
  className,
}: BaseTimelineProps<TRow>) {
  const [internalType, setInternalType] = useState<BaseTimelineType>('vertical')
  const [menu, setMenu] = useState<TimelineMenuState | null>(null)
  const dictionary = useAppDictionary()
  const activeType = type ?? internalType
  const orderCopy = {
    vertical: EnumAppDictionary.structures.TIMELINE_ORDER_VERTICAL,
    horizontal: EnumAppDictionary.structures.TIMELINE_ORDER_HORIZONTAL,
    agenda: EnumAppDictionary.structures.TIMELINE_ORDER_AGENDA,
    span: EnumAppDictionary.structures.TIMELINE_ORDER_SPAN,
  } as const
  const label = ariaLabel ?? dictionary(orderCopy[activeType])
  const resolvedEmpty = emptyMessage ?? dictionary(EnumAppDictionary.structures.TIMELINE_EMPTY)

  function setType(next: BaseTimelineType) {
    onTypeChange?.(next)
    if (type == null) {
      setInternalType(next)
    }
  }

  function contextFor(row: TRow): BaseTimelineItemContext<TRow> {
    return { row, rowId: getRowId(row), field: dateField }
  }

  function renderRecord(row: TRow) {
    const context = contextFor(row)
    const items = itemActions?.(context) ?? []
    return (
      <BaseTimelineItem
        activatable={onItemActivate != null}
        showMenu={items.length > 0}
        onActivate={onItemActivate ? () => onItemActivate(context) : undefined}
        onOpenMenu={(point) => setMenu({ rowId: context.rowId, point, items })}
        onToggleMenu={(point) => {
          setMenu((current) =>
            current?.rowId === context.rowId ? null : { rowId: context.rowId, point, items },
          )
        }}
      >
        {renderItem(context)}
      </BaseTimelineItem>
    )
  }

  function renderBody(): ReactNode {
    if (data.length === 0) {
      return <BaseTimelineEmpty message={resolvedEmpty} />
    }
    if (activeType === 'span') {
      if (!getSpan) {
        throw new Error('BaseTimeline requires getSpan when type is "span".')
      }
      return (
        <BaseTimelineSpanView
          data={data}
          getRowId={getRowId}
          renderRecord={renderRecord}
          getSpan={getSpan}
          className={className}
          label={label}
        />
      )
    }
    if (!getDate) {
      throw new Error(`BaseTimeline requires getDate when type is "${activeType}".`)
    }
    if (activeType === 'agenda') {
      return (
        <BaseTimelineAgendaView
          data={data}
          getRowId={getRowId}
          renderRecord={renderRecord}
          getDate={getDate}
          className={className}
          label={label}
        />
      )
    }
    if (activeType === 'horizontal') {
      return (
        <BaseTimelineHorizontalView
          data={data}
          getRowId={getRowId}
          renderRecord={renderRecord}
          getDate={getDate}
          className={className}
          label={label}
        />
      )
    }
    return (
      <BaseTimelineMarkerView
        data={data}
        getRowId={getRowId}
        renderRecord={renderRecord}
        getDate={getDate}
        className={className}
        label={label}
      />
    )
  }

  return (
    <div className="base-timeline-shell">
      <BaseTimelineTypeSwitcher value={activeType} onChange={setType} />
      {renderBody()}
      <BasePointerMenu
        aria-label={dictionary(EnumAppDictionary.structures.TIMELINE_ITEM_ACTIONS)}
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
