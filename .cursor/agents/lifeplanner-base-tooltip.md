---
name: lifeplanner-base-tooltip
description: >-
  Usage agent for BaseTooltip. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseTooltip

## Place

Core primitive. `LifePlanner/src/components/core/tooltip/BaseTooltip.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for short complementary text on hover and focus. The guide uses a 400ms hover delay. The tip must not be the only place the information exists.

Do not put an essential instruction only in the tip. Icon-only buttons still need their own accessible name.

## Variants and states

Accessible hover/focus tip primitive (LifePlanner.html `.tip`) with ~400 ms hover delay, focus show, Esc dismiss, and body portal.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `placement` | `BaseTooltipPlacement` | `'top'` | Preferred placement. Defaults to `top` (HTML default). |
| `delayMs` | `number` | none | Hover show delay in ms. Defaults to `400` (NN/g / LifePlanner.html). Ignored when `prefers-reduced-motion: reduce` (delay becomes `0`). |
| `focusDelayMs` | `number` | none | Focus show delay in ms. Defaults to `0` (immediate, matching HTML `focusin`). Ignored when `prefers-reduced-motion: reduce`. |
| `disabled` | `boolean` | `false` | When true, hover/focus never open the tip. |
| `children` | `ReactNode` | required | Trigger element(s) wrapped by the tooltip. Prefer a single focusable child. |
| `content` | `ReactNode` | required | Short complementary tip body (string or rich node). Empty / whitespace-only string content keeps the tip closed. |
| `tipClassName` | `string` | none | Extra class on the portaled tip surface. |
| `className` | `string` | none | Extra class on the trigger wrapper. |

## Peer

Copy `LifePlanner/src/components/core/tooltip/BaseTooltip.tsx`.
