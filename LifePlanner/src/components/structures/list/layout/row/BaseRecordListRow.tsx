import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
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
 * Description: One record-list row. The feature supplies the body. Activation and the menu stay here.
 */

export type BaseRecordListRowProps = {
  readonly activatable: boolean
  readonly showMenu: boolean
  readonly children: ReactNode
  readonly onActivate?: () => void
  readonly onOpenMenu: (point: BasePointerMenuPoint) => void
  readonly onToggleMenu: (point: BasePointerMenuPoint) => void
}

export function BaseRecordListRow({
  activatable,
  showMenu,
  children,
  onActivate,
  onOpenMenu,
  onToggleMenu,
}: BaseRecordListRowProps) {
  const dictionary = useAppDictionary()

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!activatable || (event.key !== 'Enter' && event.key !== ' ')) {
      return
    }
    event.preventDefault()
    onActivate?.()
  }

  return (
    <div
      className={joinClassNames(
        'base-record-list__row',
        activatable && 'base-record-list__row--activatable',
      )}
      role="listitem"
      tabIndex={activatable ? 0 : undefined}
      onClick={activatable ? onActivate : undefined}
      onKeyDown={handleKeyDown}
      onContextMenu={(event) => {
        if (!showMenu) {
          return
        }
        event.preventDefault()
        onOpenMenu({ x: event.clientX, y: event.clientY })
      }}
    >
      <div className="base-record-list__body">{children}</div>
      {showMenu ? (
        <BaseIconButton
          variant="ghost"
          size="sm"
          ariaLabel={dictionary(EnumAppDictionary.structures.LIST_ROW_ACTIONS)}
          className="base-record-list__menu"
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
