---
'@mitumba/ui': minor
---

Add `SummaryCard` and `SummaryMark`: a grey box (a `ul`, gap `base`, padding `lg` x `lgPlus`, radius `card`, `background` fill, 1px `divider`) with one row per entry and a 1px `divider` rule between rows. A row has the `leading` mark, gap `base`, centred: a string draws that Material Symbols glyph at 20 px in `textSecondary` with the title in Open Sans 500 14 px at line-height 1.35; any other node (for example `SummaryMark`, a 46 px `earthLight` square with radius `control` and `earthDark` initials in `textStyles.titleSm`) is drawn as given with the title in `textStyles.titleSm` and an optional second line (13.5 px, weight 500, line-height 1.3, `textSecondary`, one line with an ellipsis) 4 px under it. Rows with `onEdit` show an edit button styled as an underlined `greenDark` link (14 px, weight 700, 3 px offset) named "<editLabel> <title>", with a 48 px hit area. ui-request: summary-card
