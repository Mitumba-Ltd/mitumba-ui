---
'@mitumba/ui': minor
---

Add photo-led row looks to ConversationThreadList: `rowLook` of `list` (inbox), `mini` (side panel) or `history` (all threads), each led by the subject's photo with the other person's initial on it, then the subject, time, person, last message and unread count. History rows can be grouped with `sections` and mark the thread being read with `currentId`. New thread card fields: `photoUrl`, `counterpartInitial`, `counterpartName`, `lastMessagePreview`, `lastActivityLabel`, `stateChip`. The default look is unchanged. ui-request: thread-list-row
