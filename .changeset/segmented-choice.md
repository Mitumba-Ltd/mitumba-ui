---
'@mitumba/ui': minor
---

Add `SegmentedChoice`: two or three choices side by side, each a box with a `title` and one `description` line; one is chosen. A radio group (`role="radiogroup"` named by `label`, shown above when `showLabel`; each option a `role="radio"` button with `aria-checked`), one tab stop, arrow keys move and choose. The grid has one column per option with gap `md` at every width. An option is padded `base` x `basePlus`, radius `control`, 1px `border` on white, at least 48 px high; the chosen one has a 2px `greenDark` border and a `greenTint` fill (the chosen design's #F6FBF7; the contract named `greenLight`). The title is 14.5 px at weight 700 and line height 1.2, the description 12.5 px at 1.3 with a 3 px gap, as in the chosen design. ui-request: segmented-choice
