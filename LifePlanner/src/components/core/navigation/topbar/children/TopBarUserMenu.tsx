import type { ResponsePostAuthUserType } from '@/shared/mappers/types/modules/sys/auth/webServicePostAuth/types/ResponsePostAuthUserType'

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
      <svg
        className="top-bar__user-chevron"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
  )
}
