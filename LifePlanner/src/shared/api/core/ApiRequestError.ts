/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Error thrown when the API returns a failure envelope ({@code errors} populated in BaseResponse).
 */
export class ApiRequestError extends Error {

  public readonly code: string

  public constructor(code: string, message: string) {
    super(message)
    this.name = 'ApiRequestError'
    this.code = code
  }
}
