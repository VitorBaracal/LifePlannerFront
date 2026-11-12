---
name: lifeplanner-base-icon
description: >-
  Usage agent for BaseIcon. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseIcon

## Place

Core primitive. `LifePlanner/src/components/core/icons/BaseIcon.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-cidx`.

Use for a colored rounded tile that hosts a filled glyph, including module-style brand marks.

Do not use it for a stroke icon. Those are Lucide icons. An icon-only action is BaseIconButton.

## Variants and states

Colored rounded-square tile that hosts a filled SVG glyph (module-style brand icon). Stroke / line icons belong on Lucide or a future BaseLineIcon — keep BaseIcon as the brand tile.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseIconSize / number` | `'md'` | Control size. |
| `viewBox` | `string` | `'0 0 24 24'` | Passed through to the control. |
| `backgroundColor` | `string` | required | Passed through to the control. |
| `iconColor` | `string` | `'#FFFFFF'` | Passed through to the control. |
| `paths` | `readonly string[]` | required | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/icons/BaseIcon.tsx`.
