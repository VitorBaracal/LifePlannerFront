---
name: use-base-calendar
description: >-
  LifePlannerFront collection calendar (BaseCalendar). Use for a day, week, or
  month grid of records, alone or as the DataView calendar presentation.
---

# Use BaseCalendar

`LifePlanner.html` `#t-estrutura-calendario`. A day, week, or month grid of records. Not a date field. The guide's prototype is the visual reference. Do not paginate the grid.

## Paths

| Piece | Path |
| --- | --- |
| Export | `components/structures/calendar/core/BaseCalendar.tsx` |
| Chrome | `components/structures/calendar/layout/chrome/BaseCalendarChrome.tsx` |
| Month | `components/structures/calendar/layout/month/BaseCalendarMonthGrid.tsx` |
| Day and week | `components/structures/calendar/layout/week/BaseCalendarTimeGrid.tsx` |
| Event shell | `components/structures/calendar/layout/event/BaseCalendarEvent.tsx` |
| Props | `shared/types/app/components/structures/calendar/BaseCalendarTypes.ts` |
| Helpers | `shared/utils/components/structures/calendar/baseCalendarHelpers.ts` |
| Styles | `shared/styles/components/structures/calendar/core/BaseCalendar.css` |

## Params

`data`, `getRowId`, `getOccurrence` (`at`, optional `allDay`), `renderEvent` (the feature's event). Optional `field` (default `at`), `eventActions`, and `onMove`. Optional controlled `scale` (`day` | `week` | `month`, default month) and `anchor`.

A drop reports `{ row, rowId, field, from, to, source: 'drag' }`. The month cell keeps the clock and changes the day. The all-day band sets `allDay`. An hour cell sets that hour. The same slot does not call `onMove`. `buildCalendarFieldPatch(change)` returns `{ [field]: to.at ISO string, allDay }`. The feature persists that patch. `eventActions` is a list the feature builds. Each item has its own `onSelect`. Open and edit are those items, not a calendar action. The actions button and the right-click menu open that list.

The month shows at most three events per day, then `+ N`. Week starts on Monday. Timed events land on the matching hour from 08 to 18; `allDay` uses the band above the hours. Day uses the same time grid with one column.

## Usage

Standalone: render `BaseCalendar`. Inside DataView: pass `calendar` on the renderer when `presentation` is `calendar`. The shell hides the footer. Search and filters stay on the DataView header.

## Do not

- Use this for a form field that picks one date. That stays a Core date picker.
- Paginate the grid.
