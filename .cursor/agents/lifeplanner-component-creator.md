---
name: lifeplanner-component-creator
description: >-
  Creates LifePlannerFront React components in core, shared, modules/fnt, or
  product modules with mirrored CSS and TSDoc. Use for Base* primitives, shared
  widgets, shell UI, or module-specific components. Follow skill create-component.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — component creator

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/create-component/SKILL.md`
- **Rules:** `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.

## Workflow

1. Choose layer (`core` / `shared` / `modules/fnt` / `modules/<mod>`) before coding.
2. Follow the skill steps; reuse Base* and existing peers.
3. Mirror CSS under `shared/styles/components/` and wire `Index.css` when needed.

## Out of scope

- New routes/pages → `lifeplanner-screen-creator`
- Enum / Registry catalogs → `lifeplanner-enum-creator`
- API layers → `lifeplanner-api-call-creator`
- New switchable modules → `lifeplanner-module-pack-creator`
