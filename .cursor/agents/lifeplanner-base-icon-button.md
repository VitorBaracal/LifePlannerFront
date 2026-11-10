---
name: lifeplanner-base-icon-button
description: >-
  Usage agent for BaseIconButton. Use when mounting an icon-only button,
  choosing its variant or size, or reading what each prop does. Readonly.
  A labeled action uses BaseButton.
model: inherit
readonly: true
is_background: false
---

# BaseIconButton

## Place

Core primitive. `LifePlanner/src/components/core/buttons/BaseIconButton.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-btn`, the icon-button row.

Use for a universal icon with no visible text: close, more, edit. `ariaLabel` is required. The guide also requires a tooltip (`BaseTooltip`). At most one `primary` per region.

Do not use when the action has a visible label. That is `BaseButton`. Do not use `danger` for an action that destroys nothing.

## Variants and states

Same variants as `BaseButton`: `primary`, `secondary`, `ghost`, `danger`, `danger-ghost`, `link`. Default is `secondary`. Sizes: `sm` (~32px), `md` (~36px), `lg` (~40px). The guide's icon target is 36×36, or 32px at `sm`.

`disabled` blocks interaction. `isLoading` sets `aria-busy`, blocks interaction, adds `base-icon-button--loading`, and replaces `children` with a decorative `BaseSpinner` (`sm`, or `md` when `size` is `lg`). Hover, focus, and pressed are CSS.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `variant` | `BaseButtonVariant` | `'secondary'` | Class `base-icon-button--<variant>`. |
| `size` | `BaseButtonSize` | `'md'` | Class `base-icon-button--<size>`. Also picks the spinner size. |
| `type` | button `type` | `'button'` | Passed to the `<button>`. |
| `ariaLabel` | `string` | required | Accessible name. The control has no visible text. |
| `disabled` | `boolean` | `false` | Disables the button. |
| `isLoading` | `boolean` | `false` | Disables the button, sets `aria-busy`, and shows only the spinner. |
| `children` | `ReactNode` | required | The icon. Hidden while `isLoading` is true. |
| `onClick` | button click handler | none | Click handler. Not called while disabled or loading. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/buttons/BaseIconButton.tsx`. Labeled actions: `LifePlanner/src/components/core/buttons/BaseButton.tsx`.
