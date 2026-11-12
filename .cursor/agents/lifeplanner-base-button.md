---
name: lifeplanner-base-button
description: >-
  Usage agent for BaseButton. Use when mounting a labeled action button,
  choosing its variant or size, or reading what each prop does. Readonly.
  Icon-only controls use BaseIconButton.
model: inherit
readonly: true
is_background: false
---

# BaseButton

## Place

Core primitive. `LifePlanner/src/components/core/buttons/BaseButton.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-btn`.

Use for a labeled action. The label is a verb plus an object, at most three words. At most one `primary` per region. In a dialog, the primary sits on the right and cancel sits to its left. On a page form, a destructive action stays isolated on the left, away from the primary.

Do not use for an icon-only control. That is `BaseIconButton`, which requires an accessible name and a tooltip. Do not put two primaries side by side. Do not use `danger` or `danger-ghost` for an action that destroys nothing. Do not use `link` to run an action; `link` navigates. The guide does not apply the loading state to `link`.

## Variants and states

Variants: `primary` (main action), `secondary` (cancel, alternatives, filters), `ghost` (low emphasis, toolbars, repeated row actions), `danger` (final confirm in a destructive dialog), `danger-ghost` (destructive item in a menu, a row, or the isolated action on a page form), `link` (navigation in text). Outline and tertiary are not variants.

Sizes: `sm` (~32px), `md` (~36px), `lg` (~40px). Hover, focus, and pressed are CSS, not props. `disabled` blocks interaction. `isLoading` sets `aria-busy`, blocks interaction, adds `base-button--loading`, and shows a decorative `BaseSpinner` (`sm`, or `md` when `size` is `lg`). The label stays visible.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `variant` | `BaseButtonVariant` | `'primary'` | Visual hierarchy class `base-button--<variant>`. |
| `size` | `BaseButtonSize` | `'md'` | Height class `base-button--<size>`. Also picks the spinner size. |
| `type` | button `type` | `'button'` | Passed to the `<button>`. Use `submit` only for the form's primary action. |
| `form` | `string` | none | Passed to the `<button>` `form` attribute. |
| `disabled` | `boolean` | `false` | Disables the button. |
| `isLoading` | `boolean` | `false` | Disables the button, sets `aria-busy`, and shows the spinner before `children`. |
| `autoFocus` | `boolean` | `false` | Focuses this button when the dialog opens. Sets `data-modal-initial-focus`. Use it on the delete dialog's `Keep` button. |
| `children` | `ReactNode` | required | Visible label. An icon may sit inside the label; the control still needs text. |
| `onClick` | button click handler | none | Click handler. Not called while disabled or loading. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/buttons/BaseButton.tsx`. Icon-only: `LifePlanner/src/components/core/buttons/BaseIconButton.tsx`.
