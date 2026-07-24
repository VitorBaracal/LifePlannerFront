import type { LucideIcon } from 'lucide-react'

type ProfileDropdownItemProps = {
  readonly label: string
  readonly icon: LucideIcon
  readonly onClick: () => void
}

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Single actionable row inside the profile dropdown menu.
 */
export function ProfileDropdownItem({
  label,
  icon: Icon,
  onClick,
}: ProfileDropdownItemProps) {
  return (
    <button
      type="button"
      role="menuitem"
      className="profile-dropdown__item"
      onClick={onClick}
    >
      <span className="profile-dropdown__item-icon" aria-hidden="true">
        <Icon size={18} strokeWidth={2} />
      </span>
      <span className="profile-dropdown__item-label">{label}</span>
    </button>
  )
}
