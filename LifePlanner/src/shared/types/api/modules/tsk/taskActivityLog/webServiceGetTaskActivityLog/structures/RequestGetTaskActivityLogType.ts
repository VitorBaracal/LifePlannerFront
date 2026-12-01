/**
 * Created at: 30/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Query parameters for GET getTaskActivityLog. `filters.task` is required.
 */
export type RequestGetTaskActivityLogType = {
  readonly currentPage: number
  readonly recordsPerPage: number
  readonly filters?: Record<string, readonly string[]>
}
