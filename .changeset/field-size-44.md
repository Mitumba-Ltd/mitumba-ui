---
'@mitumba/ui': minor
---

MitumbaTextField and MitumbaSelect: two console sizes. `size="compact"` draws the labelled look with a 44 px field at radius 12, a 12.5 px label 6 px above it and 12 px help and error lines. `size="cell"` draws a 36 px field at radius 10 for a table cell. MitumbaTextField also gains `minHeight` and `minRows` for multiline fields, an `aria-label` for fields without a visible label, and a `counter` (`max`, `min`, `placement: 'suffix' | 'below'`) that counts grapheme clusters, only colours past `max`, never blocks typing and announces politely when the count crosses `min` or `max`. The default sizes and the 52 px labelled look are unchanged. ui-request: field-size-44
