---
"@mitumba/ui": minor
---

`BaleBuyBox` gets the two chosen contracts through `layout`. `layout="two-ways"` is the bale page's "Two ways to buy" card (`wb-detail` C): a green Buy now panel with the price, a line and Order, beside an Ask for a price panel with a line and an outlined Ask; on a phone the two stack and the price sits beside "Buy now". `layout="checkout"` is the one-card checkout (`wb-order` B): the bale with its photo, line and total, edit chips that open the app's editors, a full-width pay button and a note under the card. Without `layout` the stacked box is unchanged. `BaleBuyBoxProps` is now the union of `BaleBuyBoxStackedProps`, `BaleBuyBoxTwoWaysProps` and `BaleBuyBoxCheckoutProps` (all exported, with `BaleBuyAction`). `BaleCard` is unchanged.

ui-request: bale-buy-box
