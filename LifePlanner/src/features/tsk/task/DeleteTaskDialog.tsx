import { useEffect, useState } from 'react'
import { BaseAlert } from '@/components/core/alert/BaseAlert'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseModal } from '@/components/core/modal/BaseModal'
import { ApiRequestError } from '@/shared/api/core/manager/ApiRequestError'
import { tskDispatcher } from '@/shared/api/modules/tsk/dispatcher/TskDispatcher'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Delete confirmation for one task. The page closes it after the call succeeds.
 */

export type DeleteTaskDialogProps = {
  readonly task: ResponseGetTaskRowType | null
  readonly onClose: () => void
  readonly onDeleted: (id: number) => void
}

export function DeleteTaskDialog({ task, onClose, onDeleted }: DeleteTaskDialogProps) {
  const dictionary = useAppDictionary()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setSubmitting(false)
    setError(null)
  }, [task?.id])

  async function handleDelete() {
    if (task == null || submitting) {
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      await tskDispatcher.deleteTask({ id: task.id })
      setSubmitting(false)
      toastManager.showToast(
        EnumToastRegistry.Success,
        dictionary(EnumAppDictionary.tsk.TASK_DELETED_TOAST),
        task.title,
      )
      onDeleted(task.id)
    } catch (caught) {
      setSubmitting(false)
      setError(
        caught instanceof ApiRequestError
          ? caught.message
          : dictionary(EnumAppDictionary.tsk.TASK_DELETE_FAILED),
      )
    }
  }

  return (
    <BaseModal
      open={task != null}
      title={dictionary(EnumAppDictionary.tsk.TASK_DELETE_TITLE)}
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
          name: task?.title ?? '',
        })}
      </p>
      {error ? <BaseAlert tone="error">{error}</BaseAlert> : null}
    </BaseModal>
  )
}
