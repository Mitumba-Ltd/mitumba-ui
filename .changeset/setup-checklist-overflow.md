---
'@mitumba/ui': patch
---

SetupChecklist: no more sideways scroll on a phone. The spoken status after each item's title (", done", ", checking") was drawn as an absolutely positioned span whose `width` and `height` were the number 1, which MUI reads as 100%, and no ancestor was positioned, so the span was as wide as the page. The span is now 1 x 1 px and each item that holds one (`tiles`, `list` and `accordion`) is `position: relative`. At 320 and 375 px no variant is wider than its parent; the look at widths that already fit is unchanged. ui-request: setup-checklist-overflow
