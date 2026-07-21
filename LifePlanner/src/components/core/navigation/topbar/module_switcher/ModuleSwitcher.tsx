import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutGrid } from 'lucide-react'
import {
  BaseDropdown,
  type BaseDropdownOption,
} from '@/components/shared/dropdowns/BaseDropdown'
import {
  getModuleLucideIcon,
  MODULE_LIST,
  type ModuleSystemId,
} from '@/shared/enums/app/core/EnumModuleRegistry'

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

  const options = useMemo<BaseDropdownOption<ModuleSystemId>[]>(
    () =>
      MODULE_LIST.map((module) => {
        const Icon = getModuleLucideIcon(module.id)

        return {
          id: module.id,
          label: module.shortLabel,
          icon: <Icon size={16} strokeWidth={2} aria-hidden="true" />,
        }
      }),
    [],
  )

  return (
    <BaseDropdown
      className="module-switcher"
      selectionMode="single"
      value={activeModuleId}
      options={options}
      triggerVariant="icon"
      triggerContent={<LayoutGrid size={20} strokeWidth={2} aria-hidden="true" />}
      menuAlign="end"
      showOptionIcons
      searchable
      searchPlaceholder="Search"
      aria-label="Switch module"
      onChange={(moduleId) => {
        const module = MODULE_LIST.find((entry) => entry.id === moduleId)

        if (!module || module.id === activeModuleId) {
          return
        }

        navigate(module.basePath)
      }}
    />
  )
}
