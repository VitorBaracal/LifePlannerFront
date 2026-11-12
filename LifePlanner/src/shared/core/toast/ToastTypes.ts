import type { EnumToastRegistry as EnumToastRegistryValue } from '@/shared/enums/app/core/toast/EnumToastRegistry'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Presentation options and handle types for {@link ToastManager}.
 */

/**
 * Optional undo / retry action rendered as a text link inside the toast.
 */
export type ToastAction = {
  readonly label: string
  readonly onClick: () => void
}

/**
 * Optional fourth argument for {@link ToastManager.showToast}.
 * Omitted by existing call sites — behavior stays auto-dismiss by type.
 */
export type ToastShowOptions = {
  readonly action?: ToastAction
  /**
   * Auto-dismiss duration in ms. `0` keeps the toast until closed.
   * When omitted, duration follows the HTML type table (and action minimum).
   */
  readonly duration?: number
}

/**
 * Mutable toast fields for {@link ToastHandle.update} (e.g. loading → success).
 */
export type ToastUpdatePayload = {
  readonly type?: EnumToastRegistryValue
  readonly code?: string
  readonly message?: string
  readonly action?: ToastAction | null
  readonly duration?: number
}

/**
 * Handle returned by {@link ToastManager.showToast} for close / in-place update.
 */
export type ToastHandle = {
  readonly close: () => void
  readonly update: (next: ToastUpdatePayload) => void
}
