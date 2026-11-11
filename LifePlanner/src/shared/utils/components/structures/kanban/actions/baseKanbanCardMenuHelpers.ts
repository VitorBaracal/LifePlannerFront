/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Viewport clamping for the kanban card menu.
 */

export type BaseKanbanCardMenuPoint = {
  readonly x: number
  readonly y: number
}

const VIEWPORT_PADDING_PX = 8

/**
 * Keeps a fixed menu inside the viewport, opening from the pointer or the trigger.
 */
export function resolveKanbanCardMenuPosition(
  point: BaseKanbanCardMenuPoint,
  menuWidth: number,
  menuHeight: number,
): { readonly top: number; readonly left: number } {
  const maxLeft = Math.max(
    VIEWPORT_PADDING_PX,
    window.innerWidth - menuWidth - VIEWPORT_PADDING_PX,
  )
  const maxTop = Math.max(
    VIEWPORT_PADDING_PX,
    window.innerHeight - menuHeight - VIEWPORT_PADDING_PX,
  )

  return {
    top: clamp(point.y, VIEWPORT_PADDING_PX, maxTop),
    left: clamp(point.x, VIEWPORT_PADDING_PX, maxLeft),
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
