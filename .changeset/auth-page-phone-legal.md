---
'@mitumba/ui': minor
---

Add an optional phone path and optional legal links to `AuthPage`, both off by default so existing consumers are unchanged. `phoneAuth` adds a link on the sign-in and sign-up views that switches to a phone number step (a labelled `PhoneInput`, calling code from `dialCode` or the format context, `onPhoneSubmit`) and then, when the consumer sets `phoneStep="code"`, a six-box `OTPInput` code step (`onPhoneVerify`, `phoneResendIn`, `onPhoneResend`, `onPhoneChangeNumber`). All strings of the path can be replaced with `phoneLabels` (type `AuthPagePhoneLabels`). `legalLinks` and `legalLinksLabel` render `LegalLinks` under the sign-in and sign-up forms. ui-request: auth-page-phone-legal
