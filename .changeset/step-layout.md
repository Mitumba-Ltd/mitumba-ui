---
'@mitumba/ui': minor
---

`StepLayout`, `StepOption` and `StepStatusRow`: a single-task step screen on the `AuthPage` shell. `StepLayout` takes `stepKey` (content cross-fades and focus moves to the heading when it changes, not with reduced motion), a brand `aside` (hidden below 900 px), an `account` chip with a Sign out menu, an optional `stage` ("Step n of N"), `title` (h1 by default, `titleLevel`), `subtitle`, and `primary` and `secondary` footer buttons. `StepOption` is a radio-semantics choice card (`role="radio"`, `aria-checked`) with `badge`, `disabled` and `disabledReason`. `StepStatusRow` is an icon, label, detail and trailing element with `neutral`, `locked` and `done` tones. Additive: `AuthPage` is unchanged. Issue #277. ui-request: step-layout
