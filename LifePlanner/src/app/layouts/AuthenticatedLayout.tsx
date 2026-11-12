import type { CSSProperties } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SideBarCollapseProvider } from '@/app/providers/SideBarCollapseProvider'
import { TopBar } from '@/components/modules/fnt/navigation/topbar/core/TopBar'
import { getModuleDefinition, getSideBarComponent } from '@/shared/enums/app/core/module/EnumModuleSystem'
import { resolveModuleFromPath } from '@/shared/utils/core/ResolveModuleFromPath'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Description: Authenticated app shell with full-height module sidebar and top bar beside it.
 */
export function AuthenticatedLayout() {
  const { pathname } = useLocation()
  const activeModuleId = resolveModuleFromPath(pathname)
  const activeModule = getModuleDefinition(activeModuleId)
  const SideBarComponent = getSideBarComponent(activeModuleId)

  return (
    <SideBarCollapseProvider>
      <div
        className="app-shell"
        data-module={activeModule.id}
        style={{ '--module-accent': activeModule.accentColor } as CSSProperties}
      >
        <SideBarComponent />

        <div className="app-shell__main">
          <TopBar activeModuleId={activeModuleId} />
          <main className="app-shell__content">
            <Outlet />
          </main>
        </div>
      </div>
    </SideBarCollapseProvider>
  )
}
