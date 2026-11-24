---
name: lifeplanner-record-modal
description: >-
  Wires a LifePlannerFront create, edit, or delete modal: feature form, page
  open state, and the dispatcher call inside onSubmit. Follow skill
  use-record-modal. CreateModal and BaseModal usage agents stay the prop
  references.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — record modal

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/use-record-modal/SKILL.md`
- **Rule:** `record-modals`
- **Props:** `lifeplanner-create-modal` for create and edit. `lifeplanner-base-modal` for delete.
- **Call pack:** `lifeplanner-api-call-creator` when the endpoint, the request type, or the dispatcher method does not exist yet. This agent does not invent a DTO.
- **Rules:** `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Workflow

1. Read the skill and apply it. Ask which record, which fields, and which dispatcher method when those are missing.
2. Put the form in `features/<mod>/<page>/`. That folder is the page: files only, no subfolders. The page file keeps `open`, the initial value, and close. A shared mark is module UI, not a feature folder.
3. Create and edit render `CreateModal`. `onSubmit` builds the request and calls the dispatcher. The page closes only after success.
4. A kanban **New** opens that same modal with `{ field, columnId }` already set. The field stays visible.
5. Open and edit are `onSelect` entries on the feature menu. Do not add them to a structure.
6. Delete renders `BaseModal` with `Keep` first (`autoFocus`) and `Delete` last. The page closes only after the delete succeeds.

## Out of scope

- A new modal shell
- Adding a language switcher. Button sentences still come from the dictionary.
- Commits, unless the user asks in the same task
