/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Query parameters for GET getSprint.
 */
export type RequestGetSprintType = {
  readonly currentPage: number
  readonly recordsPerPage: number
  readonly structure?: boolean
  readonly filters?: Record<string, readonly string[]>
}
