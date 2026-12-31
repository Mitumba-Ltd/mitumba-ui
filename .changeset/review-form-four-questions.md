---
"@mitumba/ui": minor
---

`ReviewForm` is rebuilt to the chosen "Four questions" form with "Photos in the form": a piece card (`piece.subtitle`, `piece.meta`), yes or no questions as thumb pills (`questions`, `value.answers`), one overall star rating (`value.overall`), and an "Add a comment or photos" link that opens a comment box and a row of 72 px photos with remove buttons, an upload tile with its percent and bar, and an inline error with ways to fix it (`uploads[].actions`). Submit waits for the overall stars. Migration (breaking for the old value): `pieceRating`, `shopRating`, `matchedPhotos` and `onTime` are replaced by `answers` and `overall`; `shopName` is gone (put the shop in `piece.subtitle`); the labels are now `yes`, `no`, `overall`, `star`, `more`, `comment`, `commentPlaceholder`, `photosHint`, `addPhotos`, `removePhoto`, `uploading`, `submit` and `rateOverall`. New type `ReviewUpload`.

ui-request: review-form
