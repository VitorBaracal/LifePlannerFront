---
name: lifeplanner-base-drawer
description: >-
  Usage agent for BaseDrawer. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseDrawer

## Place

Core primitive. `LifePlanner/src/components/core/drawer/BaseDrawer.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-mod`.

Use for a side panel the user can read without leaving the list. It anchors to the right unless side is set.

Do not use it for a short confirm. That is BaseModal.

## Variants and states

Accessible side drawer primitive with backdrop, size/width variants, left/right placement, focus trap, Esc dismiss, and return-focus on close.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `size` | `BaseDrawerSize` | none | Named panel width. `sm` ≈ 380px (filter), `md` ≈ 480px (detail). Defaults to `md` when both `size` and `width` are omitted. Ignored when BaseDrawerProps.width is set. |
| `side` | `BaseDrawerSide` | none | Edge the panel anchors to. Defaults to `right`. |
| `width` | `BaseDrawerWidth` | none | Semantic width alias. `filter` ≈ 380px, `detail` ≈ 480px. Takes precedence over BaseDrawerProps.size when both are set. |
| `ariaLabel` | `string` | none | Defaults to BaseDrawerProps.title when omitted. |
| `open` | `boolean` | required | Passed through to the control. |
| `closeOnBackdropClick` | `boolean` | `true` | When true (default), clicking the backdrop calls BaseDrawerProps.onClose. |
| `children` | `ReactNode` | required | Content rendered inside the control. |
| `title` | `string` | required | Heading text. |
| `footer` | `ReactNode` | none | Passed through to the control. |
| `onClose` | `() => void` | required | Called when the surface should close. |
| `panelClassName` | `string` | none | Passed through to the control. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/drawer/BaseDrawer.tsx`.
