import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import { getTaskTableColumnList } from '@/shared/enums/app/modules/tsk/EnumTaskTableColumnRegistry'
import { buildTableColumnsFromDefinitions } from '@/shared/utils/components/structures/table/core/buildTableColumnsFromDefinitions'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Builds task table column definitions merged with base common column defaults.
 */
export function buildTaskTableColumns(): readonly BaseTableColumnDef<ResponseGetTaskRowType>[] {
  return buildTableColumnsFromDefinitions<ResponseGetTaskRowType>(
    getTaskTableColumnList(),
    { extendBaseColumns: false },
  )
}
