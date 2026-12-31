---
"@mitumba/ui": minor
---

`NotificationItem` gets the chosen marketplace feed looks (`nf-feed` C, `nf-actions` A) as additive props. `look="feed"` draws a round photo, initials or icon lead (`lead`), the bold title, the time at the top right on a laptop and under the body on a phone, an unread dot, and the actions as pills where the first is filled while the row is unread. `look="compact"` draws the one-line row of the "Everything else" list, with a 36 px lead, the title and time, and the first action at the right on a laptop or a chevron on a phone. `timeLabel` replaces the relative time. `NotificationGroup` gets `tone="needs-you"` (a tinted block with a bolt and "Needs you (3)") and `tone="list"` (a white card with an uppercase heading). The defaults keep today's rows and groups.

ui-request: notification-feed-rows
ui-request: notification-feed-item
