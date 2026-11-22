---
name: lifeplanner-dashboard-panel
description: >-
  Usage agent for DashboardPanel. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# DashboardPanel

## Place

Shared widget. `LifePlanner/src/components/shared/panel/DashboardPanel.tsx`.

## Guide

`LifePlannerDocs/LifePlanner.html` `.card.chart-card`.

A dashboard card: title, optional subtitle, optional actions, then a chart or a short list.

Use it on a dashboard. Do not use it as the record page, and do not use it as the properties column.

## Variants and states

Outlined card. The heading and the actions share the top row. The body is whatever the screen passes.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `aria-label` | `string` | the title | Names the card when the title is not enough. |
| `title` | `string` | required | Card heading. |
| `subtitle` | `string` | none | Line under the title. |
| `actions` | `ReactNode` | none | Controls on the top right. |
| `children` | `ReactNode` | required | Chart or list. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

`LifePlanner/src/features/tsk/task/TaskDashboard.tsx`.
