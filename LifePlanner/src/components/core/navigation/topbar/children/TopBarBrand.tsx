import { BaseIconButton } from '@/components/shared/buttons/BaseIconButton'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Brand area with hamburger menu button (visual only for now).
 */
export function TopBarBrand() {
  return (
    <div className="top-bar__brand">
      <BaseIconButton ariaLabel="Toggle sidebar" disabled>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </BaseIconButton>
    </div>
  )
}
