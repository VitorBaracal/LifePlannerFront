---
name: lifeplanner-record-properties-panel
description: >-
  Usage agent for RecordPropertiesPanel. Use when mounting this component or
  reading what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# RecordPropertiesPanel

## Place

Shared widget. `LifePlanner/src/components/shared/panel/RecordPropertiesPanel.tsx`.

## Guide

No guide section. The properties column of a record page. A title, an optional block under it, labeled rows, then an optional note.

The feature builds each row. The value can be text or an inline editor. The panel does not call the API.

Mount it as the `aside` of `RecordDetailLayout`.

## Variants and states

Label on the left, value on the right. A row can carry an icon. The footer note sits under the rows.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `title` | `string` | required | Column heading. |
| `intro` | `ReactNode` | none | Block under the heading, before the rows. |
| `rows` | `readonly RecordPropertiesPanelRow[]` | required | `id`, optional `icon`, `label`, and `value`. |
| `footer` | `ReactNode` | none | Note under the rows. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

`LifePlanner/src/features/tsk/task/TaskDetailProperties.tsx`.
