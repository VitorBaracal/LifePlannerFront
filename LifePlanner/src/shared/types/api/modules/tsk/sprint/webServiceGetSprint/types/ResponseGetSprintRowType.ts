/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Single sprint row returned by GET getSprint.
 */
export type ResponseGetSprintRowType = {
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
