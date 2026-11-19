---
name: lifeplanner-record-toast
description: >-
  Adds the success toast after a LifePlannerFront create, edit, or delete
  call. Follow skill use-record-toast. Edit sends only the fields that
  changed, and only when the user saves.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — record toast

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/use-record-toast/SKILL.md`
- **Peers:** `lifeplanner-record-modal` for the modal. `lifeplanner-api-call-creator` when the call does not exist yet.
- **Rules:** `lifeplanner-core`, `documentation-standards`.

## Workflow

1. Read the skill. Toast only create, edit, and delete.
2. After the dispatcher succeeds, call `toastManager.showToast` with `EnumToastRegistry.Success`, the dictionary title, and the record name.
3. On edit, build the body from the fields that differ. Save stays disabled while the draft matches the record. The call runs on save, then the page closes and the toast shows.
4. Add the sentence to both language registries.

## Out of scope

- Replacing the error toast in `ApiManager`.
- Toasting a read, a list, or a count.
- Commits, unless the user asks in the same task.
