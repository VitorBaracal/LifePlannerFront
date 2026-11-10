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
| Props | `shared/types/app/components/structures/calendar/BaseCalendarTypes.ts` |
| Helpers | `shared/utils/components/structures/calendar/baseCalendarHelpers.ts` |
| Styles | `shared/styles/components/structures/calendar/core/BaseCalendar.css` |

## Params

`data`, `getRowId`, `getOccurrence` (`at`, optional `allDay`), `renderEvent`. Optional controlled `scale` (`day` | `week` | `month`, default month) and `anchor`.

The month shows at most three events per day, then `+ N`. Week starts on Monday. Timed events land on the matching hour from 08 to 18; `allDay` uses the band above the hours.

## Usage

Standalone: render `BaseCalendar`. Inside DataView: pass `calendar` on the renderer when `presentation` is `calendar`. The shell hides the footer. Search and filters stay on the DataView header.

## Do not

- Use this for a form field that picks one date. That stays a Core date picker.
- Paginate the grid.
