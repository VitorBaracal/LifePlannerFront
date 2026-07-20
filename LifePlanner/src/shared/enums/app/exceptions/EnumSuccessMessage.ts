/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Enum containing success messages displayed to the user (toasts, confirmations, etc.).
 */
export type EnumSuccessMessageEntry = {
  readonly code: string
  readonly message: string
}

/**
 * Frontend success message catalog. Message templates support {@code %s} and {@code %d} placeholders.
 */
export const EnumSuccessMessage = {
  SUC00001: {
    code: 'SUC00001',
    message: 'Login successful.',
  },
} as const satisfies Record<string, EnumSuccessMessageEntry>

export type EnumSuccessMessageKey = keyof typeof EnumSuccessMessage

export type EnumSuccessMessageValue =
  (typeof EnumSuccessMessage)[EnumSuccessMessageKey]

/**
 * Formats a success message by replacing {@code %s} and {@code %d} placeholders with the given params.
 */
export function formatSuccessMessage(
  entry: EnumSuccessMessageValue,
  ...params: (string | number)[]
): string {
  let index = 0

  return entry.message.replace(/%[sd]/g, () => String(params[index++] ?? ''))
}

/**
 * Resolves a success message entry by code. Falls back to {@link EnumSuccessMessage.SUC00001}.
 */
export function fromSuccessMessageCode(
  code: string,
): EnumSuccessMessageValue {
  const match = Object.values(EnumSuccessMessage).find(
    (entry) => entry.code === code,
  )

  return match ?? EnumSuccessMessage.SUC00001
}
