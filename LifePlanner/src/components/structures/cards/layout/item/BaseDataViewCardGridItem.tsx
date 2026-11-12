import type { MouseEvent, ReactNode } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { BasePointerMenuPoint } from '@/shared/utils/components/shared/menu/basePointerMenuHelpers'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: One cell of the card grid. The feature supplies the card. The menu stays here.
 */

export type BaseDataViewCardGridItemProps = {
  readonly showMenu: boolean
  readonly children: ReactNode
  readonly onOpenMenu: (point: BasePointerMenuPoint) => void
  readonly onToggleMenu: (point: BasePointerMenuPoint) => void
}

export function BaseDataViewCardGridItem({
  showMenu,
  children,
  onOpenMenu,
  onToggleMenu,
}: BaseDataViewCardGridItemProps) {
  const dictionary = useAppDictionary()

  return (
    <div
      className="base-data-view-card-grid__item"
      role="listitem"
      onContextMenu={(event) => {
        if (!showMenu) {
          return
        }
        event.preventDefault()
        onOpenMenu({ x: event.clientX, y: event.clientY })
      }}
    >
      <div className="base-data-view-card-grid__body">{children}</div>
      {showMenu ? (
        <BaseIconButton
          variant="ghost"
          size="sm"
          ariaLabel={dictionary(EnumAppDictionary.structures.CARDS_CARD_ACTIONS)}
          className="base-data-view-card-grid__menu"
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
