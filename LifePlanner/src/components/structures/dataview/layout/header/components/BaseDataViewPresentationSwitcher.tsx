import type { ReactElement } from 'react'
import { CalendarDays, ChartColumn, Kanban, LayoutGrid, List, Milestone, Table2 } from 'lucide-react'
import { ToggleGroup } from '@/components/core/controls/ToggleGroup'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type { BaseDataViewPresentationSwitcherProps } from '@/shared/types/app/components/structures/dataview/layout/BaseDataViewHeaderTypes'
import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import { resolveBaseDataViewPresentationOptions } from '@/shared/utils/components/structures/dataview/layout/header/baseDataViewPresentationSwitcherHelpers'

const PRESENTATION_ICONS: Record<BaseDataViewPresentation, ReactElement> = {
  table: <Table2 size={16} aria-hidden="true" />,
  list: <List size={16} aria-hidden="true" />,
  cards: <LayoutGrid size={16} aria-hidden="true" />,
  kanban: <Kanban size={16} aria-hidden="true" />,
  calendar: <CalendarDays size={16} aria-hidden="true" />,
  timeline: <Milestone size={16} aria-hidden="true" />,
  chart: <ChartColumn size={16} aria-hidden="true" />,
}

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Presentation mode switcher for BaseDataView header toolbar.
 */
export function BaseDataViewPresentationSwitcher({
  value,
  presentations,
  onChange,
  className,
}: BaseDataViewPresentationSwitcherProps) {
  const dictionary = useAppDictionary()
  const options = resolveBaseDataViewPresentationOptions(presentations).map((option) => ({
    id: option.id,
    label: dictionary(option.label),
    icon: PRESENTATION_ICONS[option.id],
  }))

  return (
    <ToggleGroup
      className={joinClassNames('base-data-view-header-toolbar__presentation', className)}
      aria-label={dictionary(EnumAppDictionary.structures.DATAVIEW_PRESENTATION)}
      options={options}
      value={value}
      onChange={onChange}
    />
  )
}
