---
"@mitumba/ui": minor
---

The buyer orders list matches the chosen `or-list` D and its phone rows. `MediaTable` fixes a fixed-layout bug: with a lead photo the lead column took half of the width left over, so the title sat far from the photo and the last column ran past the card; the lead and each column now have their own width, the first head label is left aligned, and the last column has 18 px of padding. `OrderCard` gets `look="marketplace"` with `shopName`, `dateLabel`, `statusChip`, `progress`, `nextLabel` and `nextTone`: a flat card with a 60 px photo, the title, "shop · #order · date", a seven-step track and the next line. `AccordionSteps look="cards"` now draws closed and later steps like the chosen checkout: 28 px grey number badges, 17 px titles, 14 px by 20 px padding, and the open step with 17 px title and 16 px by 20 px padding. Stories reproduce the orders table with `StatusChip`, the phone rows and the checkout steps. `StatusChip` with `icon` and `dot={false}` matches the status pills of the table.

`MediaRow` gets `titleTagWrap` for the chosen returns list (`nr-returns` A): the tag drops under the title and the meta line wraps on a narrow row; the default is unchanged.

ui-request: orders-reuse-verify
ui-request: checkout-reuse-verify
