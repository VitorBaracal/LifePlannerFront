import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/app/providers/UseTheme'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'

/**
 * Created at: 29/09/2026
 * Author: Cauã Tobias
 * Module: Sys
 * Description: Light/dark switch for the login screen. Writes through the shared
 * ThemeProvider, so the choice persists in localStorage and carries into the app.
 */
export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  const dictionary = useAppDictionary()

  return (
    <BaseIconButton
      className="auth-theme-toggle"
      ariaLabel={dictionary(isDark ? EnumAppDictionary.usr.LOGIN_THEME_LIGHT : EnumAppDictionary.usr.LOGIN_THEME_DARK)}
      onClick={toggleTheme}
    >
      {isDark ? (
        <Sun className="auth-theme-toggle__icon" size={18} strokeWidth={1.75} />
      ) : (
        <Moon className="auth-theme-toggle__icon" size={18} strokeWidth={1.75} />
      )}
    </BaseIconButton>
  )
}
