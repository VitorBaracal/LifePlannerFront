---
name: use-record-page
description: >-
  LifePlannerFront record page. Use when a record leaves the side drawer and
  opens on its own screen: breadcrumbs, header, description, activity, and the
  properties column.
---

# Use a record page

A record page is a screen, not a sheet. `RecordDetailDrawer` stays for a record that opens over the list. This skill is the page.

The shared pieces do not call the API and do not read the dictionary. The feature builds the rows, the sentences, and the save.

## Paths

| Piece | Path |
| --- | --- |
| Breadcrumbs | `components/shared/navigation/RecordBreadcrumbs.tsx` |
| Header | `components/shared/panel/RecordDetailHeader.tsx` |
| Body | `components/shared/panel/RecordDetailLayout.tsx` |
| Description | `components/shared/panel/RecordDescription.tsx` |
| Activity | `components/shared/panel/RecordActivity.tsx` |
| Properties | `components/shared/panel/RecordPropertiesPanel.tsx` |
| Sheet, not this page | `components/shared/drawer/RecordDetailDrawer.tsx` |
| Task page | `pages/modules/tsk/TasksTaskDetailPage.tsx` |

## Page

1. The header comes first. `RecordBreadcrumbs` is the trail. Pass localized paths. The last item has no `to`.
2. `RecordDetailHeader` takes the title, an optional control before it, the line under the title, and the actions. Those three are the feature's.
3. `RecordDetailLayout` takes the content column as `children` and `RecordPropertiesPanel` as `aside`.
4. The content column starts with `RecordDescription` when the record has a description. Pass the sentences. `onSave` returns `true` only after the call succeeds.
5. Activity is `RecordActivity` inside a card. The feature maps its events to `id`, `icon`, `label`, and `at`, newest first. Do not mount `BaseTimeline` for this list.
6. One section is a card with `record-detail-section__title`. More sections of the same record become tabs in that card. The feature decides which sections exist.
7. The properties column is rows the feature builds. A value can be text or an inline editor. The panel does not save.

## What stays on the feature

The finish control, the outlook line, the delete button, the property editors, and the activity events stay in `features/<mod>/<feature>/`. A later record, such as a sprint page, reuses the shared pieces and supplies its own fields. Do not copy the task markup into that screen.
