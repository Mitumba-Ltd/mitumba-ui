---
'@mitumba/ui': patch
---

Visually hidden text no longer widens the page. MUI read a bare `width: 1` as 100% and `margin: -1` as -8px, so the clipped status text in `StepList` (and the same style in `RaiseDisputeModal`, `SellerDisputeResponseCard`, `ShareLinkBox`, `TaskHub`, both onboarding pages and `VAZIShowcase`) was as wide as its container. They now use `1px` and `-1px`; a test scans the sources for the bare values. Issue #611. ui-request: seller-steplist-sr-width
