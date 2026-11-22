import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task row returned by POST postTask. Tags are not part of the write payload.
 */
export type ResponsePostTaskType = Omit<ResponseGetTaskRowType, 'tags'>
