---
'@mitumba/ui': minor
---

`MitumbaScrollbars` and `scrollbarStyles`: the shared thin, token-coloured scrollbars for inner scroll areas (menus, drawers, sheets, docks, lists), with the page scroll left native, Safari covered through `::-webkit-scrollbar`, and touch devices kept on their own overlay scrollbars. `exclude` keeps an app's own scroll element native; the colours follow `theme.palette.mode` (#630). ui-request: scrollbar-styles
