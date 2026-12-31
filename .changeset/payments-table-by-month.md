---
"@mitumba/ui": minor
---

`PaymentsTable` now draws the chosen "Table by month": the totals as one summary line (one value per currency, never summed), month chips (buttons with `aria-pressed`) instead of a select, and a table with uppercase headers whose columns default to date, invoice, paid with and amount (`columns` brings back shops, status and the receipt link). On a phone it is a list of rows with a round method tile (`methodIcon`), `invoice · date`, a `detail` line, the method and the amount; a row with `receiptHref` links as a whole, and a row that is not paid shows its status tag. The summary and chips are left out of the phone list unless `filterInList`. Migration: pass `columns={['number', 'date', 'shops', 'method', 'amount', 'status', 'receipt']}` for the old table.

ui-request: payments-month-table
