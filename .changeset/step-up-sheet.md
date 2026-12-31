---
'@mitumba/ui': minor
---

Add `StepUpSheet` and `StepUpProvider`: the sheet that asks a signed-in person to confirm it is them without leaving the page (passkey, authenticator code, text message code or backup code), with loading, wrong code, locked, expired, offline and no-method states, and the provider that installs it as the SDK's step-up handler.

ui-request: step-up-sheet

Closes #606
