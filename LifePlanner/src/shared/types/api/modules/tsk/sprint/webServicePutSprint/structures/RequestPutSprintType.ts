/**
 * Created at: 17/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Body for PUT putSprint. Omitted fields stay unchanged.
 */
export type RequestPutSprintType = {
  readonly id: number
  readonly name?: string
  readonly description?: string
  readonly status?: string
  readonly priority?: string
  readonly startDate?: string
  readonly dueDate?: string
}
