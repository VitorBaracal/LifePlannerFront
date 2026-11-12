import type { ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the shared {@link CreateModal} create-flow dialog wrapper.
 */

export type CreateModalProps = {
  readonly accentColor?: string
  readonly ariaLabel?: string
  readonly open: boolean
  readonly submitting?: boolean
  readonly submitDisabled?: boolean
  readonly children: ReactNode
  readonly title: string
  readonly submitLabel: string
  readonly submittingLabel: string
  readonly cancelLabel?: string
  readonly onClose: () => void
  readonly onSubmit?: () => void | Promise<void>
  readonly panelClassName?: string
  readonly className?: string
}
