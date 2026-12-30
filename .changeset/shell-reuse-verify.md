---
'@mitumba/ui': minor
---

Compare the reused exports with the chosen shell at 1:1 and add the variants that were missing, all backwards compatible: `CountBadge` `onIcon` (2 px ring, heading font, 800), `NotificationBell` `appearance="shell"` (44 px round bell, dark green badge), `MitumbaSearchBar` `variant="shell"` (44 px round field on the page background), `MitumbaAvatar` `appearance="soft"` (light green fill, dark green initials), `FloatingChatDock` `headerStyle="inbox"` (bubble mark, unread pill, rounded all round). `MitumbaModal` sheet already matched, so it only gains a story. ui-request: shell-reuse-verify
