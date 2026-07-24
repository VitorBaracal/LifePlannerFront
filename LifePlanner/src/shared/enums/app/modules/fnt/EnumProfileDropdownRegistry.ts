import { CreditCard, HelpCircle, Settings, type LucideIcon } from 'lucide-react'

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Module: Fnt
 * Description: Profile dropdown center-nav item identifiers (icon, name, to).
 */
export const EnumProfileDropdownNav = {
  SETTINGS: 'settings',
  BILLING: 'billing',
  HELP_CENTER: 'help-center',
} as const

export type ProfileDropdownNavId =
  (typeof EnumProfileDropdownNav)[keyof typeof EnumProfileDropdownNav]

export type ProfileDropdownNavDefinition = {
  readonly id: ProfileDropdownNavId
  readonly name: string
  readonly icon: LucideIcon
  readonly to: string
  readonly navigable: boolean
}

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Module: Fnt
 * Description: Registry of profile dropdown center navigation entries.
 */
export const EnumProfileDropdownRegistry: Record<
  ProfileDropdownNavId,
  ProfileDropdownNavDefinition
> = {
  [EnumProfileDropdownNav.SETTINGS]: {
    id: EnumProfileDropdownNav.SETTINGS,
    name: 'Settings',
    icon: Settings,
    to: '/settings',
    navigable: false,
  },
  [EnumProfileDropdownNav.BILLING]: {
    id: EnumProfileDropdownNav.BILLING,
    name: 'Billing',
    icon: CreditCard,
    to: '/billing',
    navigable: false,
  },
  [EnumProfileDropdownNav.HELP_CENTER]: {
    id: EnumProfileDropdownNav.HELP_CENTER,
    name: 'Help center',
    icon: HelpCircle,
    to: '/help-center',
    navigable: false,
  },
}

/**
 * Returns the ordered center-nav list for the profile dropdown.
 */
export function getProfileDropdownNavList(): readonly ProfileDropdownNavDefinition[] {
  return [
    EnumProfileDropdownRegistry[EnumProfileDropdownNav.SETTINGS],
    EnumProfileDropdownRegistry[EnumProfileDropdownNav.BILLING],
    EnumProfileDropdownRegistry[EnumProfileDropdownNav.HELP_CENTER],
  ]
}
