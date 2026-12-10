import { useLayoutEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { BaseTooltip } from '@/components/core/tooltip/BaseTooltip'
import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { SprintAppliedFilterChip } from '@/shared/utils/modules/tsk/sprint/buildSprintAppliedFilterChips'
import { resolveVisibleAppliedFilterCount } from '@/shared/utils/modules/tsk/sprint/sprintAppliedFiltersHelpers'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Count line and removable chips for the filters currently applied to the sprint list.
 */

export type SprintAppliedFiltersCountLabels = {
  readonly one: AppDictionaryId
  readonly many: AppDictionaryId
  readonly ofOne: AppDictionaryId
  readonly ofMany: AppDictionaryId
}

const SPRINT_COUNT_LABELS: SprintAppliedFiltersCountLabels = {
  one: EnumAppDictionary.tsk.SPRINT_COUNT_ONE,
  many: EnumAppDictionary.tsk.SPRINT_COUNT_MANY,
  ofOne: EnumAppDictionary.tsk.SPRINT_COUNT_OF_ONE,
  ofMany: EnumAppDictionary.tsk.SPRINT_COUNT_OF_MANY,
}

export type SprintAppliedFiltersProps = {
  readonly count: number
  readonly total: number | null
  readonly showCount?: boolean
  readonly countLabels?: SprintAppliedFiltersCountLabels
  readonly chips: readonly SprintAppliedFilterChip[]
  readonly onRemove: (field: string) => void
  readonly onClear: () => void
}

export function SprintAppliedFilters({
  count,
  total,
  showCount = true,
  countLabels = SPRINT_COUNT_LABELS,
  chips,
  onRemove,
  onClear,
}: SprintAppliedFiltersProps) {
  const dictionary = useAppDictionary()
  const rootRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const clearRef = useRef<HTMLButtonElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)
  const overflowMeasureRef = useRef<HTMLButtonElement>(null)
  const [visibleCount, setVisibleCount] = useState(chips.length)

  const narrowed = total != null && total !== count
  const countLabel = narrowed
    ? dictionary(count === 1 ? countLabels.ofOne : countLabels.ofMany, {
        count: String(count),
        total: String(total),
      })
    : dictionary(count === 1 ? countLabels.one : countLabels.many, { count: String(count) })

  useLayoutEffect(() => {
    const root = rootRef.current
    const measure = measureRef.current
    if (root == null || measure == null || chips.length === 0) {
      setVisibleCount(chips.length)
      return
    }

    function updateVisible() {
      const rootEl = rootRef.current
      const measureEl = measureRef.current
      if (rootEl == null || measureEl == null) {
        return
      }

      const styles = getComputedStyle(rootEl)
      const gap = Number.parseFloat(styles.columnGap || styles.gap || '0') || 0
      const countWidth = countRef.current?.offsetWidth ?? 0
      const clearWidth = clearRef.current?.offsetWidth ?? 0
      const fixedGaps =
        (showCount && countWidth > 0 ? 1 : 0) + (clearWidth > 0 ? 1 : 0)
      const available =
        rootEl.clientWidth - countWidth - clearWidth - gap * fixedGaps

      const chipNodes = Array.from(
        measureEl.querySelectorAll<HTMLElement>('[data-applied-filter-measure="chip"]'),
      )
      const chipWidths = chipNodes.map((node) => node.offsetWidth)
      const overflowWidth = overflowMeasureRef.current?.offsetWidth ?? 40

      setVisibleCount(
        resolveVisibleAppliedFilterCount({
          availableWidth: Math.max(0, available),
          chipWidths,
          overflowWidth,
          gap,
        }),
      )
    }

    updateVisible()
    const observer = new ResizeObserver(updateVisible)
    observer.observe(root)
    return () => observer.disconnect()
  }, [chips, showCount])

  if (!showCount && chips.length === 0) {
    return null
  }

  const visibleChips = chips.slice(0, visibleCount)
  const hiddenChips = chips.slice(visibleCount)
  const overflowTip = hiddenChips.map((chip) => chip.label).join('\n')

  return (
    <div className="sprint-applied-filters" ref={rootRef}>
      {showCount ? (
        <span className="sprint-applied-filters__count" ref={countRef}>
          {countLabel}
        </span>
      ) : null}

      <div className="sprint-applied-filters__chips" aria-hidden={false}>
        {visibleChips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className="sprint-applied-filters__chip"
            onClick={() => onRemove(chip.id)}
          >
            <span>{chip.label}</span>
            <X size={12} strokeWidth={2} aria-hidden="true" />
          </button>
        ))}
        {hiddenChips.length > 0 ? (
          <BaseTooltip
            content={overflowTip}
            placement="bottom"
            className="sprint-applied-filters__overflow-wrap"
            tipClassName="sprint-applied-filters__overflow-tip"
          >
            <button
              type="button"
              className="sprint-applied-filters__chip sprint-applied-filters__chip--overflow"
              aria-label={overflowTip}
            >
              <span>…</span>
            </button>
          </BaseTooltip>
        ) : null}
      </div>

      {chips.length > 0 ? (
        <button
          ref={clearRef}
          type="button"
          className="sprint-applied-filters__clear"
          onClick={onClear}
        >
          {dictionary(EnumAppDictionary.tsk.SPRINT_FILTERS_CLEAR)}
        </button>
      ) : null}

      <div className="sprint-applied-filters__measure" ref={measureRef} aria-hidden="true">
        {chips.map((chip) => (
          <button
            key={`measure-${chip.id}`}
            type="button"
            className="sprint-applied-filters__chip"
            data-applied-filter-measure="chip"
            tabIndex={-1}
          >
            <span>{chip.label}</span>
            <X size={12} strokeWidth={2} aria-hidden="true" />
          </button>
        ))}
        <button
          ref={overflowMeasureRef}
          type="button"
          className="sprint-applied-filters__chip sprint-applied-filters__chip--overflow"
          tabIndex={-1}
        >
          <span>…</span>
        </button>
      </div>
    </div>
  )
}
