import { useState, type InputHTMLAttributes } from 'react'
import { EyeIcon, EyeOffIcon } from '@/features/sys/login/LoginIcons'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 25/08/2026
 * Author: Cauã Tobias
 * Module: Sys
 * Description: Password input styled to match {@link BaseTextField}, with a show/hide toggle.
 */
export type PasswordFieldProps = {
  readonly label: string
  readonly name?: string
  readonly value?: string
  readonly placeholder?: string
  readonly autoComplete?: InputHTMLAttributes<HTMLInputElement>['autoComplete']
  readonly enterKeyHint?: InputHTMLAttributes<HTMLInputElement>['enterKeyHint']
  readonly required?: boolean
  readonly className?: string
  readonly onChange?: InputHTMLAttributes<HTMLInputElement>['onChange']
}

export function PasswordField({
  label,
  name,
  value,
  placeholder,
  autoComplete = 'current-password',
  enterKeyHint,
  required = false,
  className,
  onChange,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const dictionary = useAppDictionary()

  return (
    <div className={['base-text-field', 'password-field', className].filter(Boolean).join(' ')}>
      <label className="base-text-field__label">
        <span className="base-text-field__label-text">{label}</span>
        <span className="password-field__control">
          <input
            type={visible ? 'text' : 'password'}
            name={name}
            value={value}
            placeholder={placeholder}
            autoComplete={autoComplete}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint={enterKeyHint}
            required={required}
            onChange={onChange}
            className="base-text-field__input base-text-field__input--default"
          />
          <button
            type="button"
            className="password-field__toggle"
            onClick={() => setVisible((current) => !current)}
            aria-label={dictionary(visible ? EnumAppDictionary.usr.LOGIN_HIDE_PASSWORD : EnumAppDictionary.usr.LOGIN_SHOW_PASSWORD)}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </span>
      </label>
    </div>
  )
}
