---
name: lifeplanner-record-description
description: >-
  Usage agent for RecordDescription. Use when mounting this component or reading
  what each prop does. Readonly.
model: inherit
readonly: true
is_background: false
---

# RecordDescription

## Place

Shared widget. `LifePlanner/src/components/shared/panel/RecordDescription.tsx`.

## Guide

No guide section. A description card on a record page. The text stays visible. The pencil, or Add when the text is empty, opens the editor in place.

The screen passes every sentence. The card does not read the dictionary and does not call the API. `onSave` returns whether the call worked. Success closes the editor. Failure leaves it open.

Escape drops the draft. Ctrl or Cmd and Enter saves.

Do not turn the description into a bordered field while it is only being read.

## Variants and states

Reading with text and a pencil. Empty, with the add action. Editing, with Cancel and Save. Save shows the loading state while `isLoading` is set.

## Props

| Prop | Type | Default | Effect |
| --- | --- | --- | --- |
| `isLoading` | `boolean` | `false` | Disables the editor and shows the saving state on Save. |
| `title` | `string` | required | Card title and the editor label. |
| `value` | `string \| null` | required | The saved text. |
| `emptyText` | `string` | required | Sentence shown when `value` is empty. |
| `addLabel` | `string` | required | Action that starts an empty draft. |
| `placeholder` | `string` | required | Editor placeholder. |
| `editLabel` | `string` | required | Accessible name of the pencil. |
| `cancelLabel` | `string` | required | Drops the draft. |
| `saveLabel` | `string` | required | Saves the draft. |
| `onSave` | `(value: string) => Promise<boolean>` | required | Persists the trimmed text. `true` closes the editor. |
| `className` | `string` | none | Extra classes, appended last. |

## Peer

`LifePlanner/src/features/tsk/task/detail/TaskDetailDescription.tsx`.
