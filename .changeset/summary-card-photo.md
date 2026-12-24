---
'@mitumba/ui': minor
---

SummaryCard: a photo mark and two appearances. A row's `photo` (`src`, `size`, `fallbackIcon`) draws a decorative rounded-square photo (`object-fit: cover`, `alt=""`, fixed width and height so nothing moves while it loads) in place of `leading`; when `src` is missing or fails to load it draws the fallback icon (default "image") in `earthDark` on `earthLight` in the same box. `appearance="strip"` is a grey strip (padding 10 12, radius 14, photo radius 10, title 14 px) and `appearance="card"` a white card (padding 12, radius 16, photo radius 12, title 15 px); both keep the one-line second line with an ellipsis. `leading` is now optional. The default look is unchanged. New type: `SummaryPhoto`. ui-request: summary-card-photo
