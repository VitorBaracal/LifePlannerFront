import { EnumAppDictionary, type AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Enum responsible for Customize Table settings menu item identifiers.
 */
export const EnumBaseTableSettingsMenuItem = {
  FIELDS: 'fields',
  SUBTASKS: 'subtasks',
  SET_DEFAULT_VIEW: 'setDefaultView',
  EXPORT: 'export',
} as const

export type EnumBaseTableSettingsMenuItemId =
  (typeof EnumBaseTableSettingsMenuItem)[keyof typeof EnumBaseTableSettingsMenuItem]

export type BaseTableSettingsMenuItemDefinition = {
  readonly id: EnumBaseTableSettingsMenuItemId
  readonly label: AppDictionaryId
}

/**
 * Static Customize Table menu entries for the settings drawer root panel.
 */
export const EnumBaseTableSettingsMenuRegistry: Record<
  EnumBaseTableSettingsMenuItemId,
  BaseTableSettingsMenuItemDefinition
> = {
  [EnumBaseTableSettingsMenuItem.FIELDS]: {
    id: EnumBaseTableSettingsMenuItem.FIELDS,
    label: EnumAppDictionary.structures.TABLE_FIELDS,
  },
  [EnumBaseTableSettingsMenuItem.SUBTASKS]: {
    id: EnumBaseTableSettingsMenuItem.SUBTASKS,
    label: EnumAppDictionary.structures.TABLE_SUBTASKS,
  },
  [EnumBaseTableSettingsMenuItem.SET_DEFAULT_VIEW]: {
    id: EnumBaseTableSettingsMenuItem.SET_DEFAULT_VIEW,
    label: EnumAppDictionary.structures.TABLE_SET_DEFAULT,
  },
  [EnumBaseTableSettingsMenuItem.EXPORT]: {
    id: EnumBaseTableSettingsMenuItem.EXPORT,
    label: EnumAppDictionary.structures.TABLE_EXPORT,
  },
}

/**
 * Ordered Customize Table menu list for stable UI rendering.
 */
export function getBaseTableSettingsMenuList(): readonly BaseTableSettingsMenuItemDefinition[] {
  return [
    EnumBaseTableSettingsMenuRegistry[EnumBaseTableSettingsMenuItem.FIELDS],
    EnumBaseTableSettingsMenuRegistry[EnumBaseTableSettingsMenuItem.SUBTASKS],
    EnumBaseTableSettingsMenuRegistry[EnumBaseTableSettingsMenuItem.SET_DEFAULT_VIEW],
    EnumBaseTableSettingsMenuRegistry[EnumBaseTableSettingsMenuItem.EXPORT],
  ]
}
