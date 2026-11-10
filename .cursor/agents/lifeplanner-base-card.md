---
name: lifeplanner-base-card
description: >-
  Usage agent for BaseCard. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseCard

## Place

Core primitive. `LifePlanner/src/components/core/cards/BaseCard.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-cidx`.

Use as the visual shell around a block: surface, padding, optional header and footer. It does not know which record it holds.

Do not use it as the card grid, and do not use it as a task, sprint, or budget card. Those are a Shared proposal and the cards structure.

## Variants and states

Generic surface card shell with variant, padding, selected/interactive states, and optional header/footer slots.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `variant` | `BaseCardVariant` | `'default'` | Visual variant. |
| `tone` | `BaseCardTone` | `'surface'` | Passed through to the control. |
| `padding` | `BaseCardPadding` | `'md'` | Passed through to the control. |
| `fullWidth` | `boolean` | `false` | Passed through to the control. |
| `interactive` | `boolean` | none | Enables hover/focus affordances. Defaults to true when BaseCardProps.onClick is set. |
| `as` | `BaseCardElement` | `'div'` | Root element when the card is not rendered as a button. |
| `aria-label` | `string` | none | Passed through to the control. |
| `selected` | `boolean` | `false` | Passed through to the control. |
| `children` | `ReactNode` | required | Content rendered inside the control. |
| `header` | `ReactNode` | none | Optional header row (title/actions). Additive; omitted when unset. |
| `footer` | `ReactNode` | none | Optional footer row (meta/actions). Additive; omitted when unset. |
| `onClick` | `MouseEventHandler<HTMLButtonElement>` | none | Click handler. |
| `style` | `CSSProperties` | none | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/cards/BaseCard.tsx`.
