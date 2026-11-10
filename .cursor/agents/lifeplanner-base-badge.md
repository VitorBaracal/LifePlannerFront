---
name: lifeplanner-base-badge
description: >-
  Usage agent for BaseBadge. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseBadge

## Place

Core primitive. `LifePlanner/src/components/core/badge/BaseBadge.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for a short non-interactive label. Screen readers hear the text, not the color.

Do not use it as a button or as a record tag. A record tag is BaseTag.

## Variants and states

Compact non-interactive label primitive (LifePlanner.html `.badge`) with neutral/semantic/outline tones, optional leading icon, and count/dot shapes.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `variant` | `BaseBadgeVariant` | `'neutral'` | Tone / outline style. Defaults to `neutral` (LifePlanner.html plain `.badge`). |
| `size` | `BaseBadgeSize` | `'md'` | Control height / type scale. Defaults to `md`. Ignored visually when BaseBadgeProps.dot is true (fixed indicator size). |
| `count` | `boolean` | `false` | Numeric / pill count style (LifePlanner.html `.badge--count`). Uses full radius and tabular nums; combine with a tone variant as needed. |
| `dot` | `boolean` | `false` | Status-style indicator with no label (additive). Hides children/icon content. |
| `children` | `ReactNode` | none | Short non-interactive label text (LifePlanner.html badge content). Omitted when BaseBadgeProps.dot is true. |
| `icon` | `ReactNode` | none | Optional leading glyph (e.g. Lucide `CheckCircle`, `AlertTriangle`). Decorative; wrap with `aria-hidden` when passing raw SVG/icons without a label. Omitted when BaseBadgeProps.dot is true. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/badge/BaseBadge.tsx`.
