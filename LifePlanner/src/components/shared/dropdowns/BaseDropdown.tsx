import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { BaseTextField } from '@/components/shared/inputs/BaseTextField'

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: Reusable dropdown with single or multiple selection, optional search, and a clean icon+label menu.
 */

export type BaseDropdownSelectionMode = 'single' | 'multiple'

export type BaseDropdownOption<TId extends string = string> = {
  readonly id: TId
  readonly label: string
  readonly icon?: ReactNode
}

type BaseDropdownCommonProps<TId extends string> = {
  readonly options: readonly BaseDropdownOption<TId>[]
  readonly showOptionIcons?: boolean
  readonly showTriggerIcon?: boolean
  readonly triggerVariant?: 'default' | 'icon'
  readonly triggerContent?: ReactNode
  readonly menuAlign?: 'start' | 'center' | 'end'
  readonly searchable?: boolean
  readonly searchPlaceholder?: string
  readonly placeholder?: string
  readonly disabled?: boolean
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

/**
 * Shared dropdown abstraction for single and multiple selection menus.
 */
export function BaseDropdown<TId extends string>(props: BaseDropdownProps<TId>) {
  const {
    options,
    showOptionIcons = true,
    showTriggerIcon = true,
    triggerVariant = 'default',
    triggerContent,
    menuAlign = 'center',
    searchable = false,
    searchPlaceholder = 'Search',
    placeholder = 'Select',
    disabled = false,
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
      const next = props.value.includes(optionId)
        ? props.value.filter((id) => id !== optionId)
        : [...props.value, optionId]

      props.onChange(next)
      return
    }

    props.onChange(optionId)
    setIsOpen(false)
    setSearchQuery('')
  }

  const triggerIcon = showTriggerIcon ? selectedOptions[0]?.icon : undefined
  const triggerLabel =
    props.selectionMode === 'multiple'
      ? selectedOptions.length > 0
        ? selectedOptions.map((option) => option.label).join(', ')
        : placeholder
      : (selectedOptions[0]?.label ?? placeholder)

  const isIconTrigger = triggerVariant === 'icon'

  return (
    <div
      className={joinClassNames(
        'base-dropdown',
        isOpen && 'base-dropdown--open',
        isIconTrigger && 'base-dropdown--icon-trigger',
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
        aria-label={ariaLabel}
      >
        {isIconTrigger ? (
          triggerContent
        ) : (
          <>
            {triggerIcon && (
              <span className="base-dropdown__trigger-icon">{triggerIcon}</span>
            )}
            <span className="base-dropdown__trigger-label">{triggerLabel}</span>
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

      {isOpen && (
        <div
          className={joinClassNames(
            'base-dropdown__menu',
            `base-dropdown__menu--align-${menuAlign}`,
          )}
          role="presentation"
        >
          {searchable && (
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
          )}

          <ul
            id={listId}
            className="base-dropdown__list"
            role="listbox"
            aria-multiselectable={props.selectionMode === 'multiple'}
          >
            {filteredOptions.length === 0 ? (
              <li className="base-dropdown__empty">No results</li>
            ) : (
              filteredOptions.map((option) => {
                const isOptionSelected = selectedIds.has(option.id)
                const showIcon = showOptionIcons && option.icon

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
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
