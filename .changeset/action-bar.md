---
'@mitumba/ui': minor
---

ActionBar: a bar fixed to the bottom of a page or a sheet that holds the page's actions. The light bar has a start group and an end group on a laptop (76 px high) and shares the width between two buttons on a phone (1 to 1.4 by default, or one full-width button). The dark bar shows a one-line summary of unsaved changes with Discard and Save changes, and announces the summary politely once when it opens. It publishes its height as `--action-bar-height` on the document, stays above the on-screen keyboard and the safe area, slides away when `open` is false and leaves the tab order. It never saves by itself: the buttons are the caller's. ui-request: action-bar
