---
'@mitumba/ui': minor
---

HeldOrderRow: a row for one order whose money is held. The item's 48 px photo (decorative, falling back to `fallbackIcon`, default "image", in `earthDark` on `earthLight` when it is missing or fails to load), the title and a second line (`buyer` and `deliveredText` joined by " · "), each on one line with an ellipsis, then the amount, formatted with the nearest `MitumbaFormatProvider` money format, over a chip (`heldLabel`) in `warningText` on `warningLight`. A white card with a 1 px `divider` border, radius 18, padding 14 by 20 (16 with `compact`, or under the `md` breakpoint when `compact` is unset). With `onPress` the whole row is a native button with a hover fill and a 2 px focus ring; without it the row is static. ui-request: held-order-row
