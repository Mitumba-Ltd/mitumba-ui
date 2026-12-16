---
'@mitumba/ui': minor
---

Add `LegalLinks` and `AgreeLine`. `LegalLinks` is a `nav` (named by `aria-label`) of plain anchors in the order given: a wrapping row, gap `sm` x `lgPlus`, `textStyles.bodySm` in `textSecondary` (white with `tone="onGreen"`), underlined at a 3 px offset in the link colour at 45%, each with a 48 px high hit area and a 2 px `greenDark` focus outline. `AgreeLine` is a `textStyles.bodySm` sentence built from text and link `segments`; links are `textPrimary`, weight 700, underlined at a 3 px offset. Neither adds links of its own or reads any consent state. ui-request: legal-links
