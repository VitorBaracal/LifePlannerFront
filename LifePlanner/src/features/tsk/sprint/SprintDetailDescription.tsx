import { RecordDescription } from '@/components/shared/panel/RecordDescription'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sprint description card. The screen supplies the sprint sentences to {@link RecordDescription}.
 */

export type SprintDetailDescriptionProps = {
  readonly isLoading?: boolean
  readonly description: string
  readonly onSave: (description: string) => Promise<boolean>
}

export function SprintDetailDescription({ isLoading = false, description, onSave }: SprintDetailDescriptionProps) {
  const dictionary = useAppDictionary()
  const title = dictionary(EnumAppDictionary.tsk.SPRINT_DESCRIPTION)

  return (
    <RecordDescription
      isLoading={isLoading}
      title={title}
      value={description === '' ? null : description}
      emptyText={dictionary(EnumAppDictionary.tsk.SPRINT_DESCRIPTION_EMPTY)}
      addLabel={dictionary(EnumAppDictionary.tsk.SPRINT_DESCRIPTION_ADD)}
      placeholder={dictionary(EnumAppDictionary.tsk.SPRINT_DESCRIPTION_PLACEHOLDER)}
      editLabel={dictionary(EnumAppDictionary.tsk.TASK_EDIT_FIELD, { field: title.toLowerCase() })}
      cancelLabel={dictionary(EnumAppDictionary.core.CANCEL)}
      saveLabel={dictionary(EnumAppDictionary.tsk.SPRINT_SAVE)}
      onSave={onSave}
    />
  )
}
