import { useRef, type ReactNode } from 'react'
import { Pencil } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { useTskRowClick } from '@/shared/hooks/modules/tsk/inline/useTskRowClick'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Read value with a pencil beside it. The pencil swaps the value for the editor the parent passes.
 */

export type TskInlineEditProps = {
  readonly 'aria-label': string
  readonly editing: boolean
  readonly disabled?: boolean
  readonly isLoading?: boolean
  readonly children: ReactNode
  readonly editor: ReactNode
  readonly onEditStart: () => void
  readonly className?: string
}

export function TskInlineEdit({
  'aria-label': ariaLabel,
  editing,
  disabled = false,
  isLoading = false,
  children,
  editor,
  onEditStart,
  className,
}: TskInlineEditProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useTskRowClick(rootRef, onEditStart, !editing && !disabled && !isLoading)

  if (editing) {
    return <div className={joinClassNames('tsk-inline-edit', 'is-editing', className)}>{editor}</div>
  }

  return (
    <div ref={rootRef} className={joinClassNames('tsk-inline-edit', className)}>
      <div className="tsk-inline-edit__value">{children}</div>
      <BaseIconButton
        variant="ghost"
        size="sm"
        className="tsk-inline-edit__pencil"
        ariaLabel={ariaLabel}
        disabled={disabled}
        isLoading={isLoading}
        onClick={(event) => {
          event.stopPropagation()
          if (!disabled && !isLoading) {
            onEditStart()
          }
        }}
      >
        <Pencil size={14} strokeWidth={2} aria-hidden="true" />
      </BaseIconButton>
    </div>
  )
}
