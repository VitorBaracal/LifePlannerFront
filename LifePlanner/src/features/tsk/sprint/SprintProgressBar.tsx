import { BaseProgress } from '@/components/core/progress/BaseProgress'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import type { BaseProgressTone } from '@/shared/types/app/components/core/progress/BaseProgressTypes'
import type { SprintProgress } from '@/shared/utils/modules/tsk/sprint/resolveSprintProgress'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Process bar for a sprint. The value is finished tasks over the sprint total.
 */

export type SprintProgressBarProps = {
  readonly tone?: BaseProgressTone
  readonly progress: SprintProgress
}

export function SprintProgressBar({ tone, progress }: SprintProgressBarProps) {
  const dictionary = useAppDictionary()

  return (
    <BaseProgress
      className="sprint-progress"
      tone={tone ?? (progress.percent >= 100 ? 'success' : 'primary')}
      value={progress.percent}
      ariaLabel={dictionary(EnumAppDictionary.tsk.SPRINT_PROGRESS)}
      label={dictionary(EnumAppDictionary.tsk.SPRINT_PROGRESS_COUNT, {
        completed: String(progress.completed),
        total: String(progress.total),
      })}
      valueLabel={`${progress.percent}%`}
    />
  )
}
