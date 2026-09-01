import type { PaginationResponse } from '@/shared/api/core/structures/PaginationResponse'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Type definitions for the data table footer and its left/right sections.
 */

export const DEFAULT_BASE_TABLE_PAGE_SIZE = 50

export const DEFAULT_BASE_TABLE_PAGE_SIZE_OPTIONS = [
  25, 50, 100, 200, 300,
] as const

export type BaseTableFooterProps = {
  readonly pagination: PaginationResponse
  readonly pageSize?: number
  readonly pageSizeOptions?: readonly number[]
  readonly onPageChange: (page: number) => void
  readonly onPageSizeChange: (pageSize: number) => void
  readonly className?: string
}

export type BaseTableFooterRegistryProps = {
  readonly pagination: PaginationResponse
  readonly pageSize?: number
  readonly pageSizeOptions?: readonly number[]
  readonly onPageSizeChange: (pageSize: number) => void
  readonly className?: string
}

export type BaseTableFooterPaginationProps = {
  readonly pagination: PaginationResponse
  readonly onPageChange: (page: number) => void
  readonly className?: string
}
