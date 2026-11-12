import { TopBarActions } from '@/components/modules/fnt/navigation/topbar/children/TopBarActions'
import { TopBarSearch } from '@/components/modules/fnt/navigation/topbar/children/TopBarSearch'
import type { ModuleSystemId } from '@/shared/enums/app/core/module/EnumModuleSystem'

type TopBarProps = {
  readonly activeModuleId: ModuleSystemId
}

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Full-width top navigation bar with search and user actions.
 */
export function TopBar({ activeModuleId }: TopBarProps) {
  return (
    <header className="top-bar">
      <TopBarSearch />
      <TopBarActions activeModuleId={activeModuleId} />
    </header>
  )
}
