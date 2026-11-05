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
| Type registry | `shared/enums/app/core/EnumBaseChartType.ts` and `EnumBaseChartTypeRegistry.ts` |

## Params

`chartType`, `data`, `xKey`, `series`, optional `config`, `height`, `showGrid`, `showLegend`, `loading`, `emptyMessage`.

Implemented types: `line`, `bar` (grouped when several series are passed), `bar-horizontal`, `bar-stacked` (100%), and `area`. Progress, calendar heatmap, and donut are not views yet. Mark a type implemented only in `IMPLEMENTED_BASE_CHART_TYPES` after the view is wired in `BaseChart`.

## Usage

Standalone: render `BaseChart` with its params. Inside DataView: pass `chart` on the renderer when `presentation` is `chart`. The shell hides the footer. The period control stays on the DataView header. Offer a table alternative for accessibility when a screen is chart-only; that table is the table Structure, composed by the screen, not imported by `BaseChart`.

## Do not

- Add scatter, radar, or 3D types.
- Import timeline or calendar from this package.
