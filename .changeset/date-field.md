---
'@mitumba/ui': minor
---

Extend `MitumbaDatePicker` with `labelPlacement="above"`: the labelled date field. The label sits above a 52 px field (radius `control`, 1px `border`, 2px `greenDark` on focus, 2px `errorDark` on error) holding a typeable date in the order and with the separator of the locale of `useMitumbaFormat().money.locale` (for example "14 / 03 / 1994") and a 21 px `calendar_month` button in `textSecondary` (48 px hit area, named by `chooseLabel`, default "Choose date"). The calendar opens from the button and from Alt+Down as a labelled dialog with arrow-key, Home, End and PageUp/PageDown navigation, month and year buttons, a locale first day of the week and day names. New optional props: `help`, `error`, `minDate`, `maxDate`, `id`, `placeholder`, `chooseLabel`, `previousMonthLabel`, `nextMonthLabel`, `previousYearLabel`, `nextYearLabel`. The default `inside` look is unchanged. ui-request: date-field
