import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Calendar, CalendarDays, CalendarRange, ChevronLeft, ChevronRight } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { ToggleGroup } from '@/components/core/controls/ToggleGroup'
import { BaseCalendarPeriodPicker } from '@/components/structures/calendar/layout/chrome/BaseCalendarPeriodPicker'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import type { BaseCalendarScale } from '@/shared/types/app/components/structures/calendar/BaseCalendarTypes'
import { formatCalendarHeading } from '@/shared/utils/components/structures/calendar/baseCalendarHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Calendar frame header: viewed period title, prev/today/next, and scale switch.
 */

const SCALE_IDS = [
  { id: 'day' as const, copyId: EnumAppDictionary.structures.CALENDAR_DAY, icon: Calendar },
  { id: 'week' as const, copyId: EnumAppDictionary.structures.CALENDAR_WEEK, icon: CalendarRange },
  { id: 'month' as const, copyId: EnumAppDictionary.structures.CALENDAR_MONTH, icon: CalendarDays },
]

export type BaseCalendarChromeProps = {
  readonly anchor: Date
  readonly scale: BaseCalendarScale
  readonly leading?: ReactNode
  readonly onAnchorChange: (next: Date) => void
  readonly onScaleChange: (scale: BaseCalendarScale) => void
  readonly onPrevious: () => void
  readonly onToday: () => void
  readonly onNext: () => void
}

type PeriodPopoverBox = {
  readonly top: number
  readonly left: number
}

export function BaseCalendarChrome({
  anchor,
  scale,
  leading,
  onAnchorChange,
  onScaleChange,
  onPrevious,
  onToday,
  onNext,
}: BaseCalendarChromeProps) {
  const dictionary = useAppDictionary()
  const language = useAppLanguage()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)
  const [periodOpen, setPeriodOpen] = useState(false)
  const [popoverBox, setPopoverBox] = useState<PeriodPopoverBox | null>(null)
  const periodLabel = formatCalendarHeading(anchor, scale, language)
  const scaleOptions = useMemo(
    () =>
      SCALE_IDS.map((option) => {
        const Icon = option.icon
        return {
          id: option.id,
          label: dictionary(option.copyId),
          icon: <Icon size={16} strokeWidth={2} aria-hidden="true" />,
        }
      }),
    [dictionary],
  )

  useLayoutEffect(() => {
    if (!periodOpen || triggerRef.current == null) {
      setPopoverBox(null)
      return
    }

    function updateBox() {
      const trigger = triggerRef.current
      if (trigger == null) {
        return
      }
      const rect = trigger.getBoundingClientRect()
      setPopoverBox({
        top: rect.bottom + 6,
        left: Math.min(rect.left, window.innerWidth - 20 - 18 * 16),
      })
    }

    updateBox()
    window.addEventListener('resize', updateBox)
    window.addEventListener('scroll', updateBox, true)
    return () => {
      window.removeEventListener('resize', updateBox)
      window.removeEventListener('scroll', updateBox, true)
    }
  }, [periodOpen])

  useEffect(() => {
    if (!periodOpen) {
      return
    }

    function onPointerDown(event: MouseEvent) {
      const target = event.target
      if (!(target instanceof Node)) {
        return
      }
      if (triggerRef.current?.contains(target) || popoverRef.current?.contains(target)) {
        return
      }
      setPeriodOpen(false)
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setPeriodOpen(false)
      }
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [periodOpen])

  return (
    <div className="base-calendar__toolbar">
      <div className="base-calendar__toolbar-start">
        <div className="base-calendar__period-menu">
          <button
            ref={triggerRef}
            type="button"
            className={joinClassNames(
              'base-calendar__period-title',
              periodOpen && 'base-calendar__period-title--open',
            )}
            aria-expanded={periodOpen}
            aria-haspopup="dialog"
            onClick={() => setPeriodOpen((open) => !open)}
          >
            {periodLabel}
          </button>
          {periodOpen && popoverBox != null && typeof document !== 'undefined'
            ? createPortal(
                <div
                  ref={popoverRef}
                  className="base-calendar__period-popover"
                  role="dialog"
                  style={{ top: popoverBox.top, left: Math.max(8, popoverBox.left) }}
                >
                  <BaseCalendarPeriodPicker
                    scale={scale}
                    anchor={anchor}
                    onSelect={(next) => {
                      onAnchorChange(next)
                      setPeriodOpen(false)
                    }}
                  />
                </div>,
                document.body,
              )
            : null}
        </div>
        <div className="base-calendar__period">
          <BaseIconButton
            variant="ghost"
            size="sm"
            className="base-calendar__period-control"
            ariaLabel={dictionary(EnumAppDictionary.structures.CALENDAR_PREVIOUS)}
            onClick={onPrevious}
          >
            <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" />
          </BaseIconButton>
          <BaseButton
            type="button"
            variant="ghost"
            size="sm"
            className="base-calendar__period-control base-calendar__today-action"
            onClick={onToday}
          >
            {dictionary(EnumAppDictionary.structures.CALENDAR_TODAY)}
          </BaseButton>
          <BaseIconButton
            variant="ghost"
            size="sm"
            className="base-calendar__period-control"
            ariaLabel={dictionary(EnumAppDictionary.structures.CALENDAR_NEXT)}
            onClick={onNext}
          >
            <ChevronRight size={16} strokeWidth={2.25} aria-hidden="true" />
          </BaseIconButton>
        </div>
        {leading != null ? (
          <div className="base-calendar__toolbar-leading">{leading}</div>
        ) : null}
      </div>
      <ToggleGroup
        className="base-calendar__scale"
        options={scaleOptions}
        value={scale}
        onChange={onScaleChange}
        aria-label={dictionary(EnumAppDictionary.structures.CALENDAR_SCALE)}
      />
    </div>
  )
}
