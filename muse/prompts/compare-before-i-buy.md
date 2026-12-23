---
id: compare-before-i-buy
order: 18
title: Compare before I buy
version: 1
group: Daily work
runs_in: Muse
permission: browse
needs: []
use_when: You are about to spend money and want three honest options.
slots:
  item:
    ask: what you want to buy
    test: a USB-C microphone for recording voice notes at a desk
  country:
    ask: your country
    test: the Netherlands
  limits:
    ask: price and must-haves
    test: under 120 euros with delivery, in stock, works with a Mac without extra software
likely_failure: A blocked shop or an old price. A CNN reviewer, quoted by DataCamp, saw Amazon block Muse.
evidence:
  url: https://www.datacamp.com/tutorial/meta-muse-tutorial
  read: '2026-12-22'
test_step: Open all three links.
checks:
- Every price matches the page
- Every option is in stock and within the limits
- The links go to the product
- Nothing was put in a basket
---
# Compare before I buy

```text
Do not add anything to a basket, sign up or buy.

I want {{item}}. Delivered to {{country}}. Limits: {{limits}}

Open the shop page for every price. Give me three options in a table: product, total price with delivery, delivery date, return rule, the best reason to buy it, the best reason not to, and a link. Say when you checked each price.

Leave out anything that is out of stock or breaks a limit. If fewer than three fit, show fewer. If a page blocked you, name it.

Finish with the one you would buy and the fact that would change your mind.
```
