import type { CSSProperties } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { TopBar } from '@/components/core/navigation/topbar/core/TopBar'
import { getModuleDefinition, getSideBarComponent } from '@/shared/enums/app/core/EnumModuleRegistry'
import { resolveModuleFromPath } from '@/shared/utils/core/ResolveModuleFromPath'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Description: Authenticated app shell with top bar, module sidebar, and outlet.
 */
export function AuthenticatedLayout() {
  const { pathname } = useLocation()
  const activeModuleId = resolveModuleFromPath(pathname)
  const activeModule = getModuleDefinition(activeModuleId)
  const SideBarComponent = getSideBarComponent(activeModuleId)

  return (
    <div
      className="app-shell"
      data-module={activeModule.id}
      style={{ '--module-accent': activeModule.accentColor } as CSSProperties}
    >
      <TopBar activeModuleId={activeModuleId} />

      <div className="app-shell__body">
        <SideBarComponent />
        <main className="app-shell__content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
