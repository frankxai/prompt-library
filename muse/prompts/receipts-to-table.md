---
id: receipts-to-table
order: 20
title: Turn receipts into a table
version: 1
group: Daily work
runs_in: Muse
permission: draft
needs:
- Email
use_when: At the end of the month, before you do your books.
slots:
  period:
    ask: the first and last day
    test: 1 to 30 November 2026
likely_failure: One wrong amount that looks right. Totals need your own check.
test_step: Check five rows against the emails and add up one currency yourself.
checks:
- Five random rows match the emails
- The total per currency is right
- Missing VAT is empty, not calculated
- You could find and open the file
---
# Turn receipts into a table

```text
Do not send, forward, label or delete anything. Do not open websites. Use only the receipts in my email.

Period: {{period}}

Make a spreadsheet with one row per receipt: date, seller, total, currency, VAT if it is shown, what it was for, and a link to the email. Copy amounts exactly as printed. Do not convert currencies or work out missing VAT. Leave the cell empty.

Under it give me:
- The number of receipts and a total per currency
- Possible duplicates
- Emails that mention a payment but have no receipt

Do not decide what is tax-deductible. Tell me where you saved the file.
```
