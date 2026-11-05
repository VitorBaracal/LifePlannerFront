/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseChoiceChips} single-select pill control.
 */

export type BaseChoiceChipOption<TId extends string = string> = {
  readonly id: TId
  readonly label: string
  /**
   * Maps to `base-choice-chips__chip--tone-*` for option accent styling when selected.
   * Option color — not the module accent — unless the tone deliberately points at it.
   */
  readonly tone?: string
}

export type BaseChoiceChipsProps<TId extends string = string> = {
  readonly label?: string
  readonly options: readonly BaseChoiceChipOption<TId>[]
  readonly value: TId | null
  readonly onChange: (value: TId) => void
  readonly className?: string
  readonly 'aria-label'?: string
}
