---
'@mitumba/ui': minor
---

Add `OptionalSection`: a dashed row (radius `control`, white, 1px dashed `border`) that is one button toggling a region of optional fields. The row: padding `basePlus` x `lg`, gap `base`, a 22 px `greenDark` icon, the title (Open Sans 700 14.5 px, `textPrimary`) and the description (13 px, weight 500, line-height 1.3, `textSecondary`) 3 px apart, and a 22 px `expand_more` chevron in `textSecondary` that turns to `expand_less` when open. The button has `aria-expanded` and `aria-controls`, its name includes the description, and focus stays on it when it opens. The children show under the row inside the same border (gap `lg`, padding `lg`) and stay mounted while closed, so their values are kept. Controlled (`open`, `onOpenChange`) or uncontrolled (`defaultOpen`). ui-request: optional-section
