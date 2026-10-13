import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/app/providers/UseTheme'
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

  return (
    <BaseIconButton
      className="auth-theme-toggle"
      ariaLabel={isDark ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'}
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
