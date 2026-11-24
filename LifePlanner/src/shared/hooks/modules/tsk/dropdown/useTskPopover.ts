import { useEffect, useRef, useState } from 'react'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Open state for a Tasks dropdown that closes on outside click and Escape.
 */

/**
 * Keeps a menu open until the pointer leaves the trigger and its menu, or Escape is pressed.
 * `panelRef` covers a menu rendered on the document, outside the trigger.
 */
export function useTskPopover() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node

      if (rootRef.current?.contains(target) || panelRef.current?.contains(target)) {
        return
      }

      setOpen(false)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return { open, setOpen, rootRef, panelRef }
}
