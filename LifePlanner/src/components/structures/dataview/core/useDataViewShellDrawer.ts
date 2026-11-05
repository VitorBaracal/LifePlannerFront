import { useBaseDataView } from '@/components/structures/dataview/core/BaseDataViewContext'

/**
 * Created at: 18/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Drawer controls for panels rendered inside BaseDataView side drawer slots.
 */
export function useDataViewShellDrawer() {
  return useBaseDataView()
}
