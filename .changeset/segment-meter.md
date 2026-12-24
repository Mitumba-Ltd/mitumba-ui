---
'@mitumba/ui': minor
---

SegmentMeter: a row of short bars that shows how far along something is or how a whole splits up. Equal mode draws `total` segments with `filled` of them green, an optional current segment in warning or error, fixed (16 x 6, 22 x 8) or shared widths, and a caption before, after or below; it is a progressbar, or a meter with `kind="usage"`, with values clamped to the range and the caption as the value text. Proportional mode draws parts as percentages of their sum on a 14 px bar named by its parts, skips a zero part and keeps it in the legend. ui-request: segment-meter
