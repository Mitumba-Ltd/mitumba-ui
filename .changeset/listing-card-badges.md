---
'@mitumba/ui': minor
---

Extend `ListingCard` for the redesigned browse grids with optional props: `flagText` (a flag over the photo), `wasPriceLabel` and `dropPercentLabel` (struck earlier price and a green drop tag), `metaLine`, `shop` (avatar, name, rating, link), `status` (`sold` dims the photo and adds a Sold chip, `not-orderable` mutes the price) with `statusLabel`, and `saveState` (a heart that is a toggle with `aria-pressed`, or `hidden`). Without them the card looks as before. ui-request: listing-card-badges
