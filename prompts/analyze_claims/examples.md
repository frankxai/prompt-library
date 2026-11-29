# Analyze Claims Examples

Synthetic examples with hand-written expected outputs.

### Example 1 · Product claim

**Input:** The pilot included 24 support agents. The median resolution time fell from 16 minutes to 12. Our tool caused the reduction. It is the best interface we have used.

**Expected output:**

## FACTUAL CLAIMS
1. **"The pilot included 24 support agents."** — Testability: 10/10. Check: Compare the enrollment register and attendance records. In-text evidence: none.
2. **"The median resolution time fell from 16 minutes to 12."** — Testability: 9/10. Check: Recompute medians from timestamped tickets with the same inclusion rules for both periods. In-text evidence: none.
3. **"Our tool caused the reduction."** — Testability: 5/10. Check: Compare with a control group and account for changes in case mix and staffing. In-text evidence: none.

## OPINION CLAIMS
1. **"It is the best interface we have used."** — The author expresses a preference without defining an objective criterion.

## PREDICTION CLAIMS
None identified.

## RHETORICAL DEVICES
None identified.

### Example 2 · Conditional forecast

**Input:** If two regional teams deploy by March, we expect the median wait to fall below six minutes by June. Who would settle for slow queues?

**Expected output:**

## FACTUAL CLAIMS
None identified.

## OPINION CLAIMS
None identified.

## PREDICTION CLAIMS
1. **"If two regional teams deploy by March, we expect the median wait to fall below six minutes by June."** — A conditional forecast with a June time horizon.

## RHETORICAL DEVICES
1. **"Who would settle for slow queues?"** — A rhetorical question invites agreement.
