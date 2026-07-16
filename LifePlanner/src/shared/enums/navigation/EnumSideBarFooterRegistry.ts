import type { ModuleSystemId } from '@/shared/enums/navigation/EnumModuleSystem'
import type { SideBarNavDefinition } from '@/shared/mappers/entities/navigation/SideBarNavDefinition'

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Shared sidebar footer item identifiers (preferences, tags, trash).
 */
export const EnumSideBarFooterNav = {
  PREFERENCES: 'preferences',
  TAGS: 'tags',
  TRASH: 'trash',
} as const

export type SideBarFooterNavId =
  (typeof EnumSideBarFooterNav)[keyof typeof EnumSideBarFooterNav]

type SideBarFooterRegistryEntry = Omit<SideBarNavDefinition, 'navigate'> & {
  readonly resolveNavigate: (moduleId: ModuleSystemId) => string
}

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Registry of fixed sidebar footer entries (name, icon, navigate resolver).
 */
export const EnumSideBarFooterRegistry: Record<
  SideBarFooterNavId,
  SideBarFooterRegistryEntry
> = {
  [EnumSideBarFooterNav.PREFERENCES]: {
    id: EnumSideBarFooterNav.PREFERENCES,
    name: 'Preferências',
    icon: 'preferences',
    navigable: false,
    resolveNavigate: (moduleId) => `/preferences/${moduleId}`,
  },
  [EnumSideBarFooterNav.TAGS]: {
    id: EnumSideBarFooterNav.TAGS,
    name: 'Tags',
    icon: 'tag',
    navigable: false,
    resolveNavigate: () => '/tags',
  },
  [EnumSideBarFooterNav.TRASH]: {
    id: EnumSideBarFooterNav.TRASH,
    name: 'Lixeira',
    icon: 'trash',
    navigable: false,
    resolveNavigate: (moduleId) => `/${moduleId}/trash`,
  },
}

/**
 * Returns footer nav definitions resolved for the active module.
 */
export function getSideBarFooterNavList(
  moduleId: ModuleSystemId,
): readonly SideBarNavDefinition[] {
  return [
    EnumSideBarFooterRegistry[EnumSideBarFooterNav.PREFERENCES],
    EnumSideBarFooterRegistry[EnumSideBarFooterNav.TAGS],
    EnumSideBarFooterRegistry[EnumSideBarFooterNav.TRASH],
  ].map((entry) => ({
    id: entry.id,
    name: entry.name,
    icon: entry.icon,
    navigable: entry.navigable,
    navigate: entry.resolveNavigate(moduleId),
  }))
}
