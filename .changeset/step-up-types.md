---
'@mitumba/ui': patch
---

`StepUpProvider`: the client types it asks for now accept the platform SDK's `StepUpGrant` (the grant type no longer demands an index signature), so `<StepUpProvider client={sdk}>` type-checks.
