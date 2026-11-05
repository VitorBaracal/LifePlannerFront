import type { BaseDataViewPresentation } from '@/shared/types/app/components/structures/dataview/BaseDataViewTypes'
import type { BaseDataViewCardGridProps } from '@/shared/types/app/components/structures/cards/BaseDataViewCardGridTypes'
import type { BaseTableProps } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'

/**
 * Created at: 20/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for resolving BaseDataView presentation components.
 */

export type BaseDataViewPresentationRendererProps<TRow> = {
  readonly presentation: BaseDataViewPresentation
  /** Props for the list grid when `presentation` is `list`. */
  readonly list?: BaseTableProps<TRow>
  /** Props for the card grid when `presentation` is `cards`. */
  readonly cards?: BaseDataViewCardGridProps<TRow>
}
