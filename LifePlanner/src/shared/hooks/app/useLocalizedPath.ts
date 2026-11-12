import { useCallback } from 'react'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { localizePath } from '@/shared/utils/app/language/languagePathHelpers'

/**
 * Created at: 12/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Adds the current `lang` query to a page path.
 */
export function useLocalizedPath(): (path: string) => string {
  const language = useAppLanguage()

  return useCallback((path: string) => localizePath(language, path), [language])
}
