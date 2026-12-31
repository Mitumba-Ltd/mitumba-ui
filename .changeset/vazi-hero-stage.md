---
"@mitumba/ui": minor
---

`VAZIHeroSpotlight` gets `look="stage"`, the chosen marketplace feed (`vz-feed`): one look at a time. On a laptop, the VAZI flag with "Look 01 of 20 · name", a staggered row of up to five model photos (`outfit.photos`, the middle one largest) and a floating "This look" panel with the pieces (`item.detail`), the total and Shop this look. On a phone, a full-bleed photo with a bottom sheet (piece count and total, thumbnails, Shop this look, "swipe for next") and a progress rail. New props: `activeIndex`, `defaultIndex`, `onIndexChange`, `lookCount`, `labels`; the look changes by swipe or arrow keys. The default look is unchanged.

ui-request: vazi-reuse-verify
