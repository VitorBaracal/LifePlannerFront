/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Body for PUT putTask. Omitted fields stay unchanged. FINISHED is not accepted; use finishTask.
 */
export type RequestPutTaskType = {
  readonly id: number
  readonly title?: string
  readonly description?: string
  readonly status?: string
  readonly priority?: string
  readonly startDate?: string
  readonly dueDate?: string
}
