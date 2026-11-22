/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Body for POST postTask. The sprint, title, and priority are required.
 */
export type RequestPostTaskType = {
  readonly sprint: number
  readonly title: string
  readonly description?: string
  readonly status?: string
  readonly priority: string
  readonly startDate?: string
  readonly dueDate?: string
}
