import type { CSSProperties } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { TopBar } from '@/components/core/navigation/topbar/core/TopBar'
import { getModuleDefinition } from '@/shared/navigation/ModuleRegistry'
import { resolveModuleFromPath } from '@/shared/navigation/ResolveModuleFromPath'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Description: Authenticated app shell with top bar and outlet for module pages.
 */
export function AuthenticatedLayout() {
  const { pathname } = useLocation()
  const activeModuleId = resolveModuleFromPath(pathname)
  const activeModule = getModuleDefinition(activeModuleId)

  return (
    <div
      className="app-shell"
      data-module={activeModule.id}
      style={{ '--module-accent': activeModule.accentColor } as CSSProperties}
    >
      <TopBar activeModuleId={activeModuleId} />

      <main className="app-shell__content">
        <Outlet />
      </main>
    </div>
  )
}
