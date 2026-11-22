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

No guide section. A short activity list on a record page. Each entry is an icon, a label, and a time.

The feature builds the entries and their sentences. The list formats the time in the active language. Pass the entries newest first.

Do not use `BaseTimeline` for this list. That structure is a collection with a type switcher. This list has no switcher and no menu.

`tone` `completed` paints the marker green. Other tones are not defined.

## Variants and states

One vertical list. A line connects every marker except the last.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `items` | `readonly RecordActivityItem[]` | required | `id`, `icon`, `label`, `at`, and optional `tone`. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

`LifePlanner/src/features/tsk/task/detail/sections/TaskActivitySection.tsx`.
