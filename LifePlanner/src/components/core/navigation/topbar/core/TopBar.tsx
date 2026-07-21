import { TopBarActions } from '@/components/core/navigation/topbar/children/TopBarActions'
import { TopBarBrand } from '@/components/core/navigation/topbar/children/TopBarBrand'
import { TopBarSearch } from '@/components/core/navigation/topbar/children/TopBarSearch'
import type { ModuleSystemId } from '@/shared/enums/app/core/EnumModuleRegistry'

type TopBarProps = {
  readonly activeModuleId: ModuleSystemId
}

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Full-width top navigation bar with brand, search, and user actions.
 */
export function TopBar({ activeModuleId }: TopBarProps) {
  return (
    <header className="top-bar">
      <div className="top-bar__left">
        <TopBarBrand />
      </div>

      <TopBarSearch />

      <TopBarActions activeModuleId={activeModuleId} />
    </header>
  )
}
