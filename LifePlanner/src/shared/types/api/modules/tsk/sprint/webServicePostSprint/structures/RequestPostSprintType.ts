/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Body for POST postSprint. The server stores the new sprint as launched.
 */
export type RequestPostSprintType = {
  readonly name: string
  readonly description: string
  readonly priority: string
  readonly startDate?: string
  readonly dueDate?: string
}
