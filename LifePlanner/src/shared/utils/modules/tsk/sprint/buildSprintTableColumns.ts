import type { BaseTableColumnDef } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import { getSprintTableColumnList } from '@/shared/enums/app/modules/tsk/EnumSprintTableColumnRegistry'
import { buildTableColumnsFromDefinitions } from '@/shared/utils/components/structures/table/core/buildTableColumnsFromDefinitions'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Builds sprint table column definitions merged with base common column defaults.
 */
export function buildSprintTableColumns(): readonly BaseTableColumnDef<ResponseGetSprintRowType>[] {
  return buildTableColumnsFromDefinitions<ResponseGetSprintRowType>(
    getSprintTableColumnList(),
    { extendBaseColumns: false },
  )
}
