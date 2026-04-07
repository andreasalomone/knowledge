---
title: LOCAL — The Operating System for Local Commerce (v3.0)
type: source
tags: [strategy, vision, $LOCAL, roadmap, unit-economics]
sources: [LOCAL-ECONOMY-VISION.md]
related: [local-credits, ambassador-program, referral-system, phased-roadmap, unit-economics, business-model]
updated: 2026-04-07
---

> ⚠️ **SUPERSEDED DOCUMENT.** This source uses an older economic model: 15% commission, €28 AOV, 2% L1 / 0.5% L2 referral rates, and a €50 $LOCAL ambassador sign-up bonus. All of these are outdated. The canonical model is V4 (see [[investment-memo]]): 5% commission, €25 AOV, 0.6%/0.3% referral rates, no sign-up bonus. Strategic vision and roadmap content remains valid.

Version 3.0 vision document (March 2026) proposing Local's pivot from food-delivery-only to the "Operating System for Local Commerce" — a hyper-local marketplace where any merchant can onboard as easily as creating an Instagram profile, powered by $LOCAL in-app credits.

## Core Pivot

MVP = restaurants only. General merchant architecture is designed in, activated incrementally.

$LOCAL is an in-app credit (like diamonds in a mobile game). Non-convertible to €. Earned via referrals. Fixed rate: **100 $LOCAL = €1**.

## The Flywheel

```
User joins → earns $LOCAL (referrals) →
  spends $LOCAL as discount on orders → saves money → orders more →
    refers friends (earns 2% of their orders forever) →
      friends refer friends (0.5% second-level) →
        word-of-mouth flywheel → Local becomes the default
```

> ⚠️ Contradiction: This document states referral rates as **2% L1 / 0.5% L2**. Newer sources (AARRR funnel, business canvas, investment memo) consistently state **0.6% L1 / 0.3% L2** (B2C) and **1% lifetime** (B2B ambassador). The 2%/0.5% model appears to be an earlier, superseded version.

## $LOCAL Design

| Property | Value |
|---|---|
| Type | In-app credits (non-convertible, non-transferable Phase 1) |
| Fixed Rate | 100 $LOCAL = €1 |
| Earned Via | Referral commissions, ambassador bonus |
| Spent On | Discounts on orders |
| Expiry | No expiry |

Issuance events (per this doc — see contradiction above on rates):
- Referral commission: 2% of referral's order total in $LOCAL
- Second-level referral: 0.5% of 2nd-level referral's order
- Ambassador bonus: 50 $LOCAL per merchant onboarded

$LOCAL costs €0 to issue (DB entries). Cost materialises only when redeemed as discounts — absorbed by commission margin.

## Unit Economics (AOV = €28)

> ⚠️ Contradiction: This document uses **€28 AOV** and **15% platform commission**. Newer sources (economic flywheel, business canvas, investment memo, LOCALAPP) consistently use **€25 AOV** and **5% commission**. The 15%/€28 model is superseded.

| Component | Value |
|---|---|
| GMV | €28.00 |
| Platform commission (15%) | €4.20 |
| Payment processing | (€0.91) |
| $LOCAL redemption (50% rate) | (€0.70) |
| Cloud infra | (€0.28) |
| Contribution margin | **€2.31 (8.25%)** |

Break-even: ~1,299 orders/month (~43/day). With 10 active restaurants at 6 orders/day = break-even.

## Year 1 Projection (Conservative)

| Quarter | Towns | Restaurants | Orders/month | Monthly Rev |
|---|---|---|---|---|
| Q1 | 2 | 10 | 1,800 | €7,560 |
| Q2 | 5 | 30 | 5,400 | €22,680 |
| Q3 | 10 | 60 | 10,800 | €45,360 |
| Q4 | 15 | 100 | 18,000 | €75,600 |
| **Year 1 Total** | | | **108,000** | **€453,600** |

## General Merchant System (Post-MVP)

From "Ristoratori" to "Commercianti". Business categories: Ristorante/Bar, Service Provider, Health/Wellness, Fitness, Retail. Onboarding via auto-scrape of Instagram, Google My Business, P.IVA.

## Revenue Streams

| Stream | Rate | Phase |
|---|---|---|
| Merchant Commission | 15% food / 10% services / 8% retail | MVP (food only) |
| Classified Fees | €0.49–1.99/ad | Phase 3 |
| Promoted Listings | €5–50/week | Phase 2 |
| Premium Subscriptions | €29/month | Phase 2 |

## Phased Rollout

| Phase | Scope |
|---|---|
| Phase 1 (MVP) | Restaurant-only, $LOCAL, dual balance, 2% referral |
| Phase 2 | General merchant, booking, auto-scrape, promoted listings |
| Phase 3 | Annunci, P2P $LOCAL transfers, on-chain evaluation |
| Phase 4 | Premium tiers, analytics, blockchain migration |

## North Star Question

"Would my nonna in a 10K-person town understand and trust this?" If no, simplify until yes.

## Risks

- $LOCAL confusion with crypto: Call it "crediti Local" or "punti." Never say "token."
- Referral fraud: SMS verification, minimum order thresholds, anomaly detection.
- Spreading too thin: Phase 1 = restaurants ONLY.
