import { useNavigate } from 'react-router-dom'
import { ModuleIcon } from '@/components/shared/icons/ModuleIcon'
import { MODULE_LIST } from '@/shared/enums/app/navigation/EnumModuleRegistry'
import type { ModuleSystemId } from '@/shared/enums/app/navigation/EnumModuleSystem'
import type { ModuleSystemDefinition } from '@/shared/types/app/core/ModuleSystemDefinition'

type ModuleSwitcherDropdownProps = {
  readonly activeModuleId: ModuleSystemId
  readonly onClose: () => void
}

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Dropdown list of system modules for switching context.
 */
export function ModuleSwitcherDropdown({
  activeModuleId,
  onClose,
}: ModuleSwitcherDropdownProps) {
  const navigate = useNavigate()

  function handleSelect(module: ModuleSystemDefinition) {
    onClose()

    if (module.id === activeModuleId) {
      return
    }

    navigate(module.basePath)
  }

  return (
    <div className="module-switcher__dropdown" role="menu">
      <p className="module-switcher__dropdown-title">Modules</p>
      <ul className="module-switcher__list">
        {MODULE_LIST.map((module) => {
          const isActive = module.id === activeModuleId

          return (
            <li key={module.id}>
              <button
                type="button"
                role="menuitem"
                className={`module-switcher__item${isActive ? ' module-switcher__item--active' : ''}`}
                onClick={() => handleSelect(module)}
              >
                <ModuleIcon icon={module.icon} size="lg" />
                <span className="module-switcher__item-text">
                  <span className="module-switcher__item-label">
                    {module.label}
                  </span>
                  <span className="module-switcher__item-short">
                    {module.shortLabel}
                  </span>
                </span>
                {isActive && (
                  <svg
                    className="module-switcher__item-check"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
