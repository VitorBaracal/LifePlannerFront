import type { AppLanguage } from '@/shared/enums/app/core/language/EnumLanguage'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Formats a sprint timestamp for the active language.
 */

/**
 * Returns a medium date and short time, or an em dash when the value is empty.
 */
export function formatSprintDate(value: string | null | undefined, language: AppLanguage): string {
  if (value == null || value === '') {
    return '—'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return '—'
  }

  return date.toLocaleString(language, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

/**
 * Short day and month for a timeline tick.
 */
export function formatSprintTick(time: number, language: AppLanguage): string {
  return new Date(time).toLocaleDateString(language, { day: '2-digit', month: 'short' })
}

function formatSprintDay(value: string | null | undefined, language: AppLanguage): string | null {
  if (value == null || value === '') {
    return null
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return date.toLocaleDateString(language, { day: 'numeric', month: 'short' })
}

function formatSprintTableDay(value: string | null | undefined, language: AppLanguage): string | null {
  if (value == null || value === '') {
    return null
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return date.toLocaleDateString(language, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

/**
 * Numeric start–due range for the sprint table. Omits a side that has no date.
 */
export function formatSprintTablePeriod(
  startDate: string | null | undefined,
  dueDate: string | null | undefined,
  language: AppLanguage,
): string {
  const startLabel = formatSprintTableDay(startDate, language)
  const dueLabel = formatSprintTableDay(dueDate, language)

  if (startLabel != null && dueLabel != null) {
    return `${startLabel} – ${dueLabel}`
  }

  return startLabel ?? dueLabel ?? ''
}

/**
 * Short start–due range for a sprint card. Omits a side that has no date.
 */
export function formatSprintPeriod(
  startDate: string | null | undefined,
  dueDate: string | null | undefined,
  language: AppLanguage,
): string {
  const startLabel = formatSprintDay(startDate, language)
  const dueLabel = formatSprintDay(dueDate, language)

  if (startLabel != null && dueLabel != null) {
    return `${startLabel} – ${dueLabel}`
  }

  return startLabel ?? dueLabel ?? ''
}
