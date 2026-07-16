import { useLocation } from 'react-router-dom'
import { SideBarNav } from '@/components/core/navigation/sidebar/children/SideBarNav'
import { mapSideBarNavItems } from '@/shared/mappers/entities/navigation/MapSideBarNavItems'
import { getSideBarFooterNavList } from '@/shared/enums/navigation/EnumSideBarFooterRegistry'
import { resolveModuleFromPath } from '@/shared/navigation/ResolveModuleFromPath'

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Shared sidebar footer built from the footer registry (same shape as module nav).
 */
export function SideBarFooter() {
  const { pathname } = useLocation()
  const moduleId = resolveModuleFromPath(pathname)
  const items = mapSideBarNavItems(getSideBarFooterNavList(moduleId))

  return (
    <div className="side-bar__footer">
      <SideBarNav items={items} ariaLabel="Sidebar utilities" />
    </div>
  )
}
