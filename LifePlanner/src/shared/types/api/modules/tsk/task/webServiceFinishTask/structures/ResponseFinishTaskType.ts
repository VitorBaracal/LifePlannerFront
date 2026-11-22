import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task row returned by POST finishTask, with the completion time set.
 */
export type ResponseFinishTaskType = Omit<ResponseGetTaskRowType, 'tags'>
