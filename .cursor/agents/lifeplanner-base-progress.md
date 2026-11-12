---
name: lifeplanner-base-progress
description: >-
  Usage agent for BaseProgress. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseProgress

## Place

Core primitive. `LifePlanner/src/components/core/progress/BaseProgress.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for a known amount of progress, with the number beside the bar. Omit value, or set indeterminate, for an unknown duration.

Do not use it for a short action wait. That is BaseSpinner.

## Variants and states

Horizontal progress bar (LifePlanner.html `.progress`) with determinate fill, indeterminate animation, semantic tones, and optional label / value header (`.progress-row`).

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseProgressSize` | `'md'` | Track height. Defaults to `md` (6px). |
| `tone` | `BaseProgressTone` | `'default'` | Fill color. Defaults to `default` / primary (module accent when set). |
| `ariaLabel` | `string` | none | Accessible name for the progressbar. Prefer a short status phrase (e.g. `"Sprint progress"`). Defaults to a trimmed string `label` when that is a non-empty string. |
| `max` | `number` | `100` | Maximum for BaseProgressProps.value. Defaults to `100`. Fill width is `clamp(0, value / max, 1)` as a percentage of the track. |
| `value` | `number` | none | Current progress value. Prefer the `0–100` scale with BaseProgressProps.max defaulting to `100`. Omit (or set BaseProgressProps.indeterminate) for an animated indeterminate bar (LifePlanner.html `.progress--indet`). |
| `indeterminate` | `boolean` | `false` | Forces indeterminate mode even when BaseProgressProps.value is set. Also used when `value` is omitted. |
| `label` | `ReactNode` | none | Leading header label (LifePlanner.html `.progress-row__h` first span). When set with or without BaseProgressProps.valueLabel, wraps the bar in a `.progress-row` stack. |
| `valueLabel` | `ReactNode` | none | Trailing header value text (LifePlanner.html `.progress-row__h` last span), e.g. `"62%"` or `"5 de 8"`. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/progress/BaseProgress.tsx`.
