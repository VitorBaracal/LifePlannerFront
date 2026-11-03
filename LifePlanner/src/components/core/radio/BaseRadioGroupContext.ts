import { createContext, useContext } from 'react'
import type { BaseRadioGroupContextValue } from '@/shared/types/app/components/core/radio/BaseRadioGroupTypes'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Context linking {@link BaseRadioGroup} selection state to nested {@link BaseRadio} items.
 */

export const BaseRadioGroupContext = createContext<BaseRadioGroupContextValue | null>(null)

/**
 * Returns the nearest {@link BaseRadioGroup} context, or `null` when the radio is standalone.
 */
export function useBaseRadioGroupContext(): BaseRadioGroupContextValue | null {
  return useContext(BaseRadioGroupContext)
}
