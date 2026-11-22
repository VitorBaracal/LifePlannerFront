---
name: use-base-chart
description: >-
  LifePlannerFront BaseChart structure. Use when adding a chart type or
  mounting BaseChart alone or inside DataView.
---

# Use BaseChart

## Paths

| Piece | Path |
| --- | --- |
| Export | `components/structures/charts/core/BaseChart.tsx` |
| Line / bar views | `components/structures/charts/types/` |
| Types | `shared/types/app/components/structures/charts/` |
| Helpers | `shared/utils/components/structures/charts/core/baseChartHelpers.ts` |
| Type registry | `shared/enums/app/components/structures/charts/EnumBaseChartType.ts` and `EnumBaseChartTypeRegistry.ts` |

## Params

`chartType`, `data`, `xKey`, `series`, optional `config`, `height`, `showGrid`, `showLegend`, `loading`, `emptyMessage`.

Implemented types: `line`, `bar` (grouped when several series are passed), `bar-horizontal`, `bar-stacked` (100%), `area`, `gantt` (simplified timeline; the caller positions the bars and centers today), and `donut` (`slices` with id, label, value, and color; total in the center, legend with value and percent). Progress and calendar heatmap are not views yet. Mark a type implemented only in `IMPLEMENTED_BASE_CHART_TYPES` after the view is wired in `BaseChart`.

## Usage

`LifePlanner.html` `#t-graf`. Bars and lines are the default. A donut is allowed only with the guide's restrictions. No footer inside DataView. "See as table" is a table Structure composed by the screen, not an import from this package.

## Do not

- Add scatter, radar, or 3D types.
- Import timeline or calendar from this package.
