---
'@mitumba/ui': minor
---

Add `ReviewReasons`: the reasons a reviewer gave for sending an application back, one card per part. A `ul` of cards on `warningLight` with a 1px `warningBorder` border (the chosen design's #F6D3A8), radius `xl`, padding `basePlus` x `lg`, gap `md`, `mdPlus` apart. Each card has the part's `title` as a heading (`headingLevel`, default 3), an underlined `fixLabel` link named with its part ("Fix Proof of stock", 48 px hit area) that calls `onFix(id)`, and the `reason` as plain text in `warningText`. A reason in `fixedIds` shows a 20 px filled `check_circle` in `greenDark` and `fixedLabel` instead of the link. The title is Manrope 800 15 px, the reason 14 px at line height 1.45 and Fix 14 px at 1.2, as in the chosen design. ui-request: review-reasons
