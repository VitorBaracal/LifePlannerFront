import type { ReactNode } from 'react'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the shared {@link CreateModal} create-flow dialog wrapper.
 */

export type CreateModalProps = {
  readonly open: boolean
  readonly onClose: () => void
  readonly title: string
  readonly ariaLabel?: string
  readonly submitLabel: string
  readonly cancelLabel?: string
  readonly onSubmit?: () => void | Promise<void>
  readonly submitDisabled?: boolean
  readonly submitting?: boolean
  readonly children: ReactNode
  readonly accentColor?: string
  readonly className?: string
  readonly panelClassName?: string
}
