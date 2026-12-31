---
"@mitumba/ui": minor
---

The buyer order page parts match the chosen `or-transit` A. `JourneyTimeline` gets `look="marketplace"`: 28 px dots (a filled tick, a white dot in a 3 px ring for the current step, an empty ring to do), the detail line and the time on done and current steps, the label of the open step drawn at 17 px, and the open `content` under it. `NextStepCard` gets `look="panel"` and `foot`: a tinted panel with a 24 px icon, the title, the description, the actions and a small line under them (the tone fills it). `AmountBreakdown` gets `look="statement"` and `links`: the Money card with a title, rows, a rule, the bold total, a plain note and links. `ContactCard` gets `look="details"` and `lines`: the Delivery card with a bold name and lines, no avatar or Message control (`initials` is now optional). A story reproduces the whole page at 1280 and 375. The defaults are unchanged. The item card of the page is `MediaRow` with `separated`. `OrderSummaryCard` `look="marketplace"` was compared with the cart summary of `cart-page` and matches; a story reproduces it.

ui-request: orders-reuse-verify
ui-request: checkout-reuse-verify
