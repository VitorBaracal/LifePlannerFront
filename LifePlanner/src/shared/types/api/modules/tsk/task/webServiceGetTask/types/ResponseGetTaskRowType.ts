/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Single task row returned by GET getTask.
 */
export type ResponseGetTaskTagType = {
  readonly tag: number
  readonly name: string
  readonly color: string
}

export type ResponseGetTaskRowType = {
  readonly id: number
  readonly user: number
  readonly group: number | null
  readonly sprint: number
  readonly title: string
  readonly description: string | null
  readonly status: string
  readonly priority: string
  readonly startDate: string | null
  readonly dueDate: string | null
  readonly completedAt: string | null
  readonly tags: readonly ResponseGetTaskTagType[]
  readonly createdAt: string
  readonly updatedAt: string
}
