import {
  DEFAULT_APP_LANGUAGE,
  EnumLanguage,
  type AppLanguage,
} from '@/shared/enums/app/core/language/EnumLanguage'

/**
 * Created at: 12/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Reads and writes the lowercase `lang` query on a page path.
 */

/** Query name that selects the dictionary. Always the last parameter. */
export const APP_LANGUAGE_QUERY = 'lang'

/**
 * True when `value` is exactly `en` or `pt-br`.
 */
export function isAppLanguage(value: string | null | undefined): value is AppLanguage {
  return value === EnumLanguage.EN || value === EnumLanguage.PT_BR
}

/**
 * Returns the lowercase language when `value` matches one, ignoring case.
 */
export function canonicalAppLanguage(value: string | null | undefined): AppLanguage | null {
  if (value == null) {
    return null
  }

  const match = (Object.values(EnumLanguage) as AppLanguage[]).find(
    (language) => language === value.toLowerCase(),
  )

  return match ?? null
}

/**
 * Drops a leading `/en` or `/pt-br` segment left by an older URL.
 */
export function stripAppLanguagePrefix(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean)
  const first = segments[0]

  if (canonicalAppLanguage(first) == null) {
    return pathname.startsWith('/') ? pathname : `/${pathname}`
  }

  const rest = segments.slice(1)
  return rest.length === 0 ? '/' : `/${rest.join('/')}`
}

/**
 * True when the pathname still starts with a supported language segment.
 */
export function pathnameHasLanguagePrefix(pathname: string): boolean {
  const first = pathname.split('/').filter(Boolean)[0]
  return canonicalAppLanguage(first) != null
}

/**
 * Sets `lang` on `path`, in lowercase, as the last query parameter.
 */
export function localizePath(language: AppLanguage, path: string): string {
  const hashIndex = path.indexOf('#')
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : ''
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path
  const queryIndex = withoutHash.indexOf('?')
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex + 1) : ''
  const pathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`
  const params = new URLSearchParams(query)

  params.delete(APP_LANGUAGE_QUERY)
  params.append(APP_LANGUAGE_QUERY, language)

  return `${normalized}?${params.toString()}${hash}`
}

/**
 * Page path plus a supported lowercase `lang`, keeping the other query values and the hash.
 * An older `/en` or `/pt-br` segment supplies the language only when `lang` is absent.
 */
export function resolveLanguageLocation(
  pathname: string,
  search: string,
  hash: string,
): string {
  const params = new URLSearchParams(search)
  const raw = params.get(APP_LANGUAGE_QUERY)
  const fromQuery = canonicalAppLanguage(raw)
  const fromPrefix = canonicalAppLanguage(pathname.split('/').filter(Boolean)[0])
  const language =
    raw == null ? (fromPrefix ?? DEFAULT_APP_LANGUAGE) : (fromQuery ?? DEFAULT_APP_LANGUAGE)
  const pagePath = stripAppLanguagePrefix(pathname)

  return localizePath(language, `${pagePath}${search}${hash}`)
}
