---
name: lifeplanner-record-detail-layout
description: >-
  Usage agent for RecordDetailLayout. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# RecordDetailLayout

## Place

Shared widget. `LifePlanner/src/components/shared/panel/RecordDetailLayout.tsx`.

## Guide

No guide section. The body of a record page: a content column and a sticky properties column.

Use it under the header. `children` is the content column. `aside` is `RecordPropertiesPanel`.

Below 960px the properties column moves above the content and stops sticking.

Do not use it for a dashboard grid, and do not use it for the side drawer.

## Variants and states

Two columns from 960px up. One column below that, with the properties column first.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `children` | `ReactNode` | required | Content column. Description, then activity or other sections. |
| `aside` | `ReactNode` | required | Properties column. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

`LifePlanner/src/pages/modules/tsk/TasksTaskDetailPage.tsx`.
