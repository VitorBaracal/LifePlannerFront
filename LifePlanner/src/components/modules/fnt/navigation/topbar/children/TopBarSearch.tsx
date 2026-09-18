import { BaseSearchField } from '@/components/core/inputs/BaseSearchField'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Global search input placeholder in the top bar.
 */
export function TopBarSearch() {
  return (
    <BaseSearchField
      className="top-bar__search"
      placeholder="Search tasks, projects, notes..."
      ariaLabel="Global search"
    />
  )
}
