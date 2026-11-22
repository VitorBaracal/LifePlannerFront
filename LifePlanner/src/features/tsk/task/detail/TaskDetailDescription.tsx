import { RecordDescription } from '@/components/shared/panel/RecordDescription'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task description card. The screen supplies the task sentences to {@link RecordDescription}.
 */

export type TaskDetailDescriptionProps = {
  readonly isLoading?: boolean
  readonly description: string | null
  readonly onSave: (description: string) => Promise<boolean>
}

export function TaskDetailDescription({ isLoading = false, description, onSave }: TaskDetailDescriptionProps) {
  const dictionary = useAppDictionary()
  const title = dictionary(EnumAppDictionary.tsk.TASK_DESCRIPTION)

  return (
    <RecordDescription
      isLoading={isLoading}
      title={title}
      value={description}
      emptyText={dictionary(EnumAppDictionary.tsk.TASK_DESCRIPTION_EMPTY)}
      addLabel={dictionary(EnumAppDictionary.tsk.TASK_DESCRIPTION_ADD)}
      placeholder={dictionary(EnumAppDictionary.tsk.TASK_DESCRIPTION_PLACEHOLDER)}
      editLabel={dictionary(EnumAppDictionary.tsk.TASK_EDIT_FIELD, { field: title.toLowerCase() })}
      cancelLabel={dictionary(EnumAppDictionary.core.CANCEL)}
      saveLabel={dictionary(EnumAppDictionary.tsk.SPRINT_SAVE)}
      onSave={onSave}
    />
  )
}
