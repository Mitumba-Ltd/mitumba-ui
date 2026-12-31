---
"@mitumba/ui": minor
---

`ReceiptSheet` now draws the chosen "A sheet" receipt: a title bar with close, then a body heading (`docTitle`) with a `subtitle` (order and invoice) and `paidLines` at the right, item rows with a photo and a `detail` line, fee rows with bold values, a bold total, a `note` in small print, and the actions in a row where a `primary` action is filled and takes the remaining width. The side sheet is 480 px with the deep shadow; on a phone it is a bottom sheet with a handle. Shop names are headings only when there is more than one shop. Existing props keep working; `paidWith` is drawn as a row only when `paidLines` is not given.

ui-request: receipt-sheet
