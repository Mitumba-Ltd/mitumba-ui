---
'@mitumba/ui': minor
---

`DisputeAnswerCard` can decline the shop's proposal: new optional `onDecline`, `declineReasons`, `declining`, `declinedLabel`, `revisedLabel` and `labels.decline`. Decline opens a confirm step with reason chips and an optional note, and calls `onDecline` only on confirm. ui-request: dispute-answer-decline. Issue #626.
