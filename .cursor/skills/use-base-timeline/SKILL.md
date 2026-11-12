---
name: use-base-timeline
description: >-
  LifePlannerFront timeline structure (BaseTimeline). Use for records in
  sequence: vertical, horizontal, agenda, or duration span.
---

# Use BaseTimeline

`LifePlanner.html` `#t-estrutura-timeline`. Records in sequence: vertical, horizontal, agenda, or a duration span. Not a chart and not the calendar grid. Do not paginate the sequence.

## Paths

| Piece | Path |
| --- | --- |
| Export | `components/structures/timeline/core/BaseTimeline.tsx` |
| Props | `shared/types/app/components/structures/timeline/BaseTimelineTypes.ts` |
| Helpers | `shared/utils/components/structures/timeline/baseTimelineHelpers.ts` |
| Styles | `shared/styles/components/structures/timeline/core/BaseTimeline.css` |

## Params

`data`, `getRowId`, `renderItem` (the feature's item), optional `dateField`, optional `itemActions`, optional `onItemActivate`. `type` is controlled when passed; otherwise the switcher inside the structure starts at `vertical`.

`getDate` positions vertical, horizontal, and agenda markers. `getSpan` (`start`, optional `end`) is required for `span`; a missing end is one day. Vertical and agenda read newest first. Horizontal and span read oldest first. Agenda writes empty days between the first and last marker. `itemActions` is a list the feature builds. Each item has its own `onSelect`. Open and edit are those items, not a timeline action. The structure does not call the API.

## Usage

Standalone: render `BaseTimeline`. Inside DataView: pass `timeline` on the renderer when `presentation` is `timeline`. The shell hides the footer. Search and filters stay on the DataView header. The type is not a DataView presentation.

## Do not

- Use this for a chart or for the day/week/month grid.
- Paginate the sequence.
