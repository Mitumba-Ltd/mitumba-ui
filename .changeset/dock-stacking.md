---
'@mitumba/ui': minor
---

FloatingChatDock stacks on the MUI theme scale (one below `theme.zIndex.modal`, so above app bars and drawers and below dialogs) instead of the token scale, takes optional `zIndex` and `topInset` props, and is never taller than the room under the app's top bar, so its header cannot slide under it.
