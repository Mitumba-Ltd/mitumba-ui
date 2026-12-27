---
'@mitumba/ui': minor
---

ui-request: inbox-avatars-prefetch. `ConversationThreadCard.counterpartAvatarUrl`, `ProfileSidePanel.avatarUrl` and `PersonChip.avatarUrl` show the other person's profile photo (lazy loaded, initials when absent or broken). `ConversationThreadList` gains `onPrefetchThread` (called on row hover and focus) and moves focus between rows with ArrowUp, ArrowDown, Home and End.
