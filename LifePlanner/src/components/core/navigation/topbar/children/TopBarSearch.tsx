import { Search } from 'lucide-react'
import { BaseTextField } from '@/components/shared/inputs/BaseTextField'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Global search input placeholder in the top bar.
 */
export function TopBarSearch() {
  return (
    <div className="top-bar__search">
      <Search
        className="top-bar__search-icon"
        size={18}
        strokeWidth={2}
        aria-hidden="true"
      />
      <BaseTextField
        variant="plain"
        type="search"
        placeholder="Search tasks, projects, notes..."
        ariaLabel="Global search"
      />
    </div>
  )
}
