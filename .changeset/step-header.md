---
'@mitumba/ui': minor
---

Add `StepHeader`: the line above a step title. A row with the text, from the `label` template (default "Step {step} of {total} · {name}"), in `textStyles.eyebrow` upper-cased by CSS in `textSecondary`, and one `aria-hidden` dot per step on the right: 8 px high, radius `xs`, 5 px apart, the current one 24 px wide and the others 8 px, `greenDark` up to and including the current step and `border` after it. The text is a paragraph, not a heading. ui-request: step-header
