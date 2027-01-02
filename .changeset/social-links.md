---
'@mitumba/ui': minor
---

`SocialLink` and per-network `InstagramLink`, `FacebookLink`, `XLink`, `WhatsAppLink`, `TikTokLink`: plain anchors (they render on the server and work with JavaScript off) with the networks' current marks (Simple Icons, CC0; X is the current X mark), an accessible name from `label`, a visible focus ring, a 44 px target (`size="compact"` is 36 px) and `neutral` or `brand` tone. One path constant per network, so a bundler keeps only the marks it imports. Issue #271. ui-request: social-links
