/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Builds URLSearchParams for paginated list web services with optional structure and filters.
 */

export type WebServiceListQueryParams = {
  readonly currentPage: number
  readonly recordsPerPage: number
  readonly structure?: boolean
  readonly filters?: Record<string, readonly string[]>
}

/**
 * Appends list query params. The page query key is `currentPage`.
 * Multi-value filters repeat the same query key per value.
 */
export function buildWebServiceListQueryParams(
  request: WebServiceListQueryParams,
): URLSearchParams {
  const params = new URLSearchParams({
    currentPage: String(request.currentPage),
    recordsPerPage: String(request.recordsPerPage),
  })

  if (request.structure) {
    params.set('structure', 'true')
  }

  if (request.filters) {
    for (const [fieldName, values] of Object.entries(request.filters)) {
      for (const value of values) {
        const trimmedValue = value.trim()

        if (trimmedValue) {
          params.append(fieldName, trimmedValue)
        }
      }
    }
  }

  return params
}
