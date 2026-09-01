import type { InputHTMLAttributes } from 'react'
import { Search } from 'lucide-react'
import { BaseTextField } from '@/components/core/inputs/BaseTextField'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Description: Bordered search input with leading icon, shared by shell and table toolbars.
 */

export type BaseSearchFieldProps = {
  readonly placeholder?: string
  readonly ariaLabel: string
  readonly value?: string
  readonly className?: string
  readonly disabled?: boolean
  readonly onChange?: InputHTMLAttributes<HTMLInputElement>['onChange']
}

/**
 * Joins CSS class names, skipping empty values.
 */
function joinClassNames(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(' ')
}

/**
 * Search field with icon wrapper used across app shell and shared widgets.
 */
export function BaseSearchField({
  placeholder,
  ariaLabel,
  value,
  className,
  disabled = false,
  onChange,
}: BaseSearchFieldProps) {
  return (
    <div className={joinClassNames('base-search-field', className)}>
      <Search
        className="base-search-field__icon"
        size={18}
        strokeWidth={2}
        aria-hidden="true"
      />
      <BaseTextField
        variant="plain"
        type="search"
        placeholder={placeholder}
        ariaLabel={ariaLabel}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className="base-search-field__input"
      />
    </div>
  )
}
