import type { PaginatedDataResponse } from '@/shared/api/core/structures/PaginatedDataResponse'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Description: Reads a paginated list web service page by page, up to a page cap.
 */

export type CollectedWebServicePages<TRow> = {
  readonly rows: readonly TRow[]
  readonly totalRecords: number
  readonly truncated: boolean
}

/**
 * Calls `fetchPage` from page 1 until the last page or `maxPages`. `truncated` is true when rows were left out.
 */
export async function collectWebServicePages<TRow>(
  fetchPage: (currentPage: number) => Promise<PaginatedDataResponse<readonly TRow[]>>,
  maxPages: number,
): Promise<CollectedWebServicePages<TRow>> {
  const rows: TRow[] = []
  let totalRecords = 0
  let totalPages = 1

  for (let page = 1; page <= Math.min(totalPages, maxPages); page += 1) {
    const result = await fetchPage(page)
    rows.push(...result.data)
    totalRecords = result.pagination.totalRecords
    totalPages = result.pagination.totalPages
  }

  return { rows, totalRecords, truncated: rows.length < totalRecords }
}
