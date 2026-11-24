import { useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import { EnumSprintStatus } from '@/shared/enums/app/modules/tsk/EnumSprintStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponsePutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/ResponsePutSprintType'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Reopens a finished sprint through putSprint and says so with a success toast.
 */

/**
 * `reopen` moves the sprint back to LAUNCHED.
 */
export function useSprintReopen(onReopened: (sprint: ResponsePutSprintType) => void) {
  const dictionary = useAppDictionary()
  const [reopening, setReopening] = useState(false)

  async function reopen(sprint: { readonly id: number; readonly name: string }) {
    setReopening(true)

    try {
      const updated = await tskDispatcher.updateSprint({ id: sprint.id, status: EnumSprintStatus.LAUNCHED })
      onReopened(updated)
      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(EnumAppDictionary.tsk.SPRINT_REOPENED_TOAST),
        updated.name,
      )
    } catch {
      // The API manager already reports the failure.
    } finally {
      setReopening(false)
    }
  }

  return { reopen, reopening }
}
