import { createElement } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import type {
  BaseTableActionsConfig,
  BaseTableRowAction,
  BuildBaseTableCrudActionsOptions,
} from '@/shared/types/app/components/structures/table/actions/BaseTableRowActionsTypes'

/**
 * Created at: 21/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Builds default Edit/Delete row actions config for {@link BaseTable}.
 */

const DEFAULT_CRUD_ACTION_IDS = {
  edit: 'edit',
  delete: 'delete',
} as const

/**
 * Returns a {@link BaseTableActionsConfig} with standard Edit and Delete menu items.
 */
export function buildBaseTableCrudActions<TRow>(
  options: BuildBaseTableCrudActionsOptions<TRow>,
): BaseTableActionsConfig<TRow> {
  const {
    onEdit,
    onDelete,
    header,
    align,
    labels,
    showEdit = onEdit != null,
    showDelete = onDelete != null,
  } = options

  const items: BaseTableRowAction<TRow>[] = []

  if (showEdit && onEdit) {
    items.push({
      id: DEFAULT_CRUD_ACTION_IDS.edit,
      label: labels?.edit ?? 'Edit',
      icon: createElement(Pencil, { size: 16, strokeWidth: 2 }),
      onClick: onEdit,
    })
  }

  if (showDelete && onDelete) {
    items.push({
      id: DEFAULT_CRUD_ACTION_IDS.delete,
      label: labels?.delete ?? 'Delete',
      icon: createElement(Trash2, { size: 16, strokeWidth: 2 }),
      onClick: onDelete,
    })
  }

  return {
    header,
    align,
    items,
  }
}
