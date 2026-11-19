import { useId } from 'react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewBulkBarProps } from '@/shared/types/app/components/structures/dataview/layout/BaseDataViewBulkBarTypes'

/**
 * Created at: 19/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Selection bar for a DataView. The screen supplies the count sentence and the actions.
 */
export function BaseDataViewBulkBar({
  selectedCount,
  countLabel,
  actions,
  onClear,
  className,
}: BaseDataViewBulkBarProps) {
  const dictionary = useAppDictionary()
  const countId = useId()
  const clearLabel = dictionary(EnumAppDictionary.structures.DATAVIEW_CLEAR_SELECTION)

  if (selectedCount < 1) {
    return null
  }

  return (
    <div
      className={joinClassNames('base-data-view-bulk', className)}
      role="region"
      aria-labelledby={countId}
    >
      <span id={countId} className="base-data-view-bulk__count">{countLabel}</span>
      {actions.length > 0 ? <span className="base-data-view-bulk__divider" aria-hidden="true" /> : null}
      {actions.map((action) => (
        <BaseButton
          key={action.id}
          variant={action.danger ? 'danger-ghost' : 'ghost'}
          size="sm"
          disabled={action.disabled}
          onClick={action.onSelect}
        >
          {action.icon}
          {action.label}
        </BaseButton>
      ))}
      <BaseButton
        variant="ghost"
        size="sm"
        className="base-data-view-bulk__clear"
        onClick={onClear}
      >
        {clearLabel}
      </BaseButton>
    </div>
  )
}
