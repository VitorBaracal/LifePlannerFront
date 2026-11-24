import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useBaseDataView } from '@/components/structures/dataview/core/BaseDataViewContext'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  readBaseDataViewPopoverAccent,
  resolveBaseDataViewPopoverBox,
  resolveBaseDataViewPopoverStyle,
  type BaseDataViewPopoverAccent,
  type BaseDataViewPopoverBox,
} from '@/shared/utils/components/structures/dataview/baseDataViewToolPopoverHelpers'

/**
 * Created at: 23/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Floating panel anchored to a BaseDataView toolbar button. Filters and groups use it.
 */

type BaseDataViewToolPopoverProps = {
  readonly label: string
  readonly open: boolean
  readonly pressed?: boolean
  readonly icon: ReactNode
  readonly onToggle: () => void
  readonly children?: ReactNode
  readonly className?: string
}

/**
 * A click outside the panel closes it. The date picker and tooltips render on the document, so they stay open.
 */
function isOwnedFloatingLayer(target: EventTarget | null): boolean {
  return (
    target instanceof Element &&
    Boolean(target.closest('.base-datetime-field__panel, .base-tooltip__tip'))
  )
}

export function BaseDataViewToolPopover({
  label,
  open,
  pressed = false,
  icon,
  onToggle,
  children,
  className,
}: BaseDataViewToolPopoverProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState<BaseDataViewPopoverBox | null>(null)
  const [accent, setAccent] = useState<BaseDataViewPopoverAccent | null>(null)
  const { closeDrawer } = useBaseDataView()

  useLayoutEffect(() => {
    if (!open) {
      return
    }

    function placePanel() {
      const trigger = rootRef.current?.querySelector('button')
      const panel = panelRef.current

      if (!trigger || !panel) {
        return
      }

      setBox(
        resolveBaseDataViewPopoverBox(
          trigger.getBoundingClientRect(),
          panel.offsetWidth,
          window.innerWidth,
          window.innerHeight,
        ),
      )
      setAccent(readBaseDataViewPopoverAccent(trigger))
    }

    placePanel()
    const frame = window.requestAnimationFrame(placePanel)
    window.addEventListener('resize', placePanel)
    window.addEventListener('scroll', placePanel, true)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', placePanel)
      window.removeEventListener('scroll', placePanel, true)
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node

      if (
        rootRef.current?.contains(target) ||
        panelRef.current?.contains(target) ||
        isOwnedFloatingLayer(event.target)
      ) {
        return
      }

      closeDrawer()
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeDrawer()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [closeDrawer, open])

  return (
    <div className="base-data-view-popover" ref={rootRef}>
      <button
        type="button"
        className={joinClassNames(
          'base-data-view-header-toolbar__icon-tool',
          (open || pressed) && 'base-data-view-header-toolbar__icon-tool--active',
        )}
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-pressed={pressed}
        onClick={onToggle}
      >
        {icon}
      </button>
      {open
        ? createPortal(
            <div
              ref={panelRef}
              className={joinClassNames('base-data-view-popover__panel', className)}
              role="dialog"
              aria-label={label}
              style={resolveBaseDataViewPopoverStyle(box, accent)}
            >
              {children}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
