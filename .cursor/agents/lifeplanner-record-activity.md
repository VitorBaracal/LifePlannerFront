---
name: lifeplanner-record-activity
description: >-
  Usage agent for RecordActivity. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# RecordActivity

## Place

Shared widget. `LifePlanner/src/components/shared/panel/RecordActivity.tsx`.

## Guide

No guide section. A short activity list on a record page. Date and time sit on the left. The marker and the body sit on the right. An optional label may sit above the detail.

The feature builds the entries and their sentences. The list formats the date and time in the active language. Pass the entries newest first.

Do not use `BaseTimeline` for this list. That structure is a collection with a type switcher. This list has no switcher and no menu.

`tone` paints the marker. Status and priority tones match the Tasks pills (`in-progress`, `high`, …). `finished` and `completed` paint the marker green.

## Variants and states

One vertical list. The when column is right-aligned. The marker is the vertical center of the row; date, time, and content align to that middle. A line connects every marker except the last.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `items` | `readonly RecordActivityItem[]` | required | `id`, `icon`, `at`, optional `label`, optional `detail` (`ReactNode`), and optional `tone`. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

`LifePlanner/src/features/tsk/task/TaskActivitySection.tsx`.
