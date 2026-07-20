import type { ErrorResponse } from '@/shared/api/core/structures/ErrorResponse'
import type { PaginationResponse } from '@/shared/api/core/structures/PaginationResponse'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Base response envelope used by all LifePlanner API endpoints. Mirror of backend BaseResponse.
 */
export type BaseResponse<TData> = {
  readonly errors: ErrorResponse | null
  readonly pagination: PaginationResponse | null
  readonly data: TData | null
}
