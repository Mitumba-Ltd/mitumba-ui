---
'@mitumba/ui': minor
---

Add SearchField and SortButton. SearchField is an inline filter pill (36, 38, 40 or 42 px high, white or on the page background) that filters a list on the page: a `searchbox` named by its label, a clear button that keeps focus in the field, Escape to clear, no submit and no keyboard hint, with an optional `debounceMs`. SortButton is a 40 px pill that shows the current sort and opens a menu of radio items with the chosen one checked, with `aria-haspopup="menu"` and a name that includes the current sort. ui-request: search-field
