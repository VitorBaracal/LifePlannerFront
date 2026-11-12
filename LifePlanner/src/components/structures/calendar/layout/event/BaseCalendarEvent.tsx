import type { DragEvent, MouseEvent, ReactNode } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Event shell. The feature owns the label; drag and the actions button stay on the shell.
 */

export type BaseCalendarEventProps = {
  readonly draggable?: boolean
  readonly showMenu?: boolean
  readonly children: ReactNode
  readonly onDragStart?: (event: DragEvent<HTMLDivElement>) => void
  readonly onDragEnd?: () => void
  readonly onOpenMenu?: (point: { x: number; y: number }) => void
  readonly onToggleMenu?: (point: { x: number; y: number }) => void
}

export function BaseCalendarEvent({
  draggable = false,
  showMenu = false,
  children,
  onDragStart,
  onDragEnd,
  onOpenMenu,
  onToggleMenu,
}: BaseCalendarEventProps) {
  const dictionary = useAppDictionary()
  const openFrom = (event: MouseEvent<HTMLElement>) => {
    onOpenMenu?.({ x: event.clientX, y: event.clientY })
  }

  return (
    <div
      className="base-calendar__event"
      draggable={draggable}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onContextMenu={(event) => {
        if (!showMenu) {
          return
        }
        event.preventDefault()
        openFrom(event)
      }}
    >
      <div className="base-calendar__event-body">{children}</div>
      {showMenu ? (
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
