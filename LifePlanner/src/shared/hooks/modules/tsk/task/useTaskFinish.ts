import { useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import { EnumTaskStatus } from '@/shared/enums/app/modules/tsk/EnumTaskStatus'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseFinishTaskType } from '@/shared/types/api/modules/tsk/task/webServiceFinishTask/structures/ResponseFinishTaskType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Finishes one or more tasks through finishTask and says so with a success toast.
 */

type FinishableTask = {
  readonly id: number
  readonly title: string
  readonly status: string
}

/**
 * `finish` skips tasks already finished and reports each persisted row through `onFinished`.
 * It resolves with the ids that were finished, also when a later call fails.
 */
export function useTaskFinish(onFinished: (task: ResponseFinishTaskType) => void) {
  const dictionary = useAppDictionary()
  const [finishing, setFinishing] = useState(false)

  async function finish(tasks: readonly FinishableTask[]): Promise<readonly number[]> {
    const pending = tasks.filter((task) => task.status !== EnumTaskStatus.FINISHED)
    const finished: ResponseFinishTaskType[] = []

    if (pending.length === 0) {
      return []
    }

    setFinishing(true)

    try {
      for (const task of pending) {
        const updated = await tskDispatcher.finishTask({ id: task.id })
        finished.push(updated)
        onFinished(updated)
      }

      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(
          finished.length === 1
            ? EnumAppDictionary.tsk.TASK_FINISHED_TOAST
            : EnumAppDictionary.tsk.TASK_BULK_FINISHED_TOAST,
        ),
        finished.length === 1 ? finished[0].title : String(finished.length),
      )
    } catch {
      // The API manager already reports the failure; keep what was finished.
    } finally {
      setFinishing(false)
    }

    return finished.map((task) => task.id)
  }

  return { finish, finishing }
}
