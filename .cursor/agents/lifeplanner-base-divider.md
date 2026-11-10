---
name: lifeplanner-base-divider
description: >-
  Usage agent for BaseDivider. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseDivider

## Place

Core primitive. `LifePlanner/src/components/core/divider/BaseDivider.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use a 1px rule to separate groups. A label separates alternatives, as in "or". Vertical is a short inline separator.

Do not use it as a card border.

## Variants and states

1px divider rule for layout sections; supports optional centered label and vertical orientation.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `orientation` | `BaseDividerOrientation` | `'horizontal'` | Rule orientation. Vertical is a short inline separator (bulk bars, toolbars). Defaults to `horizontal`. |
| `label` | `ReactNode` | none | Optional centered label between rules (“or” style). Ignored when `orientation` is `vertical`. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/divider/BaseDivider.tsx`.
