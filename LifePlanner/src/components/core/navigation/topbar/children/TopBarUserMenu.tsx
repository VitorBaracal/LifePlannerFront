import { ChevronDown } from 'lucide-react'
import type { ResponsePostAuthUserType } from '@/shared/types/api/modules/sys/auth/webServicePostAuth/types/ResponsePostAuthUserType'

type TopBarUserMenuProps = {
  readonly user: ResponsePostAuthUserType
}

/**
 * Returns the initials from a full name (up to 2 characters).
 */
function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: User avatar and name display in the top bar.
 */
export function TopBarUserMenu({ user }: TopBarUserMenuProps) {
  return (
    <button type="button" className="top-bar__user-menu" aria-label="User menu">
      <span className="top-bar__user-avatar" aria-hidden="true">
        {getInitials(user.name)}
      </span>
      <span className="top-bar__user-name">{user.name}</span>
      <ChevronDown
        className="top-bar__user-chevron"
        size={16}
        strokeWidth={2}
        aria-hidden="true"
      />
    </button>
  )
}
