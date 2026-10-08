/**
 * Created at: 08/10/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Pure helpers for {@link ProfileDropdown} labels and avatar text.
 */

/**
 * Returns the first initial from the user's display name.
 */
export function getProfileAvatarInitial(name: string): string {
  const trimmed = name.trim()

  if (!trimmed) {
    return '?'
  }

  return trimmed.charAt(0).toUpperCase()
}
