/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Enum containing success messages displayed to the user (toasts, confirmations, etc.).
 */
export type EnumFrontSuccessEntry = {
  readonly code: string
  readonly message: string
}

/**
 * Frontend success message catalog. Message templates support {@code %s} and {@code %d} placeholders.
 */
export const EnumFrontSuccess = {
  SUC00001: {
    code: 'SUC00001',
    message: 'Login successful.',
  },
} as const satisfies Record<string, EnumFrontSuccessEntry>

export type EnumFrontSuccessKey = keyof typeof EnumFrontSuccess

export type EnumFrontSuccessValue =
  (typeof EnumFrontSuccess)[EnumFrontSuccessKey]

/**
 * Formats a success message by replacing {@code %s} and {@code %d} placeholders with the given params.
 */
export function formatFrontSuccess(
  entry: EnumFrontSuccessValue,
  ...params: (string | number)[]
): string {
  let index = 0

  return entry.message.replace(/%[sd]/g, () => String(params[index++] ?? ''))
}

/**
 * Resolves a success message entry by code. Falls back to {@link EnumFrontSuccess.SUC00001}.
 */
export function fromFrontSuccessCode(code: string): EnumFrontSuccessValue {
  const match = Object.values(EnumFrontSuccess).find(
    (entry) => entry.code === code,
  )

  return match ?? EnumFrontSuccess.SUC00001
}
