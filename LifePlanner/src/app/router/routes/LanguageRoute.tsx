import { useEffect, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import {
  APP_LANGUAGE_QUERY,
  isAppLanguage,
  pathnameHasLanguagePrefix,
  resolveLanguageLocation,
} from '@/shared/utils/app/language/languagePathHelpers'

/**
 * Created at: 12/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Requires a lowercase `lang` query of `en` or `pt-br` and sets the document language.
 */

export type LanguageRouteProps = {
  readonly children: ReactNode
}

export function LanguageRoute({ children }: LanguageRouteProps) {
  const location = useLocation()
  const raw = new URLSearchParams(location.search).get(APP_LANGUAGE_QUERY)
  const exact = isAppLanguage(raw)
  const prefixed = pathnameHasLanguagePrefix(location.pathname)

  useEffect(() => {
    if (exact) {
      document.documentElement.lang = raw
    }
  }, [exact, raw])

  if (!exact || prefixed) {
    return (
      <Navigate
        to={resolveLanguageLocation(location.pathname, location.search, location.hash)}
        replace
      />
    )
  }

  return children
}
