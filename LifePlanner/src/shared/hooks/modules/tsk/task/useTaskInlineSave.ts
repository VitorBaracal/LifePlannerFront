import { useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { RequestPutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/RequestPutTaskType'
import type { ResponsePutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/ResponsePutTaskType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Saves one task property at a time from the detail page through putTask.
 */

export type TaskInlineSaveState = 'idle' | 'saving' | 'saved' | 'error'

/**
 * `save` sends only the changed field, reports the persisted row through `onSaved`, and resolves whether it worked.
 * FINISHED is not accepted by putTask; finishing goes through finishTask.
 * The API manager already shows the failure toast; the state only drives the panel note.
 */
export function useTaskInlineSave(onSaved: (task: ResponsePutTaskType) => void) {
  const [state, setState] = useState<TaskInlineSaveState>('idle')
  const [savingField, setSavingField] = useState<string | null>(null)

  async function save(field: string, request: RequestPutTaskType): Promise<boolean> {
    setSavingField(field)
    setState('saving')

    try {
      onSaved(await tskDispatcher.updateTask(request))
      setState('saved')
      return true
    } catch {
      setState('error')
      return false
    } finally {
      setSavingField(null)
    }
  }

  return { save, state, savingField }
}
