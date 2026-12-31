---
"@mitumba/ui": minor
---

`ParcelTrack` now draws the chosen "Route and history" layout: the piece with its photo and a status tag, a route line with named stops and their times (`stops`), the history as icon tiles with the time at the right (`icon`, `detail`, `atShortLabel` per event), a collect card with the code hint, Directions and Call actions, and a help panel (`help`). On wide screens the collect and help panels sit in a column at the right. Existing props keep working: without `stops` the route shows `from`, the latest event and `to`; the collect code is now inside a tinted box, and the old `labels.from`/`labels.to` are no longer drawn.

ui-request: parcel-track
