import type { TextareaHTMLAttributes } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseTextArea} multi-line field control.
 */

export type BaseTextAreaSize = 'sm' | 'md' | 'lg'

export type BaseTextAreaProps = {
  readonly size?: BaseTextAreaSize
  readonly name?: string
  readonly ariaLabel?: string
  readonly autoComplete?: string
  readonly autoCapitalize?: string
  readonly autoCorrect?: string
  readonly spellCheck?: boolean
  readonly rows?: number
  readonly maxLength?: number
  readonly value?: string
  readonly disabled?: boolean
  readonly readOnly?: boolean
  readonly required?: boolean
  readonly showCount?: boolean
  readonly label?: string
  readonly hint?: string
  readonly error?: string
  readonly placeholder?: string
  readonly onChange?: TextareaHTMLAttributes<HTMLTextAreaElement>['onChange']
  readonly className?: string
}
