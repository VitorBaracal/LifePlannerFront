---
name: lifeplanner-enum-creator
description: >-
  Creates or extends LifePlannerFront Enum + Registry catalogs under
  shared/enums (nav, menus, toasts, module catalogs). Use when adding Enum*,
  Enum*Registry, or ordered list helpers. Follow skill create-enum-registry.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — enum / registry creator

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/create-enum-registry/SKILL.md`
- **Rules:** `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Workflow

1. Confirm module folder (`core` / `fnt` / `tsk|fin|trv|usr|sys` / `api`).
2. Follow the skill: ids → types → registry → ordered list when needed.
3. Prefer shared definition types; keep catalogs out of React components.

## Out of scope

- New pages/routes → `lifeplanner-screen-creator`
- New UI components → `lifeplanner-component-creator`
- API Call / Dispatcher layers → `lifeplanner-api-call-creator`
- New switchable modules → `lifeplanner-module-pack-creator`
