---
'@mitumba/ui': minor
---

Add `MitumbaProgressBar`: an 8 px track (`backgroundSunken`, radius `xs`) with a `green` fill as wide as `value`, under a row with the `label` (`textStyles.label`, `textPrimary`) and the percentage (`textStyles.label`, `textSecondary`), gap `md`. `value` is clamped to 0..100; the fill eases over 200 ms, with no transition under `prefers-reduced-motion`. It is a `role="progressbar"` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`, named by the label or `aria-label`. Props: `value`, `label`, `showValue` (default true), `aria-label`, `sx`. ui-request: progress-bar
