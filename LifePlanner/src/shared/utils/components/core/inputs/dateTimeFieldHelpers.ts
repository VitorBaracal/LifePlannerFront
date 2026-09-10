/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Converts between ISO 8601 values and datetime-local input format.
 */

/**
 * Converts a datetime-local input value to ISO 8601 when valid.
 */
export function toIsoDateTimeValue(localValue: string): string {
  if (!localValue.trim()) {
    return ''
  }

  const parsedDate = new Date(localValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return localValue.trim()
  }

  return parsedDate.toISOString()
}

/**
 * Converts an ISO 8601 value to datetime-local input format when possible.
 */
export function toDateTimeLocalInputValue(isoValue: string): string {
  if (!isoValue.trim()) {
    return ''
  }

  const parsedDate = new Date(isoValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return isoValue
  }

  const offsetMilliseconds = parsedDate.getTimezoneOffset() * 60_000
  const localDate = new Date(parsedDate.getTime() - offsetMilliseconds)

  return localDate.toISOString().slice(0, 16)
}
