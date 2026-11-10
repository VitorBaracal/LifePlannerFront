---
name: lifeplanner-chart-structure
description: >-
  LifePlannerFront chart structure specialist. Use when changing BaseChart or
  its type views. Follow skill use-base-chart.
model: inherit
readonly: false
is_background: false
---

# LifePlannerFront — chart structure

## Coordination

- **Skill (required):** `.cursor/skills/use-base-chart/SKILL.md`

## Workflow

1. One public export: `BaseChart` in `components/structures/charts/core/`.
2. Type views live under `types/`. Register availability in `EnumBaseChartTypeRegistry`.
3. Standalone: the chart draws the question. Inside DataView: header holds period and filters; do not paginate the chart.
4. Do not import other Structures. Skip scatter, radar, and 3D.
