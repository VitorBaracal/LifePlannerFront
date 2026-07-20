/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Module system identifiers. Mirror of backend domain modules.
 */

export const EnumModuleSystem = {
  TASKS: 'tasks',
  FINANCE: 'finance',
  TRAVEL: 'travel',
} as const

export type ModuleSystemId = (typeof EnumModuleSystem)[keyof typeof EnumModuleSystem]
