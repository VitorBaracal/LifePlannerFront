import type { AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumAppDictionaryEnRegistry } from '@/shared/enums/app/core/dictionary/EnumAppDictionaryEnRegistry'
import { EnumAppDictionaryPtBrRegistry } from '@/shared/enums/app/core/dictionary/EnumAppDictionaryPtBrRegistry'
import { EnumLanguage, type AppLanguage } from '@/shared/enums/app/core/language/EnumLanguage'

/**
 * Created at: 12/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Resolves a dictionary key for the language selected by the URL.
 */

const APP_DICTIONARY_REGISTRIES: Record<AppLanguage, Record<AppDictionaryId, string>> = {
  [EnumLanguage.EN]: EnumAppDictionaryEnRegistry,
  [EnumLanguage.PT_BR]: EnumAppDictionaryPtBrRegistry,
}

/**
 * Returns the sentence for `id` in `language`. `{name}` placeholders take `values`.
 */
export function resolveAppDictionary(
  language: AppLanguage,
  id: AppDictionaryId,
  values?: Record<string, string>,
): string {
  const template = APP_DICTIONARY_REGISTRIES[language][id]

  if (values == null) {
    return template
  }

  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '')
}
