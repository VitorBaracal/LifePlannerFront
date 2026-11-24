import { useState } from 'react'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import type { RequestPutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/RequestPutSprintType'
import type { ResponsePutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/ResponsePutSprintType'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Saves one sprint property at a time from the detail page through putSprint.
 */

export type SprintInlineSaveState = 'idle' | 'saving' | 'saved' | 'error'

/**
 * `save` sends only the changed field, reports the persisted row through `onSaved`, and resolves whether it worked.
 * The API manager already shows the failure toast; the state only drives the panel note.
 */
export function useSprintInlineSave(onSaved: (sprint: ResponsePutSprintType) => void) {
  const [state, setState] = useState<SprintInlineSaveState>('idle')
  const [savingField, setSavingField] = useState<string | null>(null)

  async function save(field: string, request: RequestPutSprintType): Promise<boolean> {
    setSavingField(field)
    setState('saving')

    try {
      onSaved(await tskDispatcher.updateSprint(request))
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
