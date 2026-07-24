/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Registry of supported toast notification types.
 */
export const EnumToastRegistry = {
  Success: 'Success',
  Error: 'Error',
  Warning: 'Warning',
  Information: 'Information',
} as const

export type EnumToastRegistry =
  (typeof EnumToastRegistry)[keyof typeof EnumToastRegistry]
