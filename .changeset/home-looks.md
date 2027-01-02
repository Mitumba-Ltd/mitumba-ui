---
'@mitumba/ui': minor
---

The home exports compared 1:1 with the chosen mockups at 375 and 1280, and the differences fixed. `SearchHero look="marketplace"` draws the chosen visitor hero: no tinted band, a 40 px (28 px on a phone) headline, small popular chips and outlined category pills with round photos. ui-request: search-hero

`StoreCard look="marketplace"` draws the chosen home shop card: a joined 120 px photo strip, a soft green initials avatar, a bold 16 px name and the new `footerLabel` line (pieces and reply time). ui-request: shop-follow-card

`UnauthenticatedState variant="banner"` is the chosen Following prompt: a green band with a round icon, the line and both actions as pills, in one row on a laptop and stacked on a phone. ui-request: signin-gate

`Shelf showArrows={false}` draws the row without the previous and next arrows, as the chosen home rows do. ui-request: shelf-row

`ImageUploader variant="grid" plain round` draws the chosen review and return photo row: 72 px round photos with a dark remove badge, a percent and bar tile while a photo uploads, and a dashed icon-only Add tile named by `addLabel`. ui-request: orders-reuse-verify

`ActionBar` draws a `message` on the light laptop bar too: the change summary at the left and `start` and `end` together at the right, the chosen profile save bar. Phone light bars are unchanged. ui-request: checkout-reuse-verify
