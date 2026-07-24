/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Standardized error structure returned by the API inside BaseResponse when an operation fails.
 */
export type ErrorResponse = {
  readonly code: string
  readonly message: string
}
