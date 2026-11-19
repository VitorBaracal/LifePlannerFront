---
name: use-record-toast
description: >-
  LifePlannerFront success toasts after the main create, edit, and delete API
  calls. Use when a record is created, saved, or deleted and the screen should
  say so. The feature shows the toast after the dispatcher succeeds.
---

# Record toasts

A create, edit, or delete that the user asked for tells them it worked. The toast is a success sentence from the dictionary. The API error toast stays in `ApiManager`.

## When

Show one success toast after the dispatcher returns, and before the feature tells the page to close.

- **Create** — the call that inserts the record.
- **Edit** — the call that saves the record. The body is only the fields that changed. The call runs when the user clicks save, not when a field changes.
- **Delete** — the call that removes the record, after the confirmation succeeds.

Do not toast a read, a list, a count, or a filter.

## How

```ts
toastManager.showToast(
  EnumToastRegistry.Success,
  dictionary(EnumAppDictionary.<mod>.<RECORD>_CREATED_TOAST),
  record.name,
)
```

- Title is the dictionary sentence: "Sprint created" / "Sprint criada".
- Message is the record name when the screen has one. Otherwise pass an empty string.
- Add the sentence to both language registries. Do not hardcode it.
- Failure keeps the modal open and shows the error sentence. Do not add a second error toast for that same failure.

## Edit body

Compare the open record with the draft. Put `id` on the request and add a field only when its value differs. Leave a field off when it did not change. If nothing differs, keep save disabled and do not call.
