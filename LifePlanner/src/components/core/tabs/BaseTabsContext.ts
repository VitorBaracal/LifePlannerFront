import { createContext, useContext } from 'react'
import type { BaseTabsContextValue } from '@/shared/types/app/components/core/tabs/BaseTabsTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Context linking {@link BaseTabs} selection and id prefix to nested
 * {@link BaseTabPanel} panels.
 */

export const BaseTabsContext = createContext<BaseTabsContextValue | null>(null)

/**
 * Returns the nearest {@link BaseTabs} context.
 * Throws when {@link BaseTabPanel} is used outside {@link BaseTabs}.
 */
export function useBaseTabsContext(): BaseTabsContextValue {
  const context = useContext(BaseTabsContext)

  if (context == null) {
    throw new Error('BaseTabPanel must be used within BaseTabs.')
  }

  return context
}
