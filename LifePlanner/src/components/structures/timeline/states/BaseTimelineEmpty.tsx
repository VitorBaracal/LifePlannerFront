/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Empty copy for a timeline sequence. The sentence comes from the feature.
 */

export type BaseTimelineEmptyProps = {
  readonly message: string
}

export function BaseTimelineEmpty({ message }: BaseTimelineEmptyProps) {
  return <p className="base-timeline__empty">{message}</p>
}
