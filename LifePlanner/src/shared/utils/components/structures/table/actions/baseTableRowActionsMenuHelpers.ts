/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Positioning helpers for the {@link BaseTableRowActionsMenu} floating menu.
 */

export type BaseTableRowActionsMenuPlacement = 'bottom-end' | 'top-end'

export type BaseTableRowActionsMenuPosition = {
  readonly top: number
  readonly left: number
  readonly placement: BaseTableRowActionsMenuPlacement
}

const MENU_GAP_PX = 6
const VIEWPORT_PADDING_PX = 8

/**
 * Resolves fixed viewport coordinates for a row actions menu aligned to its trigger.
 */
export function resolveBaseTableRowActionsMenuPosition(
  triggerRect: DOMRect,
  menuHeight: number,
  menuWidth: number,
): BaseTableRowActionsMenuPosition {
  const spaceBelow = window.innerHeight - triggerRect.bottom - VIEWPORT_PADDING_PX
  const spaceAbove = triggerRect.top - VIEWPORT_PADDING_PX
  const opensBelow =
    spaceBelow >= menuHeight + MENU_GAP_PX || spaceBelow >= spaceAbove
  const placement: BaseTableRowActionsMenuPlacement = opensBelow
    ? 'bottom-end'
    : 'top-end'

  const unclampedTop = opensBelow
    ? triggerRect.bottom + MENU_GAP_PX
    : triggerRect.top - menuHeight - MENU_GAP_PX
  const unclampedLeft = triggerRect.right - menuWidth

  const top = clamp(
    unclampedTop,
    VIEWPORT_PADDING_PX,
    window.innerHeight - menuHeight - VIEWPORT_PADDING_PX,
  )
  const left = clamp(
    unclampedLeft,
    VIEWPORT_PADDING_PX,
    window.innerWidth - menuWidth - VIEWPORT_PADDING_PX,
  )

  return { top, left, placement }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
