import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseTabsPanelDomId,
  resolveBaseTabsPanelHidden,
  resolveBaseTabsTabDomId,
} from '@/shared/utils/components/core/tabs/baseTabsHelpers'
import { useBaseTabsContext } from '@/components/core/tabs/BaseTabsContext'
import type { BaseTabPanelProps } from '@/shared/types/app/components/core/tabs/BaseTabsTypes'

export type { BaseTabPanelProps } from '@/shared/types/app/components/core/tabs/BaseTabsTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Tab panel linked to a {@link BaseTabs} tab by id (LifePlanner.html
 * `.tabpanel`). Hidden when inactive; exposes `role="tabpanel"` with
 * `aria-labelledby` pointing at the matching tab.
 */
export function BaseTabPanel({
  tabId,
  children,
  className,
}: BaseTabPanelProps) {
  const { value, idPrefix } = useBaseTabsContext()
  const isHidden = resolveBaseTabsPanelHidden(value, tabId)

  return (
    <div
      role="tabpanel"
      id={resolveBaseTabsPanelDomId(idPrefix, tabId)}
      aria-labelledby={resolveBaseTabsTabDomId(idPrefix, tabId)}
      hidden={isHidden}
      tabIndex={0}
      className={joinClassNames('base-tabs__panel', className)}
    >
      {children}
    </div>
  )
}
