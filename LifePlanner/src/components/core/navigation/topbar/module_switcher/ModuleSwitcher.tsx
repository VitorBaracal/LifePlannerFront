import { useEffect, useRef, useState } from 'react'
import { ModuleSwitcherDropdown } from '@/components/core/navigation/topbar/module_switcher/ModuleSwitcherDropdown'
import { ModuleIcon } from '@/components/shared/icons/ModuleIcon'
import { getModuleDefinition } from '@/shared/enums/app/navigation/EnumModuleRegistry'
import type { ModuleSystemId } from '@/shared/enums/app/navigation/EnumModuleSystem'

type ModuleSwitcherProps = {
  readonly activeModuleId: ModuleSystemId
}

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Module switcher button with dropdown for changing the active system module.
 */
export function ModuleSwitcher({ activeModuleId }: ModuleSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const activeModule = getModuleDefinition(activeModuleId)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div className="module-switcher" ref={containerRef}>
      <button
        type="button"
        className="module-switcher__trigger"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <ModuleIcon icon={activeModule.icon} size="sm" />
        <span className="module-switcher__trigger-label">
          {activeModule.shortLabel}
        </span>
        <svg
          className={`module-switcher__trigger-chevron${isOpen ? ' module-switcher__trigger-chevron--open' : ''}`}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <ModuleSwitcherDropdown
          activeModuleId={activeModuleId}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
