import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Check, ChevronDown, Search } from 'lucide-react'
import { BaseTextField } from '@/components/core/inputs/BaseTextField'

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: Reusable dropdown with configurable trigger, single or multiple selection, and optional search.
 */

export type BaseDropdownSelectionMode = 'single' | 'multiple'

export type BaseDropdownTriggerMode = 'select' | 'fixed'

export type BaseDropdownOptionPresentation = 'button' | 'checkbox'

export type BaseDropdownTrigger = {
  readonly label?: string
  readonly icon?: ReactNode
}

export type BaseDropdownOption<TId extends string = string> = {
  readonly id: TId
  readonly label: string
  readonly icon?: ReactNode
}

type BaseDropdownCommonProps<TId extends string> = {
  readonly options: readonly BaseDropdownOption<TId>[]
  readonly trigger?: BaseDropdownTrigger
  readonly triggerMode?: BaseDropdownTriggerMode
  readonly optionPresentation?: BaseDropdownOptionPresentation
  readonly minSelection?: number
  readonly showOptionIcons?: boolean
  /** @deprecated Prefer {@link BaseDropdownTrigger.icon} on the trigger prop. */
  readonly showTriggerIcon?: boolean
  readonly triggerVariant?: 'default' | 'icon'
  /** @deprecated Prefer {@link BaseDropdownTrigger.icon} with triggerVariant="icon". */
  readonly triggerContent?: ReactNode
  readonly menuAlign?: 'start' | 'center' | 'end'
  readonly menuPlacement?: 'bottom' | 'top'
  readonly searchable?: boolean
  readonly searchPlaceholder?: string
  readonly placeholder?: string
  readonly disabled?: boolean
  readonly matchTriggerWidth?: boolean
  readonly className?: string
  readonly 'aria-label'?: string
}

type BaseDropdownSingleProps<TId extends string> = BaseDropdownCommonProps<TId> & {
  readonly selectionMode?: 'single'
  readonly value: TId | null
  readonly onChange: (value: TId) => void
}

type BaseDropdownMultipleProps<TId extends string> = BaseDropdownCommonProps<TId> & {
  readonly selectionMode: 'multiple'
  readonly value: readonly TId[]
  readonly onChange: (value: readonly TId[]) => void
}

export type BaseDropdownProps<TId extends string = string> =
  | BaseDropdownSingleProps<TId>
  | BaseDropdownMultipleProps<TId>

/**
 * Joins CSS class names, skipping empty values.
 */
function joinClassNames(...classNames: Array<string | undefined | false>): string {
  return classNames.filter(Boolean).join(' ')
}

function getSelectedIds<TId extends string>(
  props: BaseDropdownProps<TId>,
): ReadonlySet<TId> {
  if (props.selectionMode === 'multiple') {
    return new Set(props.value)
  }

  return props.value == null ? new Set() : new Set([props.value])
}

function resolveTriggerLabel<TId extends string>(
  props: BaseDropdownProps<TId>,
  selectedOptions: readonly BaseDropdownOption<TId>[],
  placeholder: string,
): string {
  if (props.triggerMode === 'fixed') {
    return props.trigger?.label ?? placeholder
  }

  if (props.selectionMode === 'multiple') {
    return selectedOptions.length > 0
      ? selectedOptions.map((option) => option.label).join(', ')
      : placeholder
  }

  return selectedOptions[0]?.label ?? placeholder
}

function resolveTriggerIcon<TId extends string>(
  props: BaseDropdownProps<TId>,
  selectedOptions: readonly BaseDropdownOption<TId>[],
): ReactNode | undefined {
  if (props.trigger?.icon) {
    return props.trigger.icon
  }

  if (props.showTriggerIcon === false) {
    return undefined
  }

  return selectedOptions[0]?.icon
}

/**
 * Shared dropdown abstraction for single and multiple selection menus.
 */
export function BaseDropdown<TId extends string>(props: BaseDropdownProps<TId>) {
  const {
    options,
    triggerMode = 'select',
    optionPresentation = 'button',
    minSelection = 1,
    showOptionIcons = true,
    showTriggerIcon = true,
    triggerVariant = 'default',
    triggerContent,
    menuAlign = 'center',
    menuPlacement = 'bottom',
    searchable = false,
    searchPlaceholder = 'Search',
    placeholder = 'Select',
    disabled = false,
    matchTriggerWidth = false,
    className,
    'aria-label': ariaLabel,
  } = props

  const listId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const selectedIds = useMemo(() => getSelectedIds(props), [props])

  const selectedOptions = useMemo(
    () => options.filter((option) => selectedIds.has(option.id)),
    [options, selectedIds],
  )

  const filteredOptions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    if (!query) {
      return options
    }

    return options.filter((option) =>
      option.label.toLowerCase().includes(query),
    )
  }, [options, searchQuery])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
        setSearchQuery('')
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        setSearchQuery('')
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  function handleToggle() {
    if (disabled) {
      return
    }

    setIsOpen((open) => {
      const next = !open

      if (!next) {
        setSearchQuery('')
      }

      return next
    })
  }

  function handleSelect(optionId: TId) {
    if (props.selectionMode === 'multiple') {
      const isSelected = props.value.includes(optionId)

      if (isSelected && props.value.length <= minSelection) {
        return
      }

      const next = isSelected
        ? props.value.filter((id) => id !== optionId)
        : [...props.value, optionId]

      props.onChange(next)
      return
    }

    props.onChange(optionId)
    setIsOpen(false)
    setSearchQuery('')
  }

  const triggerIcon = resolveTriggerIcon(
    { ...props, showTriggerIcon },
    selectedOptions,
  )
  const triggerLabel = resolveTriggerLabel(props, selectedOptions, placeholder)
  const isIconTrigger = triggerVariant === 'icon'
  const isCheckboxMenu = optionPresentation === 'checkbox'
  const isPlaceholderLabel =
    triggerMode !== 'fixed' &&
    props.selectionMode !== 'multiple' &&
    selectedOptions.length === 0
  const hasVisibleTriggerLabel =
    triggerMode === 'fixed' ? Boolean(props.trigger?.label) : true

  return (
    <div
      className={joinClassNames(
        'base-dropdown',
        isOpen && 'base-dropdown--open',
        isIconTrigger && 'base-dropdown--icon-trigger',
        isCheckboxMenu && 'base-dropdown--checkbox-menu',
        matchTriggerWidth && 'base-dropdown--match-trigger-width',
        className,
      )}
      ref={containerRef}
    >
      <button
        type="button"
        className={joinClassNames(
          'base-dropdown__trigger',
          isIconTrigger && 'base-dropdown__trigger--icon',
        )}
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listId}
        aria-label={
          isIconTrigger || !hasVisibleTriggerLabel ? ariaLabel : undefined
        }
      >
        {isIconTrigger ? (
          triggerContent ?? props.trigger?.icon
        ) : (
          <>
            {triggerIcon ? (
              <span className="base-dropdown__trigger-icon">{triggerIcon}</span>
            ) : null}
            {hasVisibleTriggerLabel ? (
              <span
                className={joinClassNames(
                  'base-dropdown__trigger-label',
                  isPlaceholderLabel && 'base-dropdown__trigger-label--placeholder',
                )}
              >
                {triggerLabel}
              </span>
            ) : null}
            <ChevronDown
              className={joinClassNames(
                'base-dropdown__trigger-chevron',
                isOpen && 'base-dropdown__trigger-chevron--open',
              )}
              size={16}
              strokeWidth={2}
              aria-hidden="true"
            />
          </>
        )}
      </button>

      {isOpen ? (
        <div
          className={joinClassNames(
            'base-dropdown__menu',
            `base-dropdown__menu--align-${menuAlign}`,
            `base-dropdown__menu--placement-${menuPlacement}`,
          )}
          role="presentation"
        >
          {searchable ? (
            <div className="base-dropdown__search">
              <Search
                className="base-dropdown__search-icon"
                size={16}
                strokeWidth={2}
                aria-hidden="true"
              />
              <BaseTextField
                variant="plain"
                ariaLabel={searchPlaceholder}
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="base-dropdown__search-field"
              />
            </div>
          ) : null}

          <ul
            id={listId}
            className="base-dropdown__list"
            role="listbox"
            aria-label={ariaLabel}
            aria-multiselectable={props.selectionMode === 'multiple'}
          >
            {filteredOptions.length === 0 ? (
              <li className="base-dropdown__empty">No results</li>
            ) : (
              filteredOptions.map((option) => {
                const isOptionSelected = selectedIds.has(option.id)
                const showIcon = showOptionIcons && option.icon

                if (isCheckboxMenu) {
                  return (
                    <li key={option.id} role="presentation">
                      <label
                        className={joinClassNames(
                          'base-dropdown__option',
                          'base-dropdown__option--checkbox',
                        )}
                      >
                        <input
                          type="checkbox"
                          className="base-dropdown__checkbox"
                          checked={isOptionSelected}
                          onChange={() => handleSelect(option.id)}
                        />
                        <span className="base-dropdown__option-label">
                          {option.label}
                        </span>
                      </label>
                    </li>
                  )
                }

                return (
                  <li key={option.id} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={isOptionSelected}
                      data-selected={isOptionSelected ? 'true' : 'false'}
                      className={joinClassNames(
                        'base-dropdown__option',
                        isOptionSelected && 'base-dropdown__option--selected',
                      )}
                      onClick={() => handleSelect(option.id)}
                    >
                      {showIcon ? (
                        <span className="base-dropdown__option-icon">
                          {option.icon}
                        </span>
                      ) : null}
                      <span className="base-dropdown__option-label">
                        {option.label}
                      </span>
                      {isOptionSelected ? (
                        <Check
                          className="base-dropdown__option-check"
                          size={16}
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
