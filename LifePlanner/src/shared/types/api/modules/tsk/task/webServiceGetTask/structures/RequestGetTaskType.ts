/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Query parameters for GET getTask.
 */
export type RequestGetTaskType = {
  readonly currentPage: number
  readonly recordsPerPage: number
  readonly filters?: Record<string, readonly string[]>
}
