---
'@mitumba/ui': patch
---

`StepUpProvider`: the client types it asks for now accept the platform SDK's `StepUpGrant` (the grant type no longer demands an index signature), so `<StepUpProvider client={sdk}>` type-checks.

`OTPInput` (boxes): a code the parent cleared after a refusal can be completed again, so a second try fires `onComplete`.
