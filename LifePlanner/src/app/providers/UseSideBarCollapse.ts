import { useContext } from 'react'
import { SideBarCollapseContext } from '@/app/providers/SideBarCollapseContext'
import {
  EnumFrontException,
  formatFrontException,
} from '@/shared/enums/app/exceptions/EnumFrontException'

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: Hook that exposes sidebar collapse state from {@link SideBarCollapseContext}.
 */
export function useSideBarCollapse() {
  const context = useContext(SideBarCollapseContext)

  if (!context) {
    throw new Error(formatFrontException(EnumFrontException.FNT00000))
  }

  return context
}
