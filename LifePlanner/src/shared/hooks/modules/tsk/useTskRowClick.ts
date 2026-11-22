import { useEffect, useRef, type RefObject } from 'react'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Starts an inline edit when the properties row around `rootRef` is clicked, except the open menu.
 */

/**
 * Listens on the properties row. Clicks on the pencil button and on an open menu are left to those controls.
 */
export function useTskRowClick(
  rootRef: RefObject<HTMLElement | null>,
  onActivate: () => void,
  enabled: boolean,
) {
  const onActivateRef = useRef(onActivate)

  useEffect(() => {
    onActivateRef.current = onActivate
  })

  useEffect(() => {
    const root = rootRef.current
    const row = root?.closest('.record-properties-panel__row')

    if (root == null || !(row instanceof HTMLElement) || !enabled) {
      return
    }

    const field = root

    function handleClick(event: MouseEvent) {
      const target = event.target

      if (!(target instanceof Node)) {
        return
      }

      if (field.querySelector('.tsk-dropdown-menu')?.contains(target)) {
        return
      }

      if (target instanceof Element && target.closest('.tsk-inline-edit__pencil') != null) {
        return
      }

      onActivateRef.current()
    }

    row.addEventListener('click', handleClick)

    return () => row.removeEventListener('click', handleClick)
  }, [enabled, rootRef])
}
