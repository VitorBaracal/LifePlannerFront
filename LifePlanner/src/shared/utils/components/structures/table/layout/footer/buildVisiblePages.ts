/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Builds the visible page number sequence for data table footer pagination.
 */

/**
 * Builds the visible page number sequence including ellipsis markers.
 */
export function buildVisiblePages(
  currentPage: number,
  totalPages: number,
): readonly (number | 'ellipsis')[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages = new Set<number>([1, totalPages, currentPage])

  if (currentPage > 1) {
    pages.add(currentPage - 1)
  }

  if (currentPage < totalPages) {
    pages.add(currentPage + 1)
  }

  const sortedPages = [...pages].sort((left, right) => left - right)
  const result: Array<number | 'ellipsis'> = []

  for (let index = 0; index < sortedPages.length; index += 1) {
    const page = sortedPages[index]
    const previousPage = sortedPages[index - 1]

    if (previousPage != null && page - previousPage > 1) {
      result.push('ellipsis')
    }

    result.push(page)
  }

  return result
}
