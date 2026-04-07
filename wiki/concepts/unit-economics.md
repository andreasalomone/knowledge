---
title: Unit Economics
type: concept
tags: [financials, unit-economics, commission, margins, break-even]
sources: [investment-memo, economic-flywheel, business-canvas, local-economy-vision]
related: [business-model, local-credits, zero-rider-model, ambassador-program]
updated: 2026-04-07
---

Local's unit economics are defined by its zero-rider structure: no logistics cost means ~75% gross margins at scale, with break-even achievable at just 50 orders/month per venue. The canonical financial model is the V4 model from the investment memo (AOV €25, 5% commission).

> ⚠️ Contradiction: LOCAL-ECONOMY-VISION.md (v3.0) models **€28 AOV and 15% commission** — significantly different figures producing very different margins. All other sources (economic flywheel, business canvas, investment memo, LOCALAPP) use **€25 AOV and 5% commission**. The V4 model (investment memo) is canonical. The 15%/€28 model appears superseded.

## Per-Order Economics (Canonical V4, AOV €25)

| Line Item | Amount | % of GMV |
|---|---|---|
| Restaurant Net | €23.75 | 95% |
| Platform Commission (5%) | €1.25 | 5% |
| Consumer Service Fee | +€0.67 | flat |
| Community Pool (1.5% of GMV) | (€0.375) | outflow |
| Stripe Processing | ≈(€0.63) | absorbed by fee |
| **Platform Net Revenue** | **≈€0.875 + pool surplus** | **~3.5%+** |

**Gross margin: ~75%.** Net contribution per order: €0.93 (from economic flywheel doc).

## Break-Even

Per venue: **50 orders/month** at €25 AOV.

| Monthly Orders | Gross Revenue | EBITDA | Margin |
|---|---|---|---|
| 50 | €82.50 | ~€0 | 0% |
| 100 | €165 | €60 | 36% |
| 500 | €825 | €522 | 63% |
| 1,000 | €1,650 | €1,170 | 71% |
| 5,000 | €8,250 | €6,234 | 75% |

## Commission Structure

- **Gross commission:** 5% of menu price
- **Community pool:** 1.5% of GMV (30% of gross commission) → funds referral + ambassador rewards
- **Net platform margin:** 3.5% of GMV

Expected real pool outflow: ~0.315% of GMV (realistic network density / referral rates). Maximum: 1.5% (by design). Surplus stays on platform.

## $LOCAL Redemption Impact

| Redemption Rate | Net Contribution |
|---|---|
| 30% (best case) | ~€1.00+ per order |
| 50% (base case) | €0.93 |
| 100% (worst case) | still positive |

Even at 100% redemption, every order is profitable.

## Fixed Cost Structure (Monthly, Lean)

| Item | Cost |
|---|---|
| Cloud infrastructure | ~€500 |
| Founder salary (modest) | ~€2,000 |
| Tools & services | ~€500 |
| **Total** | **~€3,000/month** |

Platform-level break-even: ~1,300 orders/month (~43/day) across all venues.

## Year 1 Projections (Conservative, from LOCAL-ECONOMY-VISION — note uses 15% model)

Q1: 2 towns, 10 restaurants, 1,800 orders/month → €7,560 revenue
Q4: 15 towns, 100 restaurants, 18,000 orders/month → €75,600 revenue
Year 1 Total: 108,000 orders → €453,600 revenue (under 15% model)

> ❓ Gap: A Year 1 projection using the canonical 5% model (not 15%) has not been found in the source documents. This would be useful to calculate.
