import { Menu } from 'lucide-react'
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
        <Menu size={20} strokeWidth={2} aria-hidden="true" />
      </BaseIconButton>
    </div>
  )
}
