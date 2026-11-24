import type { CSSProperties } from 'react'

/**
 * Created at: 23/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Places a BaseDataView filter or group panel over the page, aligned to its toolbar button.
 */

export type BaseDataViewPopoverBox = {
  readonly top: number
  readonly left: number
  readonly maxHeight: number
}

export type BaseDataViewPopoverAccent = {
  readonly moduleAccent: string
  readonly dvAccent: string
}

/**
 * Anchors the panel under the trigger, with the right edges aligned, and keeps the whole panel on screen.
 */
export function resolveBaseDataViewPopoverBox(
  trigger: DOMRect,
  panelWidth: number,
  viewportWidth: number,
  viewportHeight: number,
): BaseDataViewPopoverBox {
  const gap = 6
  const margin = 8
  const bottomMargin = 28
  const left = Math.min(
    Math.max(margin, trigger.right - panelWidth),
    Math.max(margin, viewportWidth - panelWidth - margin),
  )
  const top = trigger.bottom + gap

  return {
    top,
    left,
    maxHeight: Math.max(160, viewportHeight - top - bottomMargin),
  }
}

/**
 * Reads the module and DataView accents from an element that still sits inside the shell.
 * A panel rendered on the document does not inherit those variables on its own.
 */
export function readBaseDataViewPopoverAccent(element: Element): BaseDataViewPopoverAccent {
  const style = getComputedStyle(element)

  return {
    moduleAccent: style.getPropertyValue('--module-accent').trim(),
    dvAccent: style.getPropertyValue('--dv-accent').trim(),
  }
}

/**
 * Positions the portaled panel and copies the shell accents onto it.
 */
export function resolveBaseDataViewPopoverStyle(
  box: BaseDataViewPopoverBox | null,
  accent: BaseDataViewPopoverAccent | null,
): CSSProperties {
  if (box == null) {
    return { top: 0, left: 0, visibility: 'hidden' }
  }

  return {
    top: box.top,
    left: box.left,
    maxHeight: box.maxHeight,
    ...(accent != null && accent.moduleAccent !== '' ? { '--module-accent': accent.moduleAccent } : {}),
    ...(accent != null && accent.dvAccent !== '' ? { '--dv-accent': accent.dvAccent } : {}),
  } as CSSProperties
}
