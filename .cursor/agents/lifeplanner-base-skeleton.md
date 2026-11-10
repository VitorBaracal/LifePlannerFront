---
name: lifeplanner-base-skeleton
description: >-
  Usage agent for BaseSkeleton. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseSkeleton

## Place

Core primitive. `LifePlanner/src/components/core/skeleton/BaseSkeleton.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for the first load of a list or card whose final layout is known. Match the final shape so the page does not jump.

Do not use it for a short action. That is BaseSpinner.

## Variants and states

Shimmer loading placeholder (LifePlanner.html `.skel`) for known layouts — text lines, circular avatars, and rounded rectangular blocks. Decorative (`aria-hidden`) by default; pass BaseSkeletonProps.ariaLabel when the skeleton stands alone as a status announcement.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `variant` | `BaseSkeletonVariant` | `'rectangular'` | Placeholder shape. Defaults to `rectangular` (rounded block). |
| `width` | `string / number` | none | Explicit width. Numbers are treated as CSS pixels. Defaults depend on BaseSkeletonProps.variant (`text` / `rectangular` → `100%`; `circular` → `20px`). |
| `borderRadius` | `string / number` | none | Overrides the variant border radius. Numbers are treated as CSS pixels. Ignored visually for `circular` unless you need a non-disc shape. |
| `ariaLabel` | `string` | none | When set, the skeleton is announced as a status region (not decorative). Use for a standalone loading block; omit when nesting inside a parent that already exposes loading state (`aria-busy` / status text). |
| `height` | `string / number` | none | Explicit height. Numbers are treated as CSS pixels. Defaults depend on BaseSkeletonProps.variant (`text` → `12px`; `circular` → matches width / `20px`; `rectangular` → `min-height: 12px`). |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/skeleton/BaseSkeleton.tsx`.
