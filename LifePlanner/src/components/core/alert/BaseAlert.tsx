import { X } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import {
  resolveBaseAlertClassNames,
  resolveBaseAlertDescription,
  resolveBaseAlertDismissAriaLabel,
  resolveBaseAlertRole,
} from '@/shared/utils/components/core/alert/baseAlertHelpers'
import type { BaseAlertProps } from '@/shared/types/app/components/core/alert/BaseAlertTypes'

export type {
  BaseAlertCanonicalTone,
  BaseAlertProps,
  BaseAlertTone,
} from '@/shared/types/app/components/core/alert/BaseAlertTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Inline page/form alert primitive (LifePlanner.html `.alert` / `.note`)
 * with tone tints, optional icon/title/actions, and dismiss control.
 */
export function BaseAlert({
  tone = 'info',
  icon,
  title,
  description,
  children,
  action,
  onDismiss,
  dismissAriaLabel,
  className,
}: BaseAlertProps) {
  const body = resolveBaseAlertDescription(children, description)
  const hasIcon = icon != null
  const dismissible = onDismiss != null
  const role = resolveBaseAlertRole(tone)

  return (
    <div
      role={role}
      className={resolveBaseAlertClassNames({
        tone,
        hasIcon,
        dismissible,
        className,
      })}
    >
      {hasIcon ? (
        <span className="base-alert__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}

      <div className="base-alert__body">
        {title != null && title !== '' ? (
          <span className="base-alert__title">{title}</span>
        ) : null}

        {body != null && body !== '' ? (
          <span className="base-alert__description">{body}</span>
        ) : null}

        {action != null ? (
          <div className="base-alert__actions">{action}</div>
        ) : null}
      </div>

      {dismissible ? (
        <BaseIconButton
          className="base-alert__dismiss"
          variant="ghost"
          size="sm"
          ariaLabel={resolveBaseAlertDismissAriaLabel(dismissAriaLabel)}
          onClick={onDismiss}
        >
          <X size={16} strokeWidth={2} aria-hidden="true" />
        </BaseIconButton>
      ) : null}
    </div>
  )
}
