---
title: Referral System
type: concept
tags: [referral, growth, distribution, incentives, viral]
sources: [investment-memo, aarrr-funnel, business-canvas, local-economy-vision]
related: [local-credits, ambassador-program, flywheel, unit-economics]
updated: 2026-04-07
---

The referral system turns every Local user into a permanent micro-affiliate — earning $LOCAL credits on friends' orders forever. It is not a points program; it is a revenue-sharing model with a permanently variable CAC. The platform's customer acquisition cost is zero until a transaction occurs, then it's a fixed percentage of the revenue that transaction generates.

## Structure

| Level | Who | Reward |
|---|---|---|
| L1 | You refer Alice | **0.6%** of every order Alice places, forever |
| L2 | Alice refers Bob | **0.3%** of every order Bob places, forever |
| B2B Ambassador | You onboard Luigi's Pizza | **1%** of Luigi's Pizza's total Local revenue, forever |

All rewards paid in $LOCAL. Fixed rate: 100 $LOCAL = €1.

> ⚠️ Contradiction: LOCAL-ECONOMY-VISION.md (v3.0) and branding-framework-it state **2% L1 / 0.5% L2**. The investment memo, AARRR funnel, and business canvas consistently use **0.6% L1 / 0.3% L2**. The 0.6%/0.3% rates are the canonical V4 model.

## Implementation

- Each registered user receives a unique 6-character referral code
- $LOCAL credits accrue **only when a referred user's order reaches `delivered` status** — not on sign-up
- One-time code application enforced in `apply_referral_code` RPC with idempotency keys
- SMS OTP verification required before any $LOCAL can be earned
- Phase 2: anomaly detection + minimum order thresholds

## Financial Impact

All referral + ambassador payouts funded from the **1.5% community pool** (30% of the 5% gross commission). Expected real outflow: ~0.315% of GMV (realistic network density). Maximum: 1.5% (by design, self-liquidating).

At 5,000 orders/month per venue at €25 AOV = €125,000 GMV:
- Max pool allocation: €1,875
- Expected actual outflow at 0.315%: ~€394
- Surplus retained on platform: ~€1,481

## Why "Forever" is the Key Differentiator

Other platforms offer one-time referral bonuses. Local pays forever — every order a referred person ever places earns the referrer a cut. This creates:
- **Compounding income** for active referrers (Digital Bridge persona)
- **Permanent alignment** between referrer and platform
- **Social proof** ("I earn from Alice's orders, so I want her to keep ordering")
- **Deep switching costs** (leaving Local = losing your entire referral income stream)

The "forever" structure is what makes the flywheel self-sustaining rather than a one-time acquisition spike.
