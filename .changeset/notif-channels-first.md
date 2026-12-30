---
'@mitumba/ui': minor
---

NotificationPreferencesGrid: a `channels-first` layout with a master switch per channel (`channelEnabled`, `onChannelChange`, `channelSummary`), then one card per category. A channel master only gates delivery: it never changes the category switches, which are greyed while the channel is off. ui-request: notification-channels-first
