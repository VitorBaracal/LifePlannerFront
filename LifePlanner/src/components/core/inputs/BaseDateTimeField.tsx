import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  addCalendarMonth,
  buildCalendarMonthGrid,
  buildDateTimeFieldErrorId,
  buildDateTimeFieldHintId,
  buildDateTimePreviewTime,
  buildIsoFromDateTimeParts,
  commitDateTimeInputDraft,
  createDefaultTwelveHourTime,
  formatCalendarMonthYearLabel,
  formatDateTimeFieldDisplay,
  formatDateTimeHourInputValue,
  formatDateTimeMinuteInputValue,
  formatDateTimeSummaryDate,
  formatDateTimeSummaryTime,
  isCalendarDayToday,
  isSameCalendarDay,
  isValidMinutePrefix,
  isValidTwelveHourPrefix,
  normalizeDateTimeHourBlur,
  normalizeDateTimeMinuteBlur,
  parseIsoToDateTimeParts,
  parseNumericTimeSegmentInput,
  resolveDateTimeFieldDescribedBy,
  resolveDateTimeFieldIconSize,
  resolveDateTimeFieldSizeClass,
  resolveDateTimeNextParts,
  resolveDateTimeOpenBaseline,
  resolveDateTimePanelBox,
  type DateTimePanelBox,
  subtractCalendarMonth,
  toTwentyFourHourTime,
  type CalendarDayCell,
  type DateTimeParts,
  type TwelveHourTimeParts,
} from '@/shared/utils/components/core/inputs/dateTimeFieldHelpers'
import type { BaseDateTimeFieldProps } from '@/shared/types/app/components/core/inputs/BaseDateTimeFieldTypes'

const WEEKDAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const

function BaseDateTimeFieldErrorIcon() {
  return (
    <svg
      className="base-datetime-field__error-icon"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 8v5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="16.5" r="1.25" fill="currentColor" />
    </svg>
  )
}

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Datetime field. A day or time change is kept at once. Clear empties the value.
 */
export function BaseDateTimeField({
  size = 'md',
  name,
  ariaLabel,
  value = '',
  disabled = false,
  required = false,
  defaultOpen = false,
  label,
  hint,
  error,
  placeholder = 'Select date and time',
  onChange,
  onOpenChange,
  className,
}: BaseDateTimeFieldProps) {
  const dictionary = useAppDictionary()
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const fieldId = useId()
  const labelId = `${fieldId}-label`
  const panelId = `${fieldId}-panel`
  const hintId = buildDateTimeFieldHintId(fieldId)
  const errorId = buildDateTimeFieldErrorId(fieldId)
  const selectedParts = parseIsoToDateTimeParts(value)
  const [isOpen, setIsOpen] = useState(defaultOpen && !disabled)
  const openChangeRef = useRef(onOpenChange)
  const reportedOpenRef = useRef(isOpen)
  const [panelBox, setPanelBox] = useState<DateTimePanelBox | null>(null)
  const [viewYear, setViewYear] = useState(
    () => selectedParts?.year ?? new Date().getFullYear(),
  )
  const [viewMonth, setViewMonth] = useState(
    () => selectedParts?.month ?? new Date().getMonth(),
  )
  const [timeDraft, setTimeDraft] = useState<TwelveHourTimeParts>(createDefaultTwelveHourTime)
  const [hourText, setHourText] = useState(() =>
    formatDateTimeHourInputValue(createDefaultTwelveHourTime()),
  )
  const [minuteText, setMinuteText] = useState(() =>
    formatDateTimeMinuteInputValue(createDefaultTwelveHourTime()),
  )

  const hasError = Boolean(error)
  const hasHint = Boolean(hint) && !hasError
  const describedBy = resolveDateTimeFieldDescribedBy({
    errorId,
    hintId,
    hasError,
    hasHint,
  })
  const iconSize = resolveDateTimeFieldIconSize(size)
  const displayValue = formatDateTimeFieldDisplay(value)
  const monthLabel = useMemo(
    () => formatCalendarMonthYearLabel(viewYear, viewMonth),
    [viewMonth, viewYear],
  )
  const calendarDays = useMemo(
    () => buildCalendarMonthGrid(viewYear, viewMonth),
    [viewMonth, viewYear],
  )
  const previewTime = useMemo(
    () => buildDateTimePreviewTime(hourText, minuteText, timeDraft),
    [hourText, minuteText, timeDraft],
  )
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

    const { time: baselineTime } = resolveDateTimeOpenBaseline(value)

    setTimeDraft(baselineTime)
    setHourText(formatDateTimeHourInputValue(baselineTime))
    setMinuteText(formatDateTimeMinuteInputValue(baselineTime))
  }, [isOpen, value])

  useEffect(() => {
    openChangeRef.current = onOpenChange
  })

  useEffect(() => {
    if (reportedOpenRef.current !== isOpen) {
      reportedOpenRef.current = isOpen
      openChangeRef.current?.(isOpen)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node
      if (containerRef.current?.contains(target) || panelRef.current?.contains(target)) {
        return
      }

      setIsOpen(false)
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

  useLayoutEffect(() => {
    if (!isOpen) {
      setPanelBox(null)
      return
    }

    function placePanel() {
      const trigger = triggerRef.current
      if (!trigger) {
        return
      }

      const rect = trigger.getBoundingClientRect()
      const height = panelRef.current?.offsetHeight ?? 360
      setPanelBox(resolveDateTimePanelBox(rect, height, window.innerWidth, window.innerHeight))
    }

    placePanel()
    const frame = window.requestAnimationFrame(placePanel)
    window.addEventListener('resize', placePanel)
    window.addEventListener('scroll', placePanel, true)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', placePanel)
      window.removeEventListener('scroll', placePanel, true)
    }
  }, [isOpen, viewMonth, viewYear])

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

  function handlePreviousMonth() {
    const previousMonth = subtractCalendarMonth(viewYear, viewMonth)
    setViewYear(previousMonth.year)
    setViewMonth(previousMonth.month)
  }

  function handleNextMonth() {
    const nextMonth = addCalendarMonth(viewYear, viewMonth)
    setViewYear(nextMonth.year)
    setViewMonth(nextMonth.month)
  }

  function publishTime(draft: TwelveHourTimeParts, nextHourText = hourText, nextMinuteText = minuteText) {
    const committed = commitDateTimeInputDraft(nextHourText, nextMinuteText, draft)

    setHourText(committed.hourText)
    setMinuteText(committed.minuteText)
    setTimeDraft(committed.nextDraft)

    if (selectedParts == null) {
      return
    }

    const { hours, minutes } = toTwentyFourHourTime(committed.nextDraft)
    emitChange(resolveDateTimeNextParts(selectedParts, { hours, minutes }))
  }

  function handleDaySelect(day: CalendarDayCell) {
    const committed = commitDateTimeInputDraft(hourText, minuteText, timeDraft)
    const { hours, minutes } = toTwentyFourHourTime(committed.nextDraft)

    emitChange(
      resolveDateTimeNextParts(selectedParts, {
        year: day.year,
        month: day.month,
        day: day.day,
        hours,
        minutes,
      }),
    )
  }

  function handleHourTextChange(rawValue: string) {
    const nextHourText = parseNumericTimeSegmentInput(
      rawValue,
      isValidTwelveHourPrefix,
    )

    if (nextHourText == null) {
      return
    }

    setHourText(nextHourText)
  }

  function handleMinuteTextChange(rawValue: string) {
    const nextMinuteText = parseNumericTimeSegmentInput(rawValue, isValidMinutePrefix)

    if (nextMinuteText == null) {
      return
    }

    setMinuteText(nextMinuteText)
  }

  function handleHourBlur() {
    const nextHour = normalizeDateTimeHourBlur(hourText, timeDraft.hour)

    publishTime({ ...timeDraft, hour: nextHour.hour }, nextHour.hourText, minuteText)
  }

  function handleMinuteBlur() {
    const nextMinute = normalizeDateTimeMinuteBlur(minuteText, timeDraft.minute)
    publishTime({ ...timeDraft, minute: nextMinute.minute }, hourText, nextMinute.minuteText)
  }

  function handleMeridiem(meridiem: TwelveHourTimeParts['meridiem']) {
    publishTime({ ...timeDraft, meridiem })
  }

  function handleClear() {
    onChange?.('')
  }

  const showFooter = hasError || hasHint

  return (
    <div
      className={joinClassNames(
        'base-datetime-field',
        resolveDateTimeFieldSizeClass(size),
        isOpen && 'base-datetime-field--open',
        hasError && 'base-datetime-field--invalid',
        disabled && 'base-datetime-field--disabled',
        className,
      )}
      ref={containerRef}
    >
      {name ? <input type="hidden" name={name} value={value} required={required} /> : null}

      {label ? (
        <div className="base-datetime-field__label" id={labelId}>
          <span className="base-datetime-field__label-text">{label}</span>
          {required ? (
            <span className="base-datetime-field__required" aria-hidden="true">
              *
            </span>
          ) : null}
        </div>
      ) : null}

      <button
        ref={triggerRef}
        type="button"
        className={joinClassNames(
          'base-datetime-field__trigger',
          isOpen && 'base-datetime-field__trigger--open',
          !displayValue && 'base-datetime-field__trigger--placeholder',
        )}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls={panelId}
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : ariaLabel}
        aria-invalid={hasError ? true : undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        onClick={() => (isOpen ? setIsOpen(false) : openPanel())}
      >
        <Calendar
          className="base-datetime-field__trigger-icon"
          size={iconSize}
          aria-hidden="true"
        />
        <span className="base-datetime-field__trigger-label">
          {displayValue || placeholder}
        </span>
      </button>

      {showFooter ? (
        <div className="base-datetime-field__footer">
          {hasError ? (
            <p id={errorId} className="base-datetime-field__error" role="alert">
              <BaseDateTimeFieldErrorIcon />
              <span>{error}</span>
            </p>
          ) : (
            <p id={hintId} className="base-datetime-field__hint">
              {hint}
            </p>
          )}
        </div>
      ) : null}

      {isOpen
        ? createPortal(
        <div
          ref={panelRef}
          id={panelId}
          className="base-datetime-field__panel base-datetime-field__panel--floating"
          role="dialog"
          aria-label={label ? `${label} picker` : ariaLabel ?? 'Date and time picker'}
          style={
            panelBox
              ? { top: panelBox.top, left: panelBox.left, width: panelBox.width }
              : { visibility: 'hidden' }
          }
        >
          <div className="base-datetime-field__calendar">
            <div className="base-datetime-field__calendar-header">
              <BaseIconButton
                ariaLabel="Previous month"
                className="base-datetime-field__calendar-nav"
                onClick={(event) => {
                  event.stopPropagation()
                  handlePreviousMonth()
                }}
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </BaseIconButton>

              <span className="base-datetime-field__month-label">{monthLabel}</span>

              <BaseIconButton
                ariaLabel="Next month"
                className="base-datetime-field__calendar-nav"
                onClick={(event) => {
                  event.stopPropagation()
                  handleNextMonth()
                }}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </BaseIconButton>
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
                const isToday = isCalendarDayToday(day)

                return (
                  <button
                    key={`${day.year}-${day.month}-${day.day}`}
                    type="button"
                    role="gridcell"
                    className={joinClassNames(
                      'base-datetime-field__day',
                      !day.inCurrentMonth && 'base-datetime-field__day--outside',
                      isToday && 'base-datetime-field__day--today',
                      isSelected && 'base-datetime-field__day--selected',
                    )}
                    aria-pressed={isSelected}
                    aria-current={isToday ? 'date' : undefined}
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
                    onClick={() => handleMeridiem(meridiem)}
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
                className="base-datetime-field__time-action base-datetime-field__time-action--clear"
                disabled={value === ''}
                onClick={handleClear}
              >
                {dictionary(EnumAppDictionary.core.CLEAR)}
              </button>
            </div>
          </div>
        </div>,
          document.body,
        )
        : null}
    </div>
  )
}
