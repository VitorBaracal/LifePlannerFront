import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutGrid } from 'lucide-react'
import {
  BaseDropdown,
  type BaseDropdownOption,
} from '@/components/core/dropdowns/BaseDropdown'
import {
  getModuleLucideIcon,
  MODULE_LIST,
  type ModuleSystemId,
} from '@/shared/enums/app/core/module/EnumModuleSystem'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'

type ModuleSwitcherProps = {
  readonly activeModuleId: ModuleSystemId
}

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Icon-trigger module switcher built on {@link BaseDropdown} for changing the active system module.
 */
export function ModuleSwitcher({ activeModuleId }: ModuleSwitcherProps) {
  const navigate = useNavigate()
  const localize = useLocalizedPath()
  const dictionary = useAppDictionary()

  const options = useMemo<BaseDropdownOption<ModuleSystemId>[]>(
    () =>
      MODULE_LIST.map((module) => {
        const Icon = getModuleLucideIcon(module.id)

        return {
          id: module.id,
          label: dictionary(module.shortLabel),
          icon: <Icon size={16} strokeWidth={2} aria-hidden="true" />,
        }
      }),
    [dictionary],
  )

  return (
    <BaseDropdown
      className="module-switcher"
      selectionMode="single"
      value={activeModuleId}
      options={options}
      triggerVariant="icon"
      triggerContent={<LayoutGrid aria-hidden="true" />}
      menuAlign="end"
      showOptionIcons
      searchable
      searchPlaceholder={dictionary(EnumAppDictionary.fnt.SWITCHER_SEARCH)}
      aria-label={dictionary(EnumAppDictionary.fnt.SWITCHER_ARIA)}
      onChange={(moduleId) => {
        const module = MODULE_LIST.find((entry) => entry.id === moduleId)

        if (!module || module.id === activeModuleId) {
          return
        }

        navigate(localize(module.basePath))
      }}
    />
  )
}
