---
'@mitumba/ui': patch
---

ConversationThreadList: `conversationId` is now optional. Omit it for a list that spans conversations (one row per buyer); the mismatch check only runs when it is given.
