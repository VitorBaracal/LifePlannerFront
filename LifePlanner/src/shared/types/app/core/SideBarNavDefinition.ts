import type { AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'

/**
 * Created at: 14/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Definition of a module sidebar navigation entry (label, icon key, route).
 */
export type SideBarNavIconKey =
  | 'dashboard'
  | 'sprint'
  | 'list'
  | 'folder'
  | 'calendar'
  | 'tag'
  | 'target'
  | 'template'
  | 'wallet'
  | 'transfer'
  | 'card'
  | 'chart'
  | 'plane'
  | 'booking'
  | 'hotel'
  | 'doc'
  | 'pack'
  | 'preferences'
  | 'trash'

export type SideBarNavDefinition = {
  readonly id: string
  readonly name: AppDictionaryId
  readonly icon: SideBarNavIconKey
  readonly navigate: string
  readonly navigable: boolean
}
