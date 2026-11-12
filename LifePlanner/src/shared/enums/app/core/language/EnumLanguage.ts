/**
 * Created at: 12/11/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Enum responsible for the languages the `lang` query may select.
 */

export const EnumLanguage = {
  EN: 'en',
  PT_BR: 'pt-br',
} as const

export type AppLanguage = (typeof EnumLanguage)[keyof typeof EnumLanguage]

/**
 * Default language when the URL has no supported `lang` query.
 */
export const DEFAULT_APP_LANGUAGE: AppLanguage = EnumLanguage.EN
