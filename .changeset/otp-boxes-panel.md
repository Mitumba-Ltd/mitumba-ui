---
'@mitumba/ui': minor
---

OTPInput (`variant="boxes"`): a code panel. `label` puts text above the boxes and names the field (aria-labelledby); `errorText` shows an error line under the boxes (role="alert", id `errorId` or a generated one, in aria-describedby) and draws the boxes in the error state; `surface="panel"` draws a grey panel (padding 14 16 16, radius 16, 1 px divider) around the label, boxes, footer and error; `footerLayout="row"` puts the countdown, or the resend link once it reaches 0:00, on the left and the change-number link on the right of one 13.5 px row under the boxes. Without these props the field looks and behaves as before. ui-request: otp-boxes-panel
