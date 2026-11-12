---
name: lifeplanner-dataview-structure
description: >-
  LifePlannerFront DataView structure specialist. Use when changing the
  BaseDataView shell, header, body, footer, side drawer, or presentation
  renderer. Follow skill use-base-dataview. Does not own the table grid.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — DataView structure

## Coordination

- **Orchestrator:** Prefer being invoked after `lifeplanner-orchestrator` routing.
- **Skill (required):** `.cursor/skills/use-base-dataview/SKILL.md`
- **Rules:** `lifeplanner-core`, `module-placement`, `documentation-standards`, `clean-architecture`.
- **Table grid / columns / table panels:** route to `use-base-table`, not this agent.

## When to use

- Change `BaseDataView` regions, drawer slots, or footer visibility.
- Change `BaseDataViewPresentationRenderer` (which child structure mounts).
- Add a presentation id on the shell switcher.

## Workflow

1. Keep one public shell export: `BaseDataView`.
2. Home: `components/structures/dataview/` (`core/`, `layout/`). Never `components/core/` or `components/shared/`. Do not open a ninth collection form.
3. Do not import another Structure except the renderer mounting the active child.
4. Pure logic goes in `shared/utils/components/structures/dataview/*Helpers.ts`.
5. Footer: render for `list` and `cards`; hide for `kanban` and `calendar` when `presentation` is set (`shouldRenderBaseDataViewFooter`).
