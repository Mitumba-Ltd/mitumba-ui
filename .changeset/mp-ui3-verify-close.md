---
'@mitumba/ui': patch
---

Closes three marketplace verify requests with no code change. catalogue-reuse-verify: the catalogue exports were compared with the chosen mockups (variants shipped in 0.80.0); the chosen filter sheet is FilterRail, and delivery is a text line, not DeliveryBadge. account-reuse-verify: the settings and details exports were compared (variants shipped in 0.80.0, delete page in this release); the mockups draw no link-copy row, so LinkRow is not used. product-reuse-verify: the chosen product and shop mockups draw the trust score as text, not STIScoreChip.

ui-request: catalogue-reuse-verify
ui-request: account-reuse-verify
ui-request: product-reuse-verify
