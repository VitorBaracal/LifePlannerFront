import { ChevronDown, Plus } from 'lucide-react'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewHeaderPrimaryActionProps } from '@/shared/types/app/components/structures/dataview/layout/BaseDataViewHeaderTypes'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Primary split call-to-action for BaseDataView header toolbar.
 */
export function BaseDataViewHeaderPrimaryAction({
  label,
  onClick,
  className,
}: BaseDataViewHeaderPrimaryActionProps) {
  const dictionary = useAppDictionary()

  return (
    <div className={joinClassNames('base-data-view-header-toolbar__split-cta', className)}>
      <button
        type="button"
        className="base-data-view-header-toolbar__split-cta-main"
        onClick={onClick}
      >
        <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
        <span>{label ?? dictionary(EnumAppDictionary.structures.DATAVIEW_NEW_ITEM)}</span>
      </button>
      <button
        type="button"
        className="base-data-view-header-toolbar__split-cta-menu"
        aria-label={`${label} options`}
        disabled
      >
        <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}
