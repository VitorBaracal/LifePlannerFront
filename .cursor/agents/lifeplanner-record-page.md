---
name: lifeplanner-record-page
description: >-
  Builds a LifePlannerFront record page from the shared breadcrumbs, header,
  description, activity, and properties column. Follow skill use-record-page.
  The side sheet stays RecordDetailDrawer.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — record page

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/use-record-page/SKILL.md`
- **Props:** `lifeplanner-record-breadcrumbs`, `lifeplanner-record-detail-header`, `lifeplanner-record-detail-layout`, `lifeplanner-record-description`, `lifeplanner-record-activity`, `lifeplanner-record-properties-panel`.
- **Sheet:** `lifeplanner-record-detail-drawer` when the record stays on the current screen.
- **Call pack:** `lifeplanner-api-call-creator` when the endpoint does not exist yet.
- **Rules:** `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Workflow

1. Read the skill and the usage agents. Ask which record and which fields when those are missing.
2. Put the screen in `pages/modules/<mod>/`. Put the fields, the sentences, and the dispatcher call in `features/<mod>/<feature>/`.
3. Mount the shared pieces. Do not copy the task header, the description editor, or the activity list into the new feature.
4. A record that only opens over a list uses `RecordDetailDrawer`. Do not turn that sheet into this page unless the task says the drawer goes away.
5. Do not mount `BaseTimeline` for the short activity list.

## Out of scope

- A new page shell besides the pieces in the skill
- Changing the sprint screen unless the task asks for it
- Commits, unless the user asks in the same task
