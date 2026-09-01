import { BaseTable } from '@/components/shared/table/core/BaseTable'
import type { BaseTableBodyProps } from '@/shared/types/app/components/shared/table/layout/body/BaseTableBodyTypes'

/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Body slot for data table screens — scrollable grid and column headers.
 */
export function BaseTableBody<TRow>(props: BaseTableBodyProps<TRow>) {
  return <BaseTable {...props} />
}
