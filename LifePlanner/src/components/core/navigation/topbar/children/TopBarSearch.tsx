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
      <svg
        className="top-bar__search-icon"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <BaseTextField
        variant="plain"
        type="search"
        placeholder="Search tasks, projects, notes..."
        ariaLabel="Global search"
      />
    </div>
  )
}
