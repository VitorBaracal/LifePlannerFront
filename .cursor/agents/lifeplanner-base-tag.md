---
name: lifeplanner-base-tag
description: >-
  Usage agent for BaseTag. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseTag

## Place

Core primitive. `LifePlanner/src/components/core/tag/BaseTag.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for a tag stored on a record: square, with a color dot. Pass onRemove only when the user can remove it.

Do not use it for the state of a query. That is BaseFilterChip.

## Variants and states

Free-form user label primitive (LifePlanner.html `.tag`) with a leading color dot and optional remove control. Distinct from BaseBadge (semantic status) and BaseFilterChip (filter summary chips).

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseTagSize` | `'md'` | Control height / type scale. Defaults to `md`. |
| `color` | `string` | none | Leading color-dot fill (hex or any CSS color). Maps to LifePlanner.html `--tag-c`. Falls back to muted when omitted. Never used as the tag chrome/text background. |
| `removeAriaLabel` | `string` | none | Accessible name for the remove button. Defaults to `Remove tag {label}` when `children` is a non-empty string, otherwise `"Remove tag"`. |
| `children` | `ReactNode` | none | Tag label content (LifePlanner.html `.tag` text). |
| `onRemove` | `() => void` | none | Called when the remove (×) control is activated. The remove button is omitted when this is undefined. |
| `style` | `CSSProperties` | none | Extra inline styles merged after the color CSS custom property. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/tag/BaseTag.tsx`.
