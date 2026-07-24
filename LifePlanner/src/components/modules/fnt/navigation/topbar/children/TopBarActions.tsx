import { Bell } from 'lucide-react'
import { useAuth } from '@/app/providers/UseAuth'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { ProfileDropdown } from '@/components/modules/fnt/navigation/profile/dropdown/ProfileDropdown'
import { ModuleSwitcher } from '@/components/modules/fnt/navigation/topbar/module_switcher/ModuleSwitcher'
import type { ModuleSystemId } from '@/shared/enums/app/core/EnumModuleRegistry'

type TopBarActionsProps = {
  readonly activeModuleId: ModuleSystemId
}

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Right-side top bar actions — module switcher, notifications, and user menu.
 */
export function TopBarActions({ activeModuleId }: TopBarActionsProps) {
  const { session } = useAuth()

  return (
    <div className="top-bar__actions">
      <ModuleSwitcher activeModuleId={activeModuleId} />

      <BaseIconButton ariaLabel="Notifications">
        <Bell size={20} strokeWidth={2} aria-hidden="true" />
      </BaseIconButton>

      {session && <ProfileDropdown user={session.user} />}
    </div>
  )
}
