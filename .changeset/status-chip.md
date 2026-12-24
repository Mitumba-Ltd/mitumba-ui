---
'@mitumba/ui': minor
---

Add StatusChip, DeadlineChip and CountBadge: three read-only labels. StatusChip names a state, role or kind in three sizes (24, 22 and 20 px), as a pill or a tag, with an optional dot or leading icon, and over a photo if needed. Its tones are done, info, warn, earth, muted, error and neutral, plus `sold` and `removed`, which use the `chipSold` and `chipRemoved` tokens. DeadlineChip draws a worded time as overdue, urgent, calm or quiet. CountBadge draws a small round number in warn, soft or unread tones, hides itself at 0, caps at `max` and reads an optional label to screen readers. None of them has a role, a tab stop or a click. ui-request: status-chip
