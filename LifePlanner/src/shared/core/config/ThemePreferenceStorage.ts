import { THEME_STORAGE_KEY } from '@/shared/core/config/ThemeStorageKey'
import type {
  ResolvedTheme,
  ThemeMode,
} from '@/shared/types/app/core/ThemeMode'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Persists and restores the user's theme preference from localStorage.
 */

const VALID_MODES: readonly ThemeMode[] = ['light', 'dark', 'system']

/**
 * Resolves the effective theme from a preference mode and the system color scheme.
 */
export function resolveTheme(mode: ThemeMode): ResolvedTheme {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }

  return mode
}

/**
 * Applies the resolved theme to the document root element.
 */
export function applyResolvedTheme(resolvedTheme: ResolvedTheme): void {
  document.documentElement.dataset.theme = resolvedTheme
}

/**
 * Loads the stored theme preference. Falls back to {@code system} when missing or invalid.
 */
export function loadThemeMode(): ThemeMode {
  const stored = localStorage.getItem(THEME_STORAGE_KEY)

  if (stored && VALID_MODES.includes(stored as ThemeMode)) {
    return stored as ThemeMode
  }

  return 'light'
}

/**
 * Persists the user's theme preference.
 */
export function saveThemeMode(mode: ThemeMode): void {
  localStorage.setItem(THEME_STORAGE_KEY, mode)
}
