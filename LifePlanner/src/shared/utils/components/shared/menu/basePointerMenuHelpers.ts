/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Viewport clamping for a menu opened from a pointer or a trigger.
 */

export type BasePointerMenuPoint = {
  readonly x: number
  readonly y: number
}

const VIEWPORT_PADDING_PX = 8

/**
 * Keeps a fixed menu inside the viewport.
 */
export function resolvePointerMenuPosition(
  point: BasePointerMenuPoint,
  menuWidth: number,
  menuHeight: number,
): { readonly top: number; readonly left: number } {
  const maxLeft = Math.max(VIEWPORT_PADDING_PX, window.innerWidth - menuWidth - VIEWPORT_PADDING_PX)
  const maxTop = Math.max(VIEWPORT_PADDING_PX, window.innerHeight - menuHeight - VIEWPORT_PADDING_PX)

  return {
    top: Math.min(Math.max(point.y, VIEWPORT_PADDING_PX), maxTop),
    left: Math.min(Math.max(point.x, VIEWPORT_PADDING_PX), maxLeft),
  }
}
