import { useRef, type DragEvent, type MouseEvent, type ReactNode } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Event shell. The feature owns the label; drag and optional actions stay on the shell.
 */

export type BaseCalendarEventProps = {
  readonly draggable?: boolean
  readonly showMenu?: boolean
  readonly showMenuButton?: boolean
  readonly children: ReactNode
  readonly onDragStart?: (event: DragEvent<HTMLDivElement>) => void
  readonly onDragEnd?: () => void
  readonly onActivate?: () => void
  readonly onOpenMenu?: (point: { x: number; y: number }) => void
  readonly onToggleMenu?: (point: { x: number; y: number }) => void
}

export function BaseCalendarEvent({
  draggable = false,
  showMenu = false,
  showMenuButton = false,
  children,
  onDragStart,
  onDragEnd,
  onActivate,
  onOpenMenu,
  onToggleMenu,
}: BaseCalendarEventProps) {
  const dictionary = useAppDictionary()
  const rootRef = useRef<HTMLDivElement>(null)
  const dragPreviewRef = useRef<HTMLElement | null>(null)
  const didDragRef = useRef(false)

  const openFrom = (event: MouseEvent<HTMLElement>) => {
    onOpenMenu?.({ x: event.clientX, y: event.clientY })
  }

  function clearDragPreview() {
    dragPreviewRef.current?.remove()
    dragPreviewRef.current = null
    document.body.classList.remove('base-calendar--dragging')
    rootRef.current?.classList.remove('base-calendar__event--dragging')
  }

  return (
    <div
      ref={rootRef}
      className={joinClassNames(
        'base-calendar__event',
        onActivate != null && 'base-calendar__event--actionable',
      )}
      role={onActivate != null ? 'button' : undefined}
      tabIndex={onActivate != null ? 0 : undefined}
      draggable={draggable}
      onDragStart={(event) => {
        didDragRef.current = true
        const node = rootRef.current
        if (node != null) {
          node.classList.add('base-calendar__event--dragging')
          document.body.classList.add('base-calendar--dragging')

          const clone = node.cloneNode(true) as HTMLElement
          clone.classList.add('base-calendar__event--drag-preview')
          clone.classList.remove('base-calendar__event--dragging')
          clone.style.width = `${node.offsetWidth}px`
          clone.style.position = 'fixed'
          clone.style.top = '-1000px'
          clone.style.left = '-1000px'
          clone.style.pointerEvents = 'none'
          document.body.appendChild(clone)
          dragPreviewRef.current = clone

          const rect = node.getBoundingClientRect()
          event.dataTransfer.setDragImage(
            clone,
            Math.min(Math.max(event.clientX - rect.left, 8), rect.width - 8),
            Math.min(Math.max(event.clientY - rect.top, 8), rect.height - 8),
          )
        }

        event.dataTransfer.effectAllowed = 'move'
        onDragStart?.(event)
      }}
      onDragEnd={() => {
        clearDragPreview()
        onDragEnd?.()
      }}
      onClick={() => {
        if (didDragRef.current) {
          didDragRef.current = false
          return
        }
        onActivate?.()
      }}
      onKeyDown={(event) => {
        if (onActivate == null) {
          return
        }
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onActivate()
        }
      }}
      onContextMenu={(event) => {
        if (!showMenu) {
          return
        }
        event.preventDefault()
        openFrom(event)
      }}
    >
      <div className="base-calendar__event-body">{children}</div>
      {showMenu && showMenuButton ? (
        <BaseIconButton
          variant="ghost"
          size="sm"
          ariaLabel={dictionary(EnumAppDictionary.structures.CALENDAR_EVENT_ACTIONS)}
          className="base-calendar__menu"
          onClick={(event) => {
            event.stopPropagation()
            const rect = event.currentTarget.getBoundingClientRect()
            onToggleMenu?.({ x: rect.left, y: rect.bottom })
          }}
        >
          <MoreHorizontal size={14} strokeWidth={2} aria-hidden="true" />
        </BaseIconButton>
      ) : null}
    </div>
  )
}
