import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { ThemeContext } from '@/app/providers/ThemeContext'
import {
  applyResolvedTheme,
  loadThemeMode,
  resolveTheme,
  saveThemeMode,
} from '@/shared/core/config/ThemePreferenceStorage'
import type {
  ResolvedTheme,
  ThemeMode,
} from '@/shared/types/app/core/ThemeMode'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Provides theme preference state, syncs with localStorage, and applies CSS variables via data-theme.
 */
type ThemeProviderProps = {
  readonly children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => loadThemeMode())
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    resolveTheme(loadThemeMode()),
  )

  const setThemeMode = useCallback((mode: ThemeMode) => {
    saveThemeMode(mode)
    setThemeModeState(mode)
    setResolvedTheme(resolveTheme(mode))
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeMode(resolvedTheme === 'dark' ? 'light' : 'dark')
  }, [resolvedTheme, setThemeMode])

  useEffect(() => {
    applyResolvedTheme(resolvedTheme)
  }, [resolvedTheme])

  useEffect(() => {
    if (themeMode !== 'system') {
      return
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = () => {
      setResolvedTheme(resolveTheme('system'))
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [themeMode])

  const value = useMemo(
    () => ({
      themeMode,
      resolvedTheme,
      setThemeMode,
      toggleTheme,
    }),
    [themeMode, resolvedTheme, setThemeMode, toggleTheme],
  )

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  )
}
