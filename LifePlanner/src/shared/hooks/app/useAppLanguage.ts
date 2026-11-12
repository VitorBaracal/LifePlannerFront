import { useSearchParams } from 'react-router-dom'
import { DEFAULT_APP_LANGUAGE, type AppLanguage } from '@/shared/enums/app/core/language/EnumLanguage'
import { APP_LANGUAGE_QUERY, isAppLanguage } from '@/shared/utils/app/language/languagePathHelpers'

/**
 * Created at: 12/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Reads the language selected by the `lang` query. Falls back to English.
 */
export function useAppLanguage(): AppLanguage {
  const [params] = useSearchParams()
  const language = params.get(APP_LANGUAGE_QUERY)

  if (isAppLanguage(language)) {
    return language
  }

  return DEFAULT_APP_LANGUAGE
}
