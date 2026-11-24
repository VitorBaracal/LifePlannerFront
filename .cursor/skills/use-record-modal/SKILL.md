---
name: use-record-modal
description: >-
  LifePlannerFront create, edit, and delete modals. Use when a screen opens
  CreateModal or a delete confirmation, including the dispatcher call inside
  onSubmit.
---

# Use a record modal

`CreateModal` is the create and edit shell. `BaseModal` is the delete confirmation. Neither one imports a Call or a dispatcher. Peer for the call: `PostAuthCall` / `AuthDispatcher`, invoked from the feature the way `LoginForm` collects values and then asks the provider to authenticate.

## Paths

| Piece | Path |
| --- | --- |
| Create and edit shell | `components/shared/modal/CreateModal.tsx` |
| Delete shell | `components/core/modal/BaseModal.tsx` |
| Feature form | `features/<mod>/<page>/` — the page folder, files only, no subfolders |
| Page | `pages/modules/<mod>/` |
| Call | Dispatcher method. The feature calls it. The modal does not. |

## Create and edit

The page owns `open`, the initial value, and close. The feature owns the fields.

1. The page renders `CreateModal` only through the feature (the feature may render the modal itself). Pass the initial value in. A prefilled field stays on screen.
2. Kanban **New** gives the page `{ field, columnId }`. The page opens this same modal with that field set to `columnId`.
3. Fields are Core controls. The feature keeps their state. A field the server requires gets `required`. While that field is empty, the feature sets `submitDisabled`. `CreateModal` also disables the submit button while `submitting` is set.
4. `onSubmit` has no arguments. Inside it the feature builds the request object and calls the dispatcher method (`dispatcher.action(request)`). No axios in the feature, the page, or the modal.
5. Pass `submitting` from the feature. The screen resolves `submitLabel` and `submittingLabel` with `useAppDictionary` and passes the strings. Create: the create verb and the creating sentence. Edit: the save sentence and the saving sentence. Edit is the same modal with the record as the initial value. `cancelLabel` is optional; `CreateModal` resolves Cancel when it is omitted.
6. The error sentence is the last child. Use `BaseAlert` for that sentence. Do not add an error prop to the modal.
7. Wait for the dispatcher. On success, show the record toast (`use-record-toast`), then the feature tells the page, and the page closes. On edit, the body contains only the fields that changed, and the call runs when the user saves. On failure, clear `submitting`, show the sentence, and leave the modal open.

## Menus

`rowActions`, `cardActions`, `itemActions`, and `eventActions` return menu entries. Each entry has its own `onSelect`. Open and edit are entries the feature adds. The structure does not ship those actions.

## Delete

Compose `BaseModal`. No form and no `CreateModal`.

- Body is the question. An error sentence, when the delete fails, is the last child.
- Footer order: `Keep` (`variant="secondary"`, `autoFocus`), then `Delete` (`variant="danger"`).
- `Keep`, Escape, the close control, and the backdrop call the page's cancel close and do not delete.
- `Delete` calls the dispatcher. The page sets `open` to false only after that call succeeds. On failure, clear the busy state and leave the modal open.

`autoFocus` marks the button with `data-modal-initial-focus`. `BaseModal` focuses that control when it opens.

## Do not

- Give `CreateModal` the request, the endpoint, or the field values.
- Close the modal from inside `CreateModal` when `onSubmit` resolves.
- Hide the field that the column, the row, or the record already set.
- Add a second create shell or a delete form.
- Hardcode the button sentences. Resolve them from the dictionary, then pass the strings.
