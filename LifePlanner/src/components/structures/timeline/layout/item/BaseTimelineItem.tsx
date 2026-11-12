import type { MouseEvent, ReactNode } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BasePointerMenuPoint } from '@/shared/utils/components/shared/menu/basePointerMenuHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Timeline item shell. The feature supplies the body. Activation and the menu stay here.
 */

export type BaseTimelineItemProps = {
  readonly activatable: boolean
  readonly showMenu: boolean
  readonly children: ReactNode
  readonly onActivate?: () => void
  readonly onOpenMenu: (point: BasePointerMenuPoint) => void
  readonly onToggleMenu: (point: BasePointerMenuPoint) => void
  readonly className?: string
}

export function BaseTimelineItem({
  activatable,
  showMenu,
  children,
  onActivate,
  onOpenMenu,
  onToggleMenu,
  className,
}: BaseTimelineItemProps) {
  const dictionary = useAppDictionary()

  return (
    <div
      className={joinClassNames('base-timeline__record', activatable && 'base-timeline__record--activatable', className)}
      onClick={activatable ? onActivate : undefined}
      onKeyDown={
        activatable
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onActivate?.()
              }
            }
          : undefined
      }
      tabIndex={activatable ? 0 : undefined}
      onContextMenu={(event) => {
        if (!showMenu) {
          return
        }
        event.preventDefault()
        onOpenMenu({ x: event.clientX, y: event.clientY })
      }}
    >
      <div className="base-timeline__record-body">{children}</div>
      {showMenu ? (
        <BaseIconButton
          variant="ghost"
          size="sm"
          ariaLabel={dictionary(EnumAppDictionary.structures.TIMELINE_ITEM_ACTIONS)}
          className="base-timeline__menu"
          onClick={(event: MouseEvent<HTMLButtonElement>) => {
            event.stopPropagation()
            const rect = event.currentTarget.getBoundingClientRect()
            onToggleMenu({ x: rect.left, y: rect.bottom + 4 })
          }}
        >
          <MoreHorizontal size={16} strokeWidth={2} aria-hidden="true" />
        </BaseIconButton>
      ) : null}
    </div>
  )
}
