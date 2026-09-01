import type { PaginationResponse } from '@/shared/api/core/structures/PaginationResponse'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Description: Successful paginated payload extracted from {@link BaseResponse}.
 */
export type PaginatedDataResponse<TData> = {
  readonly data: TData
  readonly pagination: PaginationResponse
}
