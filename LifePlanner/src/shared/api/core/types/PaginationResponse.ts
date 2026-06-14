/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Pagination metadata returned by the API inside BaseResponse.
 */
export type PaginationResponse = {
  readonly totalRecords: number
  readonly recordsPerPage: number
  readonly currentPage: number
  readonly totalPages: number
}
