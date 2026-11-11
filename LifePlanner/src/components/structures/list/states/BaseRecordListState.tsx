/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Empty and loading copy for the record list. The empty sentence comes from the feature.
 */

export type BaseRecordListStateProps = {
  readonly 'aria-label': string
  readonly message: string
  readonly className?: string
}

export function BaseRecordListState({
  'aria-label': ariaLabel,
  message,
  className,
}: BaseRecordListStateProps) {
  return (
    <div className={className} role="status" aria-label={ariaLabel}>
      <p className="base-record-list__state">{message}</p>
    </div>
  )
}
