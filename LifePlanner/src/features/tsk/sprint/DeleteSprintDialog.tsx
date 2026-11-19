import { useEffect, useState } from 'react'
import { BaseAlert } from '@/components/core/alert/BaseAlert'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseModal } from '@/components/core/modal/BaseModal'
import { ApiRequestError } from '@/shared/api/core/manager/ApiRequestError'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 17/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Delete confirmation for one sprint. The page closes it after the call succeeds.
 */

export type DeleteSprintDialogProps = {
  readonly sprint: ResponseGetSprintRowType | null
  readonly onClose: () => void
  readonly onDeleted: (id: number) => void
}

export function DeleteSprintDialog({ sprint, onClose, onDeleted }: DeleteSprintDialogProps) {
  const dictionary = useAppDictionary()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setSubmitting(false)
    setError(null)
  }, [sprint?.id])

  async function handleDelete() {
    if (sprint == null || submitting) {
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      await tskDispatcher.deleteSprint({ id: sprint.id })
      setSubmitting(false)
      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(EnumAppDictionary.tsk.SPRINT_DELETED_TOAST),
        sprint.name,
      )
      onDeleted(sprint.id)
    } catch (caught) {
      setSubmitting(false)
      setError(
        caught instanceof ApiRequestError
          ? caught.message
          : dictionary(EnumAppDictionary.tsk.SPRINT_DELETE_FAILED),
      )
    }
  }

  return (
    <BaseModal
      open={sprint != null}
      title={dictionary(EnumAppDictionary.tsk.SPRINT_DELETE)}
      onClose={onClose}
      footer={
        <>
          <BaseButton variant="secondary" autoFocus disabled={submitting} onClick={onClose}>
            {dictionary(EnumAppDictionary.tsk.SPRINT_KEEP)}
          </BaseButton>
          <BaseButton variant="danger" isLoading={submitting} onClick={handleDelete}>
            {submitting
              ? dictionary(EnumAppDictionary.tsk.SPRINT_DELETING)
              : dictionary(EnumAppDictionary.tsk.SPRINT_DELETE)}
          </BaseButton>
        </>
      }
    >
      <p>
        {dictionary(EnumAppDictionary.tsk.SPRINT_DELETE_QUESTION, {
          name: sprint?.name ?? '',
        })}
      </p>
      {error ? <BaseAlert tone="error">{error}</BaseAlert> : null}
    </BaseModal>
  )
}
