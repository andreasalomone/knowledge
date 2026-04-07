---
title: Ambassador Program
type: concept
tags: [ambassador, b2b, distribution, growth, incentives]
sources: [investment-memo, aarrr-funnel, business-canvas, local-economy-vision]
related: [referral-system, local-credits, unit-economics, flywheel]
updated: 2026-04-07
---

The Ambassador Program turns any Local user into a B2B sales agent for onboarding local merchants. Ambassadors earn a perpetual 1% of the merchant's total Local revenue plus a sign-up bonus in $LOCAL — creating a decentralized, zero-fixed-cost sales force that scales geographically with no HQ overhead.

## How It Works

1. Any registered consumer can become an ambassador.
2. They pitch a local restaurant/merchant and complete onboarding (menu + bank account setup, ~5 minutes via AI menu ingestion).
3. On successful onboarding: **€50 $LOCAL sign-up bonus** (50 $LOCAL = €0.50 — see note below).
4. Ongoing: **1% of that merchant's total Local revenue, permanently**, accrued via `accrue_commission_v1` RPC.
5. Earnings compound as the merchant grows and processes more orders.

> ❓ Gap: The investment memo states "€50 $LOCAL bonus" which could mean 50 $LOCAL (= €0.50) or €50 worth = 5,000 $LOCAL. LOCAL-ECONOMY-VISION states "50 $LOCAL per merchant onboarded." Clarification needed on the actual bonus size.

## Economics

| Scenario | Monthly Orders | GMV | Ambassador Monthly Earn |
|---|---|---|---|
| Small venue | 150 | €3,750 | €37.50 in $LOCAL |
| Growing venue | 500 | €12,500 | €125.00 in $LOCAL |

Ambassador earnings are funded from the 1.5% community pool (itself 30% of the 5% commission). Maximum pool outflow from ambassador + referral commissions combined = 1.5% of GMV.

## Why This Is the Moat

- **CAC = €0 until transaction occurs** — then a fixed % of the revenue it generates.
- The ambassador's financial incentive is permanently aligned with merchant success.
- Once a merchant is "brought in" by a local user for a lifetime revenue share, switching to a 30%-commission competitor has an effective switching cost of 100% — the ambassador would lose their income stream.
- Competitors must not just replicate the app — they must buy out the community's accumulated equity.

## Anti-Fraud

- Commission credited only when referred merchant's orders reach `delivered` status.
- SMS OTP required before earning.
- Anti-sybil detection planned (Phase 2).
- Minimum order thresholds before credits activate.
