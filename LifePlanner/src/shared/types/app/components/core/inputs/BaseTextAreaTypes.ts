import type { TextareaHTMLAttributes } from 'react'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseTextArea} multi-line field control.
 */

/**
 * Padding density for {@link BaseTextArea}, aligned with {@link BaseTextField} sizes.
 */
export type BaseTextAreaSize = 'sm' | 'md' | 'lg'

export type BaseTextAreaProps = {
  readonly label?: string
  readonly ariaLabel?: string
  readonly className?: string
  readonly name?: string
  /** Controlled text value. */
  readonly value?: string
  readonly placeholder?: string
  readonly required?: boolean
  readonly disabled?: boolean
  readonly readOnly?: boolean
  /**
   * Visible row count for the native textarea.
   * Combined with CSS `min-height` (~92px) for multi-line chrome.
   */
  readonly rows?: number
  /** Padding density aligned with {@link BaseTextField} (~sm / md / lg). */
  readonly size?: BaseTextAreaSize
  readonly maxLength?: number
  /** When true and `maxLength` is set, shows a character count in the footer. */
  readonly showCount?: boolean
  /** Supporting text below the field; replaced by `error` when present. */
  readonly hint?: string
  readonly error?: string
  readonly autoComplete?: string
  readonly autoCapitalize?: string
  readonly autoCorrect?: string
  readonly spellCheck?: boolean
  readonly onChange?: TextareaHTMLAttributes<HTMLTextAreaElement>['onChange']
}
