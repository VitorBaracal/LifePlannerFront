---
name: lifeplanner-base-spinner
description: >-
  Usage agent for BaseSpinner. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseSpinner

## Place

Core primitive. `LifePlanner/src/components/core/spinner/BaseSpinner.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-comp`.

Use for a point action that lasts about one to ten seconds. Inside a busy button, set decorative so the button remains the accessible name.

Do not use it for the first load of a known layout. That is BaseSkeleton.

## Variants and states

Core loading spinner for busy buttons and inline loading states.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseSpinnerSize` | `'md'` | Control size. |
| `decorative` | `boolean` | `false` | When true, hides the spinner from assistive tech (use inside busy buttons that already announce loading via `aria-busy` / visible text). |
| `label` | `string` | `'Loading'` | Accessible status text when not decorative. Defaults to `"Loading"`. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/spinner/BaseSpinner.tsx`.
