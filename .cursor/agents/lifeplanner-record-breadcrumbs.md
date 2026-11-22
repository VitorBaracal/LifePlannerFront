---
name: lifeplanner-record-breadcrumbs
description: >-
  Usage agent for RecordBreadcrumbs. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# RecordBreadcrumbs

## Place

Shared widget. `LifePlanner/src/components/shared/navigation/RecordBreadcrumbs.tsx`.

## Guide

No guide section. The trail above a record page: Tasks, then the parent, then the current record.

Use it for that trail. Pass paths that are already localized. An item with `to` is a link. An item without `to` is the current page.

Do not build the trail inside the feature header. Do not use it for the sidebar.

## Variants and states

One trail. The current page truncates. Links pick up the module accent on hover.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `aria-label` | `string` | required | Names the navigation. The screen passes the dictionary sentence. |
| `items` | `readonly RecordBreadcrumbItem[]` | required | `id`, `label`, and optional `to`. Order is the trail order. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

`LifePlanner/src/features/tsk/task/detail/TaskDetailHeader.tsx`.
