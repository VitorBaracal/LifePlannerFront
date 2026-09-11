import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import {
  buildCalendarMonthGrid,
  buildIsoFromDateTimeParts,
  formatDateTimeFieldDisplay,
  formatDateTimeSummaryDate,
  formatDateTimeSummaryTime,
  formatTimeSegment,
  isSameCalendarDay,
  isValidMinutePrefix,
  isValidTwelveHourPrefix,
  normalizeMinuteInput,
  normalizeTwelveHourInput,
  parseIsoToDateTimeParts,
  toTwentyFourHourTime,
  toTwelveHourTime,
  type CalendarDayCell,
  type DateTimeParts,
  type TwelveHourTimeParts,
} from '@/shared/utils/components/core/inputs/dateTimeFieldHelpers'
import type { BaseDateTimeFieldProps } from '@/shared/types/app/components/core/inputs/BaseDateTimeFieldTypes'

const WEEKDAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const

function createDefaultTwelveHourTime(): TwelveHourTimeParts {
  return toTwelveHourTime(9, 0)
}

function toHourInputValue(time: TwelveHourTimeParts): string {
  return time.hour.toString()
}

function toMinuteInputValue(time: TwelveHourTimeParts): string {
  return formatTimeSegment(time.minute)
}

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Compact datetime field with expandable calendar and typed time selection.
 */
export function BaseDateTimeField({
  label,
  ariaLabel,
  className,
  name,
  value = '',
  placeholder = 'Select date and time',
  required = false,
  disabled = false,
  onChange,
}: BaseDateTimeFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const selectedParts = parseIsoToDateTimeParts(value)
  const [isOpen, setIsOpen] = useState(false)
  const [viewYear, setViewYear] = useState(
    () => selectedParts?.year ?? new Date().getFullYear(),
  )
  const [viewMonth, setViewMonth] = useState(
    () => selectedParts?.month ?? new Date().getMonth(),
  )
  const [timeDraft, setTimeDraft] = useState<TwelveHourTimeParts>(createDefaultTwelveHourTime)
  const [timeBaseline, setTimeBaseline] = useState<TwelveHourTimeParts>(createDefaultTwelveHourTime)
  const [hourText, setHourText] = useState(() => toHourInputValue(createDefaultTwelveHourTime()))
  const [minuteText, setMinuteText] = useState(() => toMinuteInputValue(createDefaultTwelveHourTime()))

  const displayValue = formatDateTimeFieldDisplay(value)
  const monthLabel = useMemo(
    () =>
      new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
    [viewMonth, viewYear],
  )
  const calendarDays = useMemo(
    () => buildCalendarMonthGrid(viewYear, viewMonth),
    [viewMonth, viewYear],
  )
  const previewTime = useMemo(() => {
    const hour = normalizeTwelveHourInput(hourText, timeDraft.hour)
    const minute = normalizeMinuteInput(minuteText, timeDraft.minute)

    return {
      ...timeDraft,
      hour,
      minute,
    }
  }, [hourText, minuteText, timeDraft])
  const summaryDate = useMemo(() => {
    if (selectedParts) {
      return formatDateTimeSummaryDate(selectedParts)
    }

    const today = new Date()

    return formatDateTimeSummaryDate({
      year: today.getFullYear(),
      month: today.getMonth(),
      day: today.getDate(),
    })
  }, [selectedParts])
  const summaryTime = useMemo(
    () => formatDateTimeSummaryTime(previewTime),
    [previewTime],
  )

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const baselineParts = parseIsoToDateTimeParts(value) ?? {
      year: new Date().getFullYear(),
      month: new Date().getMonth(),
      day: new Date().getDate(),
      hours: 9,
      minutes: 0,
    }
    const baselineTime = toTwelveHourTime(baselineParts.hours, baselineParts.minutes)

    setTimeDraft(baselineTime)
    setTimeBaseline(baselineTime)
    setHourText(toHourInputValue(baselineTime))
    setMinuteText(toMinuteInputValue(baselineTime))
  }, [isOpen, value])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  function openPanel() {
    if (disabled) {
      return
    }

    const nextParts = selectedParts ?? parseIsoToDateTimeParts(new Date().toISOString())
    setViewYear(nextParts?.year ?? new Date().getFullYear())
    setViewMonth(nextParts?.month ?? new Date().getMonth())
    setIsOpen(true)
  }

  function emitChange(nextParts: DateTimeParts) {
    onChange?.(buildIsoFromDateTimeParts(nextParts))
  }

  function resolveNextParts(
    patch: Partial<DateTimeParts>,
    fallbackDay?: CalendarDayCell,
  ): DateTimeParts {
    if (selectedParts) {
      return { ...selectedParts, ...patch }
    }

    const today = new Date()

    return {
      year: fallbackDay?.year ?? today.getFullYear(),
      month: fallbackDay?.month ?? today.getMonth(),
      day: fallbackDay?.day ?? today.getDate(),
      hours: 9,
      minutes: 0,
      ...patch,
    }
  }

  function handlePreviousMonth() {
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear((currentYear) => currentYear - 1)
      return
    }

    setViewMonth((currentMonth) => currentMonth - 1)
  }

  function handleNextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear((currentYear) => currentYear + 1)
      return
    }

    setViewMonth((currentMonth) => currentMonth + 1)
  }

  function handleDaySelect(day: CalendarDayCell) {
    emitChange(
      resolveNextParts(
        {
          year: day.year,
          month: day.month,
          day: day.day,
        },
        day,
      ),
    )
  }

  function commitTimeInputsToDraft(): TwelveHourTimeParts {
    const hour = normalizeTwelveHourInput(hourText, timeDraft.hour)
    const minute = normalizeMinuteInput(minuteText, timeDraft.minute)
    const nextDraft = { ...timeDraft, hour, minute }

    setHourText(toHourInputValue(nextDraft))
    setMinuteText(toMinuteInputValue(nextDraft))
    setTimeDraft(nextDraft)

    return nextDraft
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

  function handleHourBlur() {
    const hour = normalizeTwelveHourInput(hourText, timeDraft.hour)

    setHourText(hour.toString())
    setTimeDraft((current) => ({ ...current, hour }))
  }

  function handleMinuteBlur() {
    const minute = normalizeMinuteInput(minuteText, timeDraft.minute)

    setMinuteText(formatTimeSegment(minute))
    setTimeDraft((current) => ({ ...current, minute }))
  }

  function handleApplyTime() {
    const nextDraft = commitTimeInputsToDraft()
    const { hours, minutes } = toTwentyFourHourTime(nextDraft)

    emitChange(resolveNextParts({ hours, minutes }))
    setTimeBaseline(nextDraft)
  }

  function handleCancelTime() {
    setTimeDraft(timeBaseline)
    setHourText(toHourInputValue(timeBaseline))
    setMinuteText(toMinuteInputValue(timeBaseline))
  }

  const trigger = (
    <button
      type="button"
      className={joinClassNames(
        'base-datetime-field__trigger',
        isOpen && 'base-datetime-field__trigger--open',
        !displayValue && 'base-datetime-field__trigger--placeholder',
      )}
      aria-expanded={isOpen}
      aria-haspopup="dialog"
      aria-controls={panelId}
      aria-label={label ? undefined : ariaLabel}
      disabled={disabled}
      onClick={() => (isOpen ? setIsOpen(false) : openPanel())}
    >
      <Calendar className="base-datetime-field__trigger-icon" size={16} aria-hidden="true" />
      <span className="base-datetime-field__trigger-label">
        {displayValue || placeholder}
      </span>
    </button>
  )

  const panel = isOpen ? (
    <div
      id={panelId}
      className="base-datetime-field__panel"
      role="dialog"
      aria-label={label ? `${label} picker` : ariaLabel ?? 'Date and time picker'}
    >
      <div className="base-datetime-field__calendar">
        <div className="base-datetime-field__calendar-header">
          <button
            type="button"
            className="base-datetime-field__nav-button"
            aria-label="Previous month"
            onClick={handlePreviousMonth}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>

          <span className="base-datetime-field__month-label">{monthLabel}</span>

          <button
            type="button"
            className="base-datetime-field__nav-button"
            aria-label="Next month"
            onClick={handleNextMonth}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="base-datetime-field__weekdays" aria-hidden="true">
          {WEEKDAY_LABELS.map((weekday) => (
            <span key={weekday} className="base-datetime-field__weekday">
              {weekday}
            </span>
          ))}
        </div>

        <div className="base-datetime-field__days" role="grid">
          {calendarDays.map((day) => {
            const isSelected =
              selectedParts != null && isSameCalendarDay(selectedParts, day)

            return (
              <button
                key={`${day.year}-${day.month}-${day.day}`}
                type="button"
                role="gridcell"
                className={joinClassNames(
                  'base-datetime-field__day',
                  !day.inCurrentMonth && 'base-datetime-field__day--outside',
                  isSelected && 'base-datetime-field__day--selected',
                )}
                aria-pressed={isSelected}
                onClick={() => handleDaySelect(day)}
              >
                {day.day}
              </button>
            )
          })}
        </div>
      </div>

      <div className="base-datetime-field__time">
        <span className="base-datetime-field__time-title">Enter time</span>

        <div className="base-datetime-field__time-controls">
          <div className="base-datetime-field__time-segment-box base-datetime-field__time-segment-box--hour">
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              className="base-datetime-field__time-segment"
              value={hourText}
              maxLength={2}
              aria-label="Hour"
              onChange={(event) => handleHourTextChange(event.target.value)}
              onBlur={handleHourBlur}
            />
          </div>

          <span className="base-datetime-field__time-separator" aria-hidden="true">
            :
          </span>

          <div className="base-datetime-field__time-segment-box base-datetime-field__time-segment-box--minute">
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              className="base-datetime-field__time-segment"
              value={minuteText}
              maxLength={2}
              aria-label="Minute"
              onChange={(event) => handleMinuteTextChange(event.target.value)}
              onBlur={handleMinuteBlur}
            />
          </div>

          <div className="base-datetime-field__meridiem-toggle" role="group" aria-label="AM or PM">
            {(['AM', 'PM'] as const).map((meridiem) => (
              <button
                key={meridiem}
                type="button"
                className={joinClassNames(
                  'base-datetime-field__meridiem-button',
                  timeDraft.meridiem === meridiem &&
                    'base-datetime-field__meridiem-button--selected',
                )}
                aria-pressed={timeDraft.meridiem === meridiem}
                onClick={() =>
                  setTimeDraft((current) => ({ ...current, meridiem }))
                }
              >
                {meridiem}
              </button>
            ))}
          </div>
        </div>

        <div className="base-datetime-field__time-summary">
          <div className="base-datetime-field__time-summary-item">
            <Calendar size={14} aria-hidden="true" />
            <span>{summaryDate}</span>
          </div>
          <div className="base-datetime-field__time-summary-item base-datetime-field__time-summary-item--time">
            <Clock size={14} aria-hidden="true" />
            <span>{summaryTime}</span>
          </div>
        </div>

        <div className="base-datetime-field__time-actions">
          <button
            type="button"
            className="base-datetime-field__time-action base-datetime-field__time-action--cancel"
            onClick={handleCancelTime}
          >
            Cancel
          </button>
          <button
            type="button"
            className="base-datetime-field__time-action base-datetime-field__time-action--apply"
            onClick={handleApplyTime}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  ) : null

  return (
    <div
      className={joinClassNames(
        'base-datetime-field',
        isOpen && 'base-datetime-field--open',
        className,
      )}
      ref={containerRef}
    >
      {name ? <input type="hidden" name={name} value={value} required={required} /> : null}

      {label ? (
        <div className="base-datetime-field__label">
          <span className="base-datetime-field__label-text">{label}</span>
          {trigger}
          {panel}
        </div>
      ) : (
        <>
          {trigger}
          {panel}
        </>
      )}
    </div>
  )
}
