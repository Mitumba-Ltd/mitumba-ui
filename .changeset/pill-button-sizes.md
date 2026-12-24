---
'@mitumba/ui': minor
---

MitumbaPrimaryButton: the pill look gains heights 34, 36, 38, 40 (with the existing 42, 44, 48 and 52), five more kinds and a leading icon by name. `variant` adds `destructive` (solid `error`), `dangerOutline` (white, `errorBorder` outline, `error` text), `onDark` and `onDarkSubtle` (for a dark bar), and `ghost` now draws a transparent pill when it has a `height`. `startIcon` draws a Material Symbols glyph before the label (19 px, 17 px at 34 to 38 px high). The new heights, the new kinds and `startIcon` use 14 px text (13 px at 34 to 38), a 7 px gap and 18 px side padding; `density="console"` gives the same to 42 to 52 px. Today's pills keep their type and padding. Every height keeps a 48 px high hit area. ui-request: pill-button-sizes
