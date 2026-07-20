import { createContext } from 'react'
import type {
  ResolvedTheme,
  ThemeMode,
} from '@/shared/types/app/core/ThemeMode'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: React context contract for theme preference and resolved theme state.
 */
export type ThemeContextValue = {
  readonly themeMode: ThemeMode
  readonly resolvedTheme: ResolvedTheme
  readonly setThemeMode: (mode: ThemeMode) => void
  readonly toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
