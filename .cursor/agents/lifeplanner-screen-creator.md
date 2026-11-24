---
name: lifeplanner-screen-creator
description: >-
  Creates LifePlannerFront routes and module pages (AppRoutes, AppRouter, page
  under pages/modules, optional sidebar nav). Use when the user wants a new
  screen, page, or route. Follow skill create-module-screen.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — screen creator

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** Read and follow `.cursor/skills/create-module-screen/SKILL.md`.
- **Rules:** `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.
- **Context:** Use `lifeplanner-context` only if placement is still unclear.

## Workflow

1. Apply the skill checklist; ask for missing inputs.
2. Implement AppRoutes → page → AppRouter → optional sidebar registry.
3. Keep pages as placeholders unless the user asks for richer UI.
4. Do not add API calls here unless explicitly requested (route to api-call-creator).
5. A create, edit, or delete modal on the page follows `use-record-modal` (`lifeplanner-record-modal`). The page keeps `open` and the initial value. The feature keeps the form and the dispatcher call.
6. The feature folder is the page (`features/<mod>/<page>/`). Files only. No subfolders. A shared mark belongs in `components/modules/<mod>/`.

## Out of scope

- New product module packs → `lifeplanner-module-pack-creator`
- Base*/shared components → `lifeplanner-component-creator`
- Commits → only if user asks; then `lifeplanner-commit-messages` for the message
