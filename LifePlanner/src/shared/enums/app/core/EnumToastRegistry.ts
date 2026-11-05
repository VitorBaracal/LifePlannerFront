/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Registry of supported toast notification types
 * (LifePlanner.html success | error | warning | info | loading).
 */
export const EnumToastRegistry = {
  Success: 'Success',
  Error: 'Error',
  Warning: 'Warning',
  /** Maps to HTML / CSS `info`. */
  Information: 'Information',
  Loading: 'Loading',
} as const

export type EnumToastRegistry =
  (typeof EnumToastRegistry)[keyof typeof EnumToastRegistry]
