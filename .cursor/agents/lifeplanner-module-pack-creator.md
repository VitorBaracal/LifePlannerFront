---
name: lifeplanner-module-pack-creator
description: >-
  Scaffolds a full LifePlannerFront switchable product module (registry, icon,
  sidebar, nav registries, home route/page, AppRouter). Use when adding a new
  product module like Tasks/Finance/Travel. Follow skill create-module-pack.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — module pack creator

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/create-module-pack/SKILL.md`
- **Rules:** `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.
- **Gold peers:** Finance (`fin`) and Tasks (`tsk`) end-to-end.

## Workflow

1. Complete the naming map from the skill before coding.
2. Wire EnumModuleRegistry + icon type + sidebar pack + home screen/route.
3. Extra pages after the pack exists → `lifeplanner-screen-creator`.

## Out of scope

- Single page inside an existing module → `lifeplanner-screen-creator`
- Auth chrome as a “product module” unless the user explicitly requests it
