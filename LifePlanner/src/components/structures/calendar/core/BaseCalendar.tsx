import { useRef, useState, type DragEvent } from 'react'
import { BasePointerMenu } from '@/components/shared/menu/BasePointerMenu'
import { BaseCalendarChrome } from '@/components/structures/calendar/layout/chrome/BaseCalendarChrome'
import { BaseCalendarEvent } from '@/components/structures/calendar/layout/event/BaseCalendarEvent'
import { BaseCalendarMonthGrid } from '@/components/structures/calendar/layout/month/BaseCalendarMonthGrid'
import { BaseCalendarTimeGrid } from '@/components/structures/calendar/layout/week/BaseCalendarTimeGrid'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseMenuEntry } from '@/shared/types/app/components/core/menu/BaseMenuTypes'
import type { BasePointerMenuPoint } from '@/shared/utils/components/shared/menu/basePointerMenuHelpers'
import type {
  BaseCalendarDropSlot,
  BaseCalendarEventContext,
  BaseCalendarOccurrence,
  BaseCalendarProps,
  BaseCalendarScale,
} from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import {
  buildCalendarWeekDays,
  isSameCalendarSlot,
  moveCalendarOccurrenceToDay,
  moveCalendarOccurrenceToSlot,
  shiftCalendarAnchor,
  startOfCalendarDay,
} from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Day, week, and month grid for a collection, with chrome as the frame header. Not a form date picker.
 */

type CalendarMenuState = {
  readonly rowId: string
  readonly point: BasePointerMenuPoint
  readonly items: readonly BaseMenuEntry[]
}

/**
 * Renders the collection on a time grid. Scale and focus stay inside this structure.
 * A drop reports the new occurrence; the feature persists it.
 */
export function BaseCalendar<TRow>({
  'aria-label': ariaLabel = 'Calendar',
  field = 'at',
  scale,
  anchor,
  data,
  renderEvent,
  eventActions,
  getDaySummary,
  getRowId,
  getOccurrence,
  onScaleChange,
  onAnchorChange,
  onMove,
  toolbarLeading,
  onActivate,
  className,
}: BaseCalendarProps<TRow>) {
  const [internalScale, setInternalScale] = useState<BaseCalendarScale>('month')
  const [internalAnchor, setInternalAnchor] = useState(() => startOfCalendarDay(new Date()))
  const [menu, setMenu] = useState<CalendarMenuState | null>(null)
  const dictionary = useAppDictionary()
  const dragRowId = useRef<string | null>(null)
  const activeScale = scale ?? internalScale
  const activeAnchor = anchor ?? internalAnchor
  const today = startOfCalendarDay(new Date())

  const setScale = (next: BaseCalendarScale) => {
    onScaleChange?.(next)
    if (scale == null) {
      setInternalScale(next)
    }
  }

  const setAnchor = (next: Date) => {
    onAnchorChange?.(next)
    if (anchor == null) {
      setInternalAnchor(next)
    }
  }

  const reportMove = (row: TRow, to: BaseCalendarOccurrence) => {
    const from = getOccurrence(row)
    if (!onMove || !from || isSameCalendarSlot(from, to)) {
      return
    }
    onMove({
      row,
      rowId: getRowId(row),
      field,
      from,
      to,
      source: 'drag',
    })
  }

  const allowDrop = (event: DragEvent<HTMLElement>) => {
    if (!onMove || dragRowId.current == null) {
      return
    }
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  const dropOn = (day: Date, slot: BaseCalendarDropSlot) => {
    const rowId = dragRowId.current
    dragRowId.current = null
    if (!rowId || !onMove) {
      return
    }
    const row = data.find((item) => getRowId(item) === rowId)
    const from = row ? getOccurrence(row) : null
    if (!row || !from) {
      return
    }
    const to = slot === 'day' ? moveCalendarOccurrenceToDay(from, day) : moveCalendarOccurrenceToSlot(day, slot)
    reportMove(row, to)
  }

  const renderRecord = (row: TRow) => {
    const rowId = getRowId(row)
    const context: BaseCalendarEventContext<TRow> = { row, rowId, field }
    const items = eventActions?.(context) ?? []
    return (
      <BaseCalendarEvent
        draggable={onMove != null}
        showMenu={items.length > 0}
        onDragStart={(event) => {
          dragRowId.current = rowId
          event.dataTransfer.effectAllowed = 'move'
          event.dataTransfer.setData('text/plain', rowId)
        }}
        onDragEnd={() => {
          dragRowId.current = null
        }}
        onActivate={onActivate != null ? () => onActivate(context) : undefined}
        onOpenMenu={(point) => setMenu({ rowId, point, items })}
        onToggleMenu={(point) => {
          setMenu((current) => (current?.rowId === rowId ? null : { rowId, point, items }))
        }}
      >
        {renderEvent(context)}
      </BaseCalendarEvent>
    )
  }

  return (
    <div className={joinClassNames('base-calendar', className)}>
      <div className="base-calendar__frame">
        <BaseCalendarChrome
          anchor={activeAnchor}
          scale={activeScale}
          leading={toolbarLeading}
          onAnchorChange={setAnchor}
          onScaleChange={setScale}
          onPrevious={() => setAnchor(shiftCalendarAnchor(activeAnchor, activeScale, -1))}
          onToday={() => setAnchor(startOfCalendarDay(new Date()))}
          onNext={() => setAnchor(shiftCalendarAnchor(activeAnchor, activeScale, 1))}
        />
        <div className="base-calendar__body">
          {activeScale === 'month' ? (
            <BaseCalendarMonthGrid
              anchor={activeAnchor}
              today={today}
              label={ariaLabel}
              data={data}
              getRowId={getRowId}
              getOccurrence={getOccurrence}
              renderEvent={renderRecord}
              onDragOver={allowDrop}
              onDrop={dropOn}
            />
          ) : (
            <BaseCalendarTimeGrid
              days={
                activeScale === 'day'
                  ? [startOfCalendarDay(activeAnchor)]
                  : buildCalendarWeekDays(activeAnchor)
              }
              today={today}
              label={ariaLabel}
              data={data}
              getRowId={getRowId}
              getOccurrence={getOccurrence}
              getDaySummary={getDaySummary}
              renderEvent={renderRecord}
              onDragOver={allowDrop}
              onDrop={dropOn}
            />
          )}
        </div>
      </div>
      <BasePointerMenu
        aria-label={dictionary(EnumAppDictionary.structures.CALENDAR_EVENT_ACTIONS)}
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
