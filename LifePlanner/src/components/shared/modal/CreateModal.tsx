import type { CSSProperties, FormEvent } from 'react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseModal } from '@/components/core/modal/BaseModal'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { CreateModalProps } from '@/shared/types/app/components/shared/modal/CreateModalTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Shared create-flow modal with predefined cancel and submit footer actions.
 */
export function CreateModal({
  accentColor,
  ariaLabel,
  open,
  submitting = false,
  submitDisabled = false,
  children,
  title,
  submitLabel,
  submittingLabel,
  cancelLabel,
  onClose,
  onSubmit,
  panelClassName,
  className,
}: CreateModalProps) {
  const dictionary = useAppDictionary()
  const panelStyle: CSSProperties | undefined = accentColor
    ? ({ '--module-accent': accentColor } as CSSProperties)
    : undefined
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (submitDisabled || submitting || !onSubmit) {
      return
    }

    await onSubmit()
  }

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      title={title}
      ariaLabel={ariaLabel}
      className={className}
      panelClassName={joinClassNames('create-modal', panelClassName)}
      panelStyle={panelStyle}
      footer={
        <>
          <BaseButton variant="secondary" type="button" onClick={onClose} disabled={submitting}>
            {cancelLabel ?? dictionary(EnumAppDictionary.core.CANCEL)}
          </BaseButton>
          <BaseButton
            variant="primary"
            type="submit"
            form="create-modal-form"
            disabled={submitDisabled || submitting || !onSubmit}
          >
            {submitting ? submittingLabel : submitLabel}
          </BaseButton>
        </>
      }
    >
      <form id="create-modal-form" className="create-modal__form" onSubmit={handleSubmit}>
        {children}
      </form>
    </BaseModal>
  )
}
