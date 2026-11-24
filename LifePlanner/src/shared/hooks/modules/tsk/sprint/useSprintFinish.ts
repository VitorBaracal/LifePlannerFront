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
 * Description: Finishes one sprint through putSprint and says so with a success toast.
 */

type FinishableSprint = {
  readonly id: number
  readonly name: string
  readonly status: string
}

/**
 * `finish` skips a sprint already finished and reports the persisted row through `onFinished`.
 */
export function useSprintFinish(onFinished: (sprint: ResponsePutSprintType) => void) {
  const dictionary = useAppDictionary()
  const [finishing, setFinishing] = useState(false)

  async function finish(sprint: FinishableSprint) {
    if (sprint.status === EnumSprintStatus.FINISHED) {
      return
    }

    setFinishing(true)

    try {
      const updated = await tskDispatcher.updateSprint({ id: sprint.id, status: EnumSprintStatus.FINISHED })
      onFinished(updated)
      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(EnumAppDictionary.tsk.SPRINT_FINISHED_TOAST),
        updated.name,
      )
    } catch {
      // The API manager already reports the failure.
    } finally {
      setFinishing(false)
    }
  }

  return { finish, finishing }
}
