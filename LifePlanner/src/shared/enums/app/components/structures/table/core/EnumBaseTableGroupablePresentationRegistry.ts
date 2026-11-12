import {
  EnumBaseTableFieldPresentation,
  type BaseTableFieldPresentation,
} from '@/shared/enums/app/components/structures/table/core/EnumBaseTableFieldRegistry'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Registry of table field presentations eligible for list grouping.
 */

export const EnumBaseTableGroupablePresentationRegistry: ReadonlySet<BaseTableFieldPresentation> =
  new Set([
    EnumBaseTableFieldPresentation.STATUS,
    EnumBaseTableFieldPresentation.PRIORITY,
  ])
