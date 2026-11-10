---
name: lifeplanner-base-alert
description: >-
  Usage agent for BaseAlert. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# BaseAlert

## Place

Core primitive. `LifePlanner/src/components/core/alert/BaseAlert.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `#t-notif`.

Use for an inline message: information, success, warning, or danger. The text must say what happened.

Do not use it for a transient toast. Do not use a badge as the message.

## Variants and states

Inline page/form alert primitive (LifePlanner.html `.alert` / `.note`) with tone tints, optional icon/title/actions, and dismiss control.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `tone` | `BaseAlertTone` | `'info'` | Tone mapped to tinted border/background and ARIA role. Defaults to `info` (LifePlanner.html default `.alert`). |
| `dismissAriaLabel` | `string` | none | Accessible name for the dismiss control. Defaults to `"Dismiss alert"`. |
| `children` | `ReactNode` | none | Description / body content (LifePlanner.html `.alert__d`). Takes precedence over BaseAlertProps.description. |
| `title` | `ReactNode` | none | Optional bold title line (LifePlanner.html `.alert__t`). |
| `description` | `ReactNode` | none | Description / body. Prefer this or BaseAlertProps.children; `children` wins when both are set. |
| `icon` | `ReactNode` | none | Optional leading glyph (e.g. Lucide `Info`, `CheckCircle`, `AlertTriangle`, `AlertCircle`). Decorative; wrap with `aria-hidden` when passing raw SVG/icons without a label. |
| `action` | `ReactNode` | none | Optional action row under the description (LifePlanner.html `.alert__acts`). Typically one or more compact BaseButtons. |
| `onDismiss` | `() => void` | none | When set, renders a dismiss (×) control in the trailing column. Omit to hide dismiss (LifePlanner.html non-dismissible alerts). |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/core/alert/BaseAlert.tsx`.
