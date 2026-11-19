/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint row returned by POST postSprint.
 */
export type ResponsePostSprintType = {
  readonly id: number
  readonly user: number
  readonly group: number | null
  readonly name: string
  readonly description: string
  readonly status: string
  readonly priority: string
  readonly startDate: string | null
  readonly dueDate: string | null
  readonly completedAt: string | null
  readonly createdAt: string
  readonly updatedAt: string
}
