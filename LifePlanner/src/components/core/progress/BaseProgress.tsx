import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseProgressAria,
  resolveBaseProgressClassNames,
  resolveBaseProgressFillStyle,
  resolveBaseProgressHasHeader,
} from '@/shared/utils/components/core/progress/baseProgressHelpers'
import type { BaseProgressProps } from '@/shared/types/app/components/core/progress/BaseProgressTypes'

export type {
  BaseProgressCanonicalTone,
  BaseProgressProps,
  BaseProgressSize,
  BaseProgressTone,
} from '@/shared/types/app/components/core/progress/BaseProgressTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Horizontal progress bar (LifePlanner.html `.progress`) with
 * determinate fill, indeterminate animation, semantic tones, and optional
 * label / value header (`.progress-row`).
 */
export function BaseProgress({
  size = 'md',
  tone = 'default',
  ariaLabel,
  max = 100,
  value,
  indeterminate = false,
  label,
  valueLabel,
  className,
}: BaseProgressProps) {
  const hasHeader = resolveBaseProgressHasHeader(label, valueLabel)
  const hasLabel = label != null && label !== ''
  const hasValueLabel = valueLabel != null && valueLabel !== ''

  const track = (
    <div
      className={resolveBaseProgressClassNames({
        tone,
        size,
        indeterminate,
        value,
        className: hasHeader ? undefined : className,
      })}
      {...resolveBaseProgressAria({
        value,
        max,
        indeterminate,
        label,
        ariaLabel,
      })}
    >
      <span
        className="base-progress__fill"
        style={resolveBaseProgressFillStyle({
          value,
          max,
          indeterminate,
        })}
      />
    </div>
  )

  if (!hasHeader) {
    return track
  }

  return (
    <div className={joinClassNames('base-progress-row', className)}>
      <div className="base-progress__header">
        {hasLabel ? (
          <span className="base-progress__label">{label}</span>
        ) : (
          <span className="base-progress__label" />
        )}
        {hasValueLabel ? (
          <span className="base-progress__value">{valueLabel}</span>
        ) : null}
      </div>
      {track}
    </div>
  )
}
