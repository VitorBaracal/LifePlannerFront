import type {
  BaseTableActionsConfig,
  BaseTableRowAction,
  BaseTableRowActionContext,
} from '@/shared/types/app/components/structures/table/actions/BaseTableRowActionsTypes'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Helpers for resolving row action menu items on {@link BaseTable}.
 */

/**
 * Resolves the action items shown for a single table row.
 */
export function resolveBaseTableRowActions<TRow>(
  config: BaseTableActionsConfig<TRow>,
  context: BaseTableRowActionContext<TRow>,
): readonly BaseTableRowAction<TRow>[] {
  if (typeof config.items === 'function') {
    return config.items(context)
  }

  return config.items
}
