/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseSwitch} boolean toggle control.
 */

export type BaseSwitchProps = {
  readonly checked: boolean
  readonly onCheckedChange: (checked: boolean) => void
  readonly disabled?: boolean
  readonly className?: string
  readonly id?: string
  readonly 'aria-label'?: string
}
