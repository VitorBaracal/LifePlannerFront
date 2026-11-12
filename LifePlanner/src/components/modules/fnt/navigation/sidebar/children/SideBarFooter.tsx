import { useLocation } from 'react-router-dom'
import { SideBarNav } from '@/components/modules/fnt/navigation/sidebar/children/SideBarNav'
import { mapSideBarNavItems } from '@/shared/types/app/core/MapSideBarNavItems'
import { getSideBarFooterNavList } from '@/shared/enums/app/modules/fnt/EnumSideBarFooterRegistry'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { resolveModuleFromPath } from '@/shared/utils/core/ResolveModuleFromPath'

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Shared sidebar management nav (preferences, tags, trash).
 */
export function SideBarFooter() {
  const { pathname } = useLocation()
  const dictionary = useAppDictionary()
  const moduleId = resolveModuleFromPath(pathname)
  const items = mapSideBarNavItems(getSideBarFooterNavList(moduleId))

  return (
    <div className="side-bar__footer">
      <SideBarNav
        items={items}
        ariaLabel={dictionary(EnumAppDictionary.fnt.SIDEBAR_MANAGEMENT)}
        includeCollapseToggle
      />
    </div>
  )
}
