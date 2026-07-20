/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Enum responsible for storing supported toast notification types.
 */
export const EnumTypeToast = {
  Success: 'Success',
  Error: 'Error',
  Warning: 'Warning',
  Information: 'Information',
} as const

export type EnumTypeToast = (typeof EnumTypeToast)[keyof typeof EnumTypeToast]
