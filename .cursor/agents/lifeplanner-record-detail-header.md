---
name: lifeplanner-record-detail-header
description: >-
  Usage agent for RecordDetailHeader. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# RecordDetailHeader

## Place

Shared widget. `LifePlanner/src/components/shared/panel/RecordDetailHeader.tsx`.

## Guide

No guide section. The top of a record page: breadcrumbs, title, an optional control before the title, a line under the title, and the actions on the right.

Use it for that row. The feature draws the control, the line, and the buttons. The header does not know the record.

Do not put the properties column or the description in this header.

## Variants and states

The title wraps. Actions stay on the right and wrap under the title when the row is narrow. A closed record may pass `titleClassName` `is-closed` for the strikethrough.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `title` | `ReactNode` | required | The page heading. A string is wrapped in the heading. A node is the heading itself, used when the title edits in place. `titleClassName` applies only to the string heading. |
| `leading` | `ReactNode` | none | Control before the title, such as the finish toggle. |
| `meta` | `ReactNode` | none | Line under the title. |
| `actions` | `ReactNode` | none | Buttons on the right. Omitted when unset. |
| `breadcrumbs` | `ReactNode` | none | Usually `RecordBreadcrumbs`. |
| `titleClassName` | `string` | none | Extra classes on the heading. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

`LifePlanner/src/features/tsk/task/TaskDetailHeader.tsx`.
