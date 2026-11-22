---
name: lifeplanner-record-detail-drawer
description: >-
  Usage agent for RecordDetailDrawer. Use when mounting this component or
  reading what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# RecordDetailDrawer

## Place

Shared widget. `LifePlanner/src/components/shared/drawer/RecordDetailDrawer.tsx`.

## Guide

No guide section. A side sheet for a record: a title, labeled rows, and an optional body, on `BaseDrawer`.

Use it when the record stays on the current screen. A record that owns its own page uses `RecordDetailHeader`, `RecordDetailLayout`, and `RecordPropertiesPanel` instead of this drawer.

The feature builds the rows and the body. The drawer does not call the API. Escape, the close control, and the backdrop call `onClose`.

## Variants and states

Closed when `open` is false. Open at the detail width. Rows match the properties column: icon, label, value.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `open` | `boolean` | required | Shows the sheet. |
| `title` | `string` | required | Sheet title. |
| `rows` | `readonly RecordDetailDrawerRow[]` | required | `id`, optional `icon`, `label`, and `value`. |
| `children` | `ReactNode` | none | Body under the rows. |
| `onClose` | `() => void` | required | Closes the sheet. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

Copy `LifePlanner/src/components/shared/drawer/RecordDetailDrawer.tsx`. The sprint overview sheet is the screen that mounts it today.
