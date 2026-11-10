---
name: lifeplanner-base-stat-card
description: >-
  Usage agent for BaseStatCard. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseStatCard

## Place

Core primitive. `LifePlanner/src/components/core/cards/BaseStatCard.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-cidx`.

Use for one metric: icon, title, value, and an optional delta. It is a shell, not a collection.

Do not use it as a record card.

## Variants and states

KPI metric card (.kpi) with label, value, optional semantic delta, on BaseCard.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `variant` | `BaseCardVariant` | `'outlined'` | BaseCard shell variant. Defaults to `outlined`. |
| `value` | `ReactNode` | required | Primary highlighted value (supports nested `<small>` for units). |
| `title` | `string` | required | Metric name (KPI label). |
| `icon` | `ReactNode` | required | Leading glyph beside the label (muted stroke icon in the HTML contract). |
| `caption` | `ReactNode` | none | Supporting meta copy after an optional delta (e.g. "vs. last month"). Optional for delta-only rows; string call sites remain valid. |
| `delta` | `BaseStatCardDelta` | none | Optional semantic delta chip (`.delta--up/down/flat`). |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/cards/BaseStatCard.tsx`.
