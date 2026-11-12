import { Bell, Info } from 'lucide-react'
import { useAuth } from '@/app/providers/UseAuth'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { ProfileDropdown } from '@/components/modules/fnt/navigation/profile/dropdown/ProfileDropdown'
import { ModuleSwitcher } from '@/components/modules/fnt/navigation/topbar/module_switcher/ModuleSwitcher'
import type { ModuleSystemId } from '@/shared/enums/app/core/module/EnumModuleSystem'

type TopBarActionsProps = {
  readonly activeModuleId: ModuleSystemId
}

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Right-side top bar actions — module switcher, notifications, and profile menu.
 */
export function TopBarActions({ activeModuleId }: TopBarActionsProps) {
  const { session } = useAuth()

  return (
    <div className="top-bar__actions">
      <BaseIconButton ariaLabel="Information">
        <Info aria-hidden="true" />
      </BaseIconButton>

      <ModuleSwitcher activeModuleId={activeModuleId} />

      <BaseIconButton ariaLabel="Notifications">
        <Bell aria-hidden="true" />
      </BaseIconButton>

      {session ? (
        <>
          <div className="top-bar__actions-divider" role="presentation" />
          <ProfileDropdown user={session.user} />
        </>
      ) : null}
    </div>
  )
}
