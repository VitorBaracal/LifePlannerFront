import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, LogOut, Moon, Sun } from 'lucide-react'
import { useAuth } from '@/app/providers/UseAuth'
import { useTheme } from '@/app/providers/UseTheme'
import { ToggleGroup } from '@/components/core/controls/ToggleGroup'
import { ProfileDropdownItem } from '@/components/modules/fnt/navigation/profile/dropdown/children/ProfileDropdownItem'
import { getProfileDropdownNavList } from '@/shared/enums/app/modules/fnt/EnumProfileDropdownRegistry'
import type { ResponsePostAuthUserType } from '@/shared/types/api/modules/sys/auth/webServicePostAuth/types/ResponsePostAuthUserType'
import { getProfileAvatarInitial } from '@/shared/utils/components/modules/fnt/navigation/profile/profileDropdownHelpers'

type ProfileDropdownProps = {
  readonly user: ResponsePostAuthUserType
}

const THEME_OPTIONS = [
  {
    id: 'light' as const,
    label: 'Light',
    icon: <Sun size={18} strokeWidth={2} />,
  },
  {
    id: 'dark' as const,
    label: 'Dark',
    icon: <Moon size={18} strokeWidth={2} />,
  },
]

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Custom top-bar profile menu with theme selection, center nav, and sign out.
 */
export function ProfileDropdown({ user }: ProfileDropdownProps) {
  const { logout } = useAuth()
  const { themeMode, resolvedTheme, setThemeMode } = useTheme()
  const menuId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const navItems = useMemo(() => getProfileDropdownNavList(), [])
  const avatarInitial = getProfileAvatarInitial(user.name)

  const selectedTheme: 'light' | 'dark' =
    themeMode === 'system' ? resolvedTheme : themeMode

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div
      ref={containerRef}
      className={[
        'profile-dropdown',
        isOpen ? 'profile-dropdown--open' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        className="profile-dropdown__trigger"
        aria-label="User menu"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="profile-dropdown__avatar" aria-hidden="true">
          {avatarInitial}
        </span>
        <span className="profile-dropdown__name profile-dropdown__name--trigger">
          {user.name}
        </span>
        <ChevronDown
          className="profile-dropdown__chevron"
          aria-hidden="true"
          size={16}
          strokeWidth={1.75}
        />
      </button>

      {isOpen ? (
        <div
          id={menuId}
          className="profile-dropdown__menu"
          role="menu"
          aria-label="User menu"
        >
          <div className="profile-dropdown__header">
            <span className="profile-dropdown__avatar" aria-hidden="true">
              {avatarInitial}
            </span>
            <div className="profile-dropdown__identity">
              <span className="profile-dropdown__name">{user.name}</span>
              <span className="profile-dropdown__email">{user.email}</span>
            </div>
          </div>

          <div className="profile-dropdown__divider" role="separator" />

          <div className="profile-dropdown__section">
            <ToggleGroup
              purpose="selection"
              options={THEME_OPTIONS}
              value={selectedTheme}
              onChange={setThemeMode}
              aria-label="Theme"
            />
          </div>

          <div className="profile-dropdown__divider" role="separator" />

          <div className="profile-dropdown__section">
            <ul className="profile-dropdown__list">
              {navItems.map((item) => {
                const Icon = item.icon

                if (item.navigable) {
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.to}
                        role="menuitem"
                        className="profile-dropdown__item"
                        onClick={() => setIsOpen(false)}
                      >
                        <span
                          className="profile-dropdown__item-icon"
                          aria-hidden="true"
                        >
                          <Icon size={18} strokeWidth={2} />
                        </span>
                        <span className="profile-dropdown__item-label">
                          {item.name}
                        </span>
                      </Link>
                    </li>
                  )
                }

                return (
                  <li key={item.id}>
                    <ProfileDropdownItem
                      label={item.name}
                      icon={Icon}
                      onClick={() => setIsOpen(false)}
                    />
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="profile-dropdown__divider" role="separator" />

          <div className="profile-dropdown__section">
            <ul className="profile-dropdown__list">
              <li>
                <ProfileDropdownItem
                  label="Log out"
                  icon={LogOut}
                  onClick={() => {
                    setIsOpen(false)
                    logout()
                  }}
                />
              </li>
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  )
}
