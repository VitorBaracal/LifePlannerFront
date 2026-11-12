import { useCallback } from 'react'
import type { AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { resolveAppDictionary } from '@/shared/utils/app/dictionary/resolveAppDictionary'

/**
 * Created at: 12/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Resolves a dictionary key with the language currently in the URL.
 */
export function useAppDictionary(): (
  id: AppDictionaryId,
  values?: Record<string, string>,
) => string {
  const language = useAppLanguage()

  return useCallback(
    (id: AppDictionaryId, values?: Record<string, string>) => resolveAppDictionary(language, id, values),
    [language],
  )
}
