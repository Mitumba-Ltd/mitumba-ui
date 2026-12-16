---
'@mitumba/ui': minor
---

`MitumbaSkeleton`: add an optional `tone` prop. `tone="default"` draws the grey shimmer, `linear-gradient(90deg, backgroundSunken, shimmer 60%, backgroundSunken)`, radius `md` unless `borderRadius` or `variant` says otherwise, with a slow opacity pulse that stops under `prefers-reduced-motion` (the block is then flat `backgroundSunken`). `tone="accent"` draws a flat `greenLight` block. With a tone the block is `aria-hidden` and takes `sx`. Without `tone` the block is unchanged. ui-request: skeleton-shapes
