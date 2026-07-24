/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Enum containing error messages for frontend exceptions and validation failures.
 */
export type EnumFrontExceptionEntry = {
  readonly code: string
  readonly message: string
}

/**
 * Frontend exception catalog. Message templates support {@code %s} and {@code %d} placeholders.
 */
export const EnumFrontException = {
  FNT00000: {
    code: 'FNT00000',
    message: 'Internal frontend error.',
  },
  FNT00001: {
    code: 'FNT00001',
    message: 'Unsupported HTTP method: %s.',
  },
  FNT00002: {
    code: 'FNT00002',
    message: 'Network request failed.',
  },
  FNT00003: {
    code: 'FNT00003',
    message: 'Unexpected API response.',
  },
  FNT00004: {
    code: 'FNT00004',
    message: 'Bearer token is missing or empty.',
  },
  FNT00005: {
    code: 'FNT00005',
    message: 'Session has expired. Please sign in again.',
  },
  FNT00006: {
    code: 'FNT00006',
    message: 'Invalid email or password.',
  },
  FNT00007: {
    code: 'FNT00007',
    message: 'SVG asset must contain at least one path element.',
  },
} as const satisfies Record<string, EnumFrontExceptionEntry>


export type EnumFrontExceptionKey = keyof typeof EnumFrontException

export type EnumFrontExceptionValue = (typeof EnumFrontException)[EnumFrontExceptionKey]

/**
 * Formats a frontend exception message by replacing {@code %s} and {@code %d} placeholders with the given params.
 */
export function formatFrontException(
  entry: EnumFrontExceptionValue,
  ...params: (string | number)[]
): string {
  let index = 0

  return entry.message.replace(/%[sd]/g, () => String(params[index++] ?? ''))
}

/**
 * Resolves a frontend exception entry by code. Falls back to {@link EnumFrontException.FNT00000}.
 */
export function fromFrontExceptionCode(
  code: string,
): EnumFrontExceptionValue {
  const match = Object.values(EnumFrontException).find(
    (entry) => entry.code === code,
  )

  return match ?? EnumFrontException.FNT00000
}
