import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import {
  buildCalendarMonthGrid,
  formatTimeSegment,
  isValidMinutePrefix,
  isValidTwelveHourPrefix,
  normalizeMinuteInput,
  normalizeTwelveHourInput,
  parseIsoToDateTimeParts,
  toTwelveHourTime,
  type CalendarDayCell,
  type DateTimeParts,
  type Meridiem,
  type TwelveHourTimeParts,
} from '@/shared/utils/components/core/inputs/dateTimeFieldHelpers'
import {
  addCalendarMonth,
  buildCalendarYearRange,
  buildDateRangeEndpointTimeIso,
  buildDateRangeSelectionSummary,
  canNavigateToPreviousMonth,
  createDefaultDateRangeTime,
  formatCalendarMonthLabel,
  formatDateRangeHourInputValue,
  formatDateRangeMinuteInputValue,
  getTodayCalendarDay,
  resolveDateRangeCalendarView,
  resolveDateRangeDayState,
  resolveDateRangeSelectionChange,
  shouldDisablePastCalendarDay,
  shouldDisablePastCalendarYear,
  subtractCalendarMonth,
} from '@/shared/utils/components/shared/inputs/dateRangeFieldHelpers'
import type { BaseDateRangeFieldProps } from '@/shared/types/app/components/shared/inputs/BaseDateRangeFieldTypes'

const WEEKDAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const
const CALENDAR_YEAR_PICKER_SPAN = 12

/**
 * Created at: 11/09/2026
 * Author: Vitor Guimarães TI
 * Description: Inline date range picker with dual calendars, endpoint times, and selection summary.
 */
export function BaseDateRangeField({
  className,
  disabled = false,
  disablePastDates = true,
  fromLabel = 'From',
  toLabel = 'To',
  startValue = '',
  endValue = '',
  onStartChange,
  onEndChange,
}: BaseDateRangeFieldProps) {
  const today = useMemo(() => getTodayCalendarDay(), [])
  const startParts = parseIsoToDateTimeParts(startValue)
  const endParts = parseIsoToDateTimeParts(endValue)
  const initialCalendarView = useMemo(
    () => resolveDateRangeCalendarView(startParts, endParts, today),
    [endParts, startParts, today],
  )
  const [viewYear, setViewYear] = useState(() => initialCalendarView.year)
  const [viewMonth, setViewMonth] = useState(() => initialCalendarView.month)
  const [isYearPickerOpen, setIsYearPickerOpen] = useState(false)
  const [yearPickerAnchor, setYearPickerAnchor] = useState(() => viewYear)
  const yearDropdownRef = useRef<HTMLDivElement>(null)

  const secondaryMonth = useMemo(
    () => addCalendarMonth(viewYear, viewMonth),
    [viewMonth, viewYear],
  )
  const canGoToPreviousMonth =
    !disablePastDates || canNavigateToPreviousMonth(viewYear, viewMonth, today)
  const yearPickerYears = useMemo(
    () => buildCalendarYearRange(yearPickerAnchor, CALENDAR_YEAR_PICKER_SPAN),
    [yearPickerAnchor],
  )
  const primaryCalendarDays = useMemo(
    () => buildCalendarMonthGrid(viewYear, viewMonth),
    [viewMonth, viewYear],
  )
  const secondaryCalendarDays = useMemo(
    () => buildCalendarMonthGrid(secondaryMonth.year, secondaryMonth.month),
    [secondaryMonth.month, secondaryMonth.year],
  )
  const selectionSummary = useMemo(
    () => buildDateRangeSelectionSummary(startParts, endParts),
    [endParts, startParts],
  )
  const primaryMonthName = useMemo(
    () => formatCalendarMonthLabel(viewYear, viewMonth),
    [viewMonth, viewYear],
  )
  const secondaryMonthName = useMemo(
    () => formatCalendarMonthLabel(secondaryMonth.year, secondaryMonth.month),
    [secondaryMonth.month, secondaryMonth.year],
  )

  useEffect(() => {
    const nextStartParts = parseIsoToDateTimeParts(startValue)
    const nextEndParts = parseIsoToDateTimeParts(endValue)

    if (!nextStartParts && !nextEndParts) {
      return
    }

    const nextView = resolveDateRangeCalendarView(nextStartParts, nextEndParts)

    setViewYear(nextView.year)
    setViewMonth(nextView.month)
  }, [startValue, endValue])

  useEffect(() => {
    if (!isYearPickerOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        yearDropdownRef.current &&
        !yearDropdownRef.current.contains(event.target as Node)
      ) {
        setIsYearPickerOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsYearPickerOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isYearPickerOpen])

  function toggleYearPicker() {
    if (disabled) {
      return
    }

    setYearPickerAnchor(viewYear)
    setIsYearPickerOpen((currentOpen) => !currentOpen)
  }

  function handleYearPick(year: number) {
    if (disabled || shouldDisablePastCalendarYear(disablePastDates, year, today)) {
      return
    }

    setViewYear(year)
    setIsYearPickerOpen(false)
  }

  function handlePreviousMonth() {
    if (!canGoToPreviousMonth) {
      return
    }

    setIsYearPickerOpen(false)

    const previousMonth = subtractCalendarMonth(viewYear, viewMonth)
    setViewYear(previousMonth.year)
    setViewMonth(previousMonth.month)
  }

  function handleNextMonth() {
    setIsYearPickerOpen(false)

    const nextMonth = addCalendarMonth(viewYear, viewMonth)
    setViewYear(nextMonth.year)
    setViewMonth(nextMonth.month)
  }

  function handleDaySelect(day: CalendarDayCell) {
    if (disabled || shouldDisablePastCalendarDay(disablePastDates, day, today)) {
      return
    }

    const nextSelection = resolveDateRangeSelectionChange(
      day,
      startParts,
      endParts,
      startValue,
    )

    onStartChange?.(nextSelection.startIso)
    onEndChange?.(nextSelection.endIso)
  }

  function handleEndpointTimeChange(
    endpoint: 'start' | 'end',
    nextTime: TwelveHourTimeParts,
  ) {
    const currentParts = endpoint === 'start' ? startParts : endParts

    if (!currentParts) {
      return
    }

    const nextIso = buildDateRangeEndpointTimeIso(currentParts, nextTime)

    if (endpoint === 'start') {
      onStartChange?.(nextIso)
      return
    }

    onEndChange?.(nextIso)
  }

  function handleClearEndpoint(endpoint: 'start' | 'end') {
    if (endpoint === 'start') {
      onStartChange?.('')
      return
    }

    onEndChange?.('')
  }

  function renderCalendarGrid(calendarDays: readonly CalendarDayCell[]) {
    return (
      <div className="base-date-range-field__calendar-view">
        <div className="base-date-range-field__weekdays" aria-hidden="true">
          {WEEKDAY_LABELS.map((weekday) => (
            <span key={weekday} className="base-date-range-field__weekday">
              {weekday}
            </span>
          ))}
        </div>

        <div className="base-date-range-field__days" role="grid">
          {calendarDays.map((day) => {
            const rangeState = resolveDateRangeDayState(day, startParts, endParts)
            const isPastDay = shouldDisablePastCalendarDay(
              disablePastDates,
              day,
              today,
            )
            const isDayDisabled = disabled || isPastDay

            return (
              <button
                key={`${day.year}-${day.month}-${day.day}`}
                type="button"
                role="gridcell"
                disabled={isDayDisabled}
                className={joinClassNames(
                  'base-date-range-field__day',
                  !day.inCurrentMonth && 'base-date-range-field__day--outside',
                  isPastDay && 'base-date-range-field__day--past',
                  rangeState === 'in-range' && 'base-date-range-field__day--in-range',
                  rangeState === 'range-start' &&
                    'base-date-range-field__day--range-start',
                  rangeState === 'range-end' && 'base-date-range-field__day--range-end',
                  rangeState === 'range-single' &&
                    'base-date-range-field__day--range-single',
                )}
                onClick={() => handleDaySelect(day)}
              >
                {day.day}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div
      className={joinClassNames(
        'base-date-range-field',
        disabled && 'base-date-range-field--disabled',
        className,
      )}
    >
      <div className="base-date-range-field__calendars-section">
        <div className="base-date-range-field__calendars-toolbar">
          <div
            ref={yearDropdownRef}
            className="base-date-range-field__year-dropdown"
          >
            <button
              type="button"
              className={joinClassNames(
                'base-date-range-field__year-trigger',
                isYearPickerOpen && 'base-date-range-field__year-trigger--open',
              )}
              aria-expanded={isYearPickerOpen}
              aria-haspopup="listbox"
              disabled={disabled}
              onClick={toggleYearPicker}
            >
              <span>{viewYear}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>

            {isYearPickerOpen ? (
              <div className="base-date-range-field__year-popover">
                <div className="base-date-range-field__year-popover-toolbar">
                  <BaseIconButton
                    ariaLabel="Previous years"
                    className="base-date-range-field__calendar-nav"
                    disabled={disabled}
                    onClick={(event) => {
                      event.stopPropagation()
                      setYearPickerAnchor(
                        (currentAnchor) => currentAnchor - CALENDAR_YEAR_PICKER_SPAN,
                      )
                    }}
                  >
                    <ChevronLeft size={14} aria-hidden="true" />
                  </BaseIconButton>

                  <span className="base-date-range-field__year-picker-range">
                    {yearPickerYears[0]} – {yearPickerYears[yearPickerYears.length - 1]}
                  </span>

                  <BaseIconButton
                    ariaLabel="Next years"
                    className="base-date-range-field__calendar-nav"
                    disabled={disabled}
                    onClick={(event) => {
                      event.stopPropagation()
                      setYearPickerAnchor(
                        (currentAnchor) => currentAnchor + CALENDAR_YEAR_PICKER_SPAN,
                      )
                    }}
                  >
                    <ChevronRight size={14} aria-hidden="true" />
                  </BaseIconButton>
                </div>

                <div
                  className="base-date-range-field__year-popover-grid"
                  role="listbox"
                  aria-label="Select year"
                >
                  {yearPickerYears.map((year) => {
                    const isPastYear = shouldDisablePastCalendarYear(
                      disablePastDates,
                      year,
                      today,
                    )
                    const isYearDisabled = disabled || isPastYear
                    const isSelected = year === viewYear

                    return (
                      <button
                        key={year}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        disabled={isYearDisabled}
                        className={joinClassNames(
                          'base-date-range-field__year-option',
                          isSelected && 'base-date-range-field__year-option--selected',
                          isPastYear && 'base-date-range-field__year-option--past',
                        )}
                        onClick={() => handleYearPick(year)}
                      >
                        {year}
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : null}
          </div>

          <div className="base-date-range-field__months-nav">
            <BaseIconButton
              ariaLabel="Previous month"
              className="base-date-range-field__calendar-nav"
              disabled={disabled || !canGoToPreviousMonth}
              onClick={(event) => {
                event.stopPropagation()
                handlePreviousMonth()
              }}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </BaseIconButton>

            <div className="base-date-range-field__month-labels">
              <span className="base-date-range-field__month-label">{primaryMonthName}</span>
              <span className="base-date-range-field__month-label">
                {secondaryMonthName}
              </span>
            </div>

            <BaseIconButton
              ariaLabel="Next month"
              className="base-date-range-field__calendar-nav"
              disabled={disabled}
              onClick={(event) => {
                event.stopPropagation()
                handleNextMonth()
              }}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </BaseIconButton>
          </div>
        </div>

        <div className="base-date-range-field__calendars-body">
          <div className="base-date-range-field__calendar-month">
            {renderCalendarGrid(primaryCalendarDays)}
          </div>
          <div className="base-date-range-field__calendar-month">
            {renderCalendarGrid(secondaryCalendarDays)}
          </div>
        </div>
      </div>

      <div className="base-date-range-field__times-row">
        <DateRangeEndpointPanel
          label={fromLabel}
          parts={startParts}
          disabled={disabled}
          onClear={() => handleClearEndpoint('start')}
          onTimeChange={(time) => handleEndpointTimeChange('start', time)}
        />

        <DateRangeEndpointPanel
          label={toLabel}
          parts={endParts}
          disabled={disabled}
          onClear={() => handleClearEndpoint('end')}
          onTimeChange={(time) => handleEndpointTimeChange('end', time)}
        />
      </div>

      <div
        className={joinClassNames(
          'base-date-range-field__summary',
          selectionSummary.dayCount != null &&
            'base-date-range-field__summary--complete',
        )}
        aria-live="polite"
      >
        <span className="base-date-range-field__summary-label">Selected</span>
        <span className="base-date-range-field__summary-text">
          {selectionSummary.text}
        </span>
      </div>
    </div>
  )
}

type DateRangeEndpointPanelProps = {
  readonly label: string
  readonly parts: DateTimeParts | null
  readonly disabled: boolean
  readonly onClear: () => void
  readonly onTimeChange: (time: TwelveHourTimeParts) => void
}

function DateRangeEndpointPanel({
  label,
  parts,
  disabled,
  onClear,
  onTimeChange,
}: DateRangeEndpointPanelProps) {
  const baselineTime = parts
    ? toTwelveHourTime(parts.hours, parts.minutes)
    : createDefaultDateRangeTime()
  const [hourText, setHourText] = useState(() =>
    formatDateRangeHourInputValue(baselineTime),
  )
  const [minuteText, setMinuteText] = useState(() =>
    formatDateRangeMinuteInputValue(baselineTime),
  )
  const [meridiem, setMeridiem] = useState(baselineTime.meridiem)

  useEffect(() => {
    const nextTime = parts
      ? toTwelveHourTime(parts.hours, parts.minutes)
      : createDefaultDateRangeTime()

    setHourText(formatDateRangeHourInputValue(nextTime))
    setMinuteText(formatDateRangeMinuteInputValue(nextTime))
    setMeridiem(nextTime.meridiem)
  }, [parts])

  function buildCommittedTime(
    nextMeridiem: Meridiem = meridiem,
  ): TwelveHourTimeParts {
    const hour = normalizeTwelveHourInput(hourText, baselineTime.hour)
    const minute = normalizeMinuteInput(minuteText, baselineTime.minute)

    return {
      hour,
      minute,
      meridiem: nextMeridiem,
    }
  }

  function commitTime(nextMeridiem: Meridiem = meridiem) {
    if (!parts) {
      return
    }

    const nextTime = buildCommittedTime(nextMeridiem)

    setHourText(nextTime.hour.toString())
    setMinuteText(formatTimeSegment(nextTime.minute))
    setMeridiem(nextTime.meridiem)
    onTimeChange(nextTime)
  }

  function handleHourTextChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').slice(0, 2)

    if (!isValidTwelveHourPrefix(digitsOnly)) {
      return
    }

    setHourText(digitsOnly)
  }

  function handleMinuteTextChange(rawValue: string) {
    const digitsOnly = rawValue.replace(/\D/g, '').slice(0, 2)

    if (!isValidMinutePrefix(digitsOnly)) {
      return
    }

    setMinuteText(digitsOnly)
  }

  function handleMeridiemToggle() {
    const nextMeridiem: Meridiem = meridiem === 'AM' ? 'PM' : 'AM'
    commitTime(nextMeridiem)
  }

  return (
    <div className="base-date-range-field__endpoint">
      <span className="base-date-range-field__endpoint-label">{label}</span>

      {parts ? (
        <div className="base-date-range-field__endpoint-time-wrap">
          <div className="base-date-range-field__endpoint-time-field">
            <div className="base-date-range-field__endpoint-time-core">
              <div className="base-date-range-field__endpoint-time-segment-box base-date-range-field__endpoint-time-segment-box--hour">
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  spellCheck={false}
                  className="base-date-range-field__endpoint-time-segment"
                  value={hourText}
                  maxLength={2}
                  aria-label={`${label} hour`}
                  disabled={disabled}
                  onChange={(event) => handleHourTextChange(event.target.value)}
                  onBlur={() => commitTime()}
                />
              </div>

              <span
                className="base-date-range-field__endpoint-time-separator"
                aria-hidden="true"
              >
                :
              </span>

              <div className="base-date-range-field__endpoint-time-segment-box base-date-range-field__endpoint-time-segment-box--minute">
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  spellCheck={false}
                  className="base-date-range-field__endpoint-time-segment"
                  value={minuteText}
                  maxLength={2}
                  aria-label={`${label} minute`}
                  disabled={disabled}
                  onChange={(event) => handleMinuteTextChange(event.target.value)}
                  onBlur={() => commitTime()}
                />
              </div>
            </div>

            <button
              type="button"
              className="base-date-range-field__endpoint-meridiem-toggle"
              aria-label={`${label} ${meridiem === 'AM' ? 'PM' : 'AM'}`}
              disabled={disabled}
              onClick={handleMeridiemToggle}
            >
              <span>{meridiem}</span>
              </button>
          </div>

          <button
            type="button"
            className="base-date-range-field__endpoint-clear"
            aria-label={`Clear ${label.toLowerCase()} date and time`}
            disabled={disabled}
            onClick={onClear}
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <p className="base-date-range-field__endpoint-empty">Select a date on the calendar</p>
      )}
    </div>
  )
}
