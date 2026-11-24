/**
 * Created at: 23/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Places a Tasks dropdown over the page, aligned to the left of its trigger.
 */

export type TskDropdownMenuBox = {
  readonly top: number
  readonly left: number
  readonly maxHeight: number
}

/**
 * Opens under the trigger when there is room, otherwise above it, and keeps the menu inside the viewport.
 */
export function resolveTskDropdownMenuBox(
  trigger: DOMRect,
  menuWidth: number,
  menuHeight: number,
  viewportWidth: number,
  viewportHeight: number,
): TskDropdownMenuBox {
  const gap = 6
  const margin = 8
  const bottomMargin = 28
  const left = Math.min(
    Math.max(margin, trigger.left),
    Math.max(margin, viewportWidth - menuWidth - margin),
  )
  const spaceBelow = viewportHeight - trigger.bottom - gap - bottomMargin
  const spaceAbove = trigger.top - gap - margin
  const openBelow = spaceBelow >= menuHeight || spaceBelow >= spaceAbove

  if (openBelow) {
    return {
      top: trigger.bottom + gap,
      left,
      maxHeight: Math.max(spaceBelow, 0),
    }
  }

  const maxHeight = Math.max(spaceAbove, 0)
  const height = Math.min(menuHeight, maxHeight)

  return {
    top: Math.max(margin, trigger.top - gap - height),
    left,
    maxHeight,
  }
}
