import { Bell, Moon, Sun } from 'lucide-react'
import { useAuth } from '@/app/providers/UseAuth'
import { useTheme } from '@/app/providers/UseTheme'
import { BaseIconButton } from '@/components/shared/buttons/BaseIconButton'
import { TopBarUserMenu } from '@/components/core/navigation/topbar/children/TopBarUserMenu'
import { ModuleSwitcher } from '@/components/core/navigation/topbar/module_switcher/ModuleSwitcher'
import type { ModuleSystemId } from '@/shared/enums/app/core/EnumModuleRegistry'

type TopBarActionsProps = {
  readonly activeModuleId: ModuleSystemId
}

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Right-side top bar actions — module switcher, notifications, theme toggle, and user menu.
 */
export function TopBarActions({ activeModuleId }: TopBarActionsProps) {
  const { toggleTheme, resolvedTheme } = useTheme()
  const { session } = useAuth()

  return (
    <div className="top-bar__actions">
      <ModuleSwitcher activeModuleId={activeModuleId} />

      <BaseIconButton ariaLabel="Notifications">
        <Bell size={20} strokeWidth={2} aria-hidden="true" />
      </BaseIconButton>

      <BaseIconButton
        ariaLabel={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
        onClick={toggleTheme}
      >
        {resolvedTheme === 'dark' ? (
          <Sun size={20} strokeWidth={2} aria-hidden="true" />
        ) : (
          <Moon size={20} strokeWidth={2} aria-hidden="true" />
        )}
      </BaseIconButton>

      {session && <TopBarUserMenu user={session.user} />}
    </div>
  )
}
