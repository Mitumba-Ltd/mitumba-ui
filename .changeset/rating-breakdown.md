---
'@mitumba/ui': minor
---

Extend `RatingSummary` and `ReviewRow` for the redesigned reviews: the five bars become filter buttons with `onSelectRating` and `selectedRating` (choosing the chosen bar again reports `null`); a review can show `photos` that open through `onOpenPhoto`, a `boughtLabel`, a `helpful` toggle, and the shop's reply as the buyer sees it (`reply.storeName`, `reply.createdAtLabel`, drawn as a blockquote). ui-request: rating-breakdown
