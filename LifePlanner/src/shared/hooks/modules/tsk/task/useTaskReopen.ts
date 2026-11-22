import { useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import { EnumTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponsePutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/ResponsePutTaskType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Reopens a finished task through putTask and says so with a success toast.
 */

/**
 * `reopen` moves the task back to LAUNCHED. The API clears `completedAt` on that change.
 */
export function useTaskReopen(onReopened: (task: ResponsePutTaskType) => void) {
  const dictionary = useAppDictionary()
  const [reopening, setReopening] = useState(false)

  async function reopen(task: { readonly id: number; readonly title: string }) {
    setReopening(true)

    try {
      const updated = await tskDispatcher.updateTask({ id: task.id, status: EnumTaskStatus.LAUNCHED })
      onReopened(updated)
      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(EnumAppDictionary.tsk.TASK_REOPENED_TOAST),
        updated.title,
      )
    } catch {
      // The API manager already reports the failure.
    } finally {
      setReopening(false)
    }
  }

  return { reopen, reopening }
}
