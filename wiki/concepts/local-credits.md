---
title: $LOCAL — In-App Credits System
type: concept
tags: [local-credits, incentives, referral, loyalty, tokenomics]
sources: [local-economy-vision, investment-memo, aarrr-funnel, business-canvas, economic-flywheel]
related: [referral-system, ambassador-program, unit-economics, flywheel, business-model]
updated: 2026-04-07
---

$LOCAL is Local's in-app credit system — the economic engine that turns every user into a financially-incentivised participant in their town's commerce. Non-convertible to euros, earned via referrals and ambassador activity, spent as order discounts. Fixed rate: **100 $LOCAL = €1**.

## Design

| Property | Value |
|---|---|
| Type | In-app credits (non-convertible, non-transferable in Phase 1) |
| Fixed Rate | **100 $LOCAL = €1** |
| Earned Via | Referral commissions, ambassador bonuses |
| Spent On | Discounts on orders at checkout |
| Expiry | None |
| Transferable | No (Phase 1) |
| Convertible to € | No |

Display: "$LOCAL balance: 2,800 (≈ €28.00)"

At checkout: toggle "Usa $LOCAL" → balance converted at 100:1 and deducted from total. Max discount: up to 100% of order total (configurable per tenant).

## Issuance Events (Current V4 Model)

| Event | Amount |
|---|---|
| L1 Referral (consumer invites friend) | **0.6%** of friend's every order, forever |
| L2 Referral (friend invites their friend) | **0.3%** of their orders, forever |
| B2B Ambassador (user onboards merchant) | **1% of merchant's total Local revenue**, forever + €50 $LOCAL sign-up bonus |

> ⚠️ Contradiction: LOCAL-ECONOMY-VISION.md (v3.0, March 2026) and branding-framework.md state different rates: **2% L1 / 0.5% L2**. All newer sources (AARRR funnel, business canvas, investment memo) consistently use **0.6% L1 / 0.3% L2**. The V4 economic model (investment memo) is the canonical reference. The earlier 2%/0.5% rates appear to be superseded.

## Financial Model

$LOCAL costs €0 to issue (it's a DB entry). Cost materialises only when redeemed, and even then only reduces commission — never inverts it.

Community rewards pool = **1.5% of GMV** (30% of the 5% commission). Expected real outflow = ~0.315% of GMV. Maximum stress scenario = 1.5% (self-liquidating by design).

At AOV €25, max $LOCAL reward burden = €0.37 per order. Net contribution margin still €0.93 per order.

Industry loyalty redemption rate: 40–60% — not all $LOCAL earned gets redeemed.

## Anti-Fraud

- $LOCAL credits only accrue when referred user's order reaches `delivered` status (not on sign-up)
- SMS OTP verification required before any $LOCAL can be earned
- One-time code application enforced via idempotency keys in `apply_referral_code` RPC
- Phase 2: anomaly detection + minimum order thresholds

## Regulatory Status

Architected as a closed-loop, non-convertible, Euro-pegged loyalty instrument. Legally analogous to airline miles or supermarket points — decades of regulatory precedent. Cannot be exchanged for fiat, transferred P2P, or used outside Local ecosystem. 100% backed by Stripe fiat flows, no on-chain component in Phase 1.

Never call it a "token" in consumer-facing copy. Use "crediti Local" or "punti".

## Future: On-Chain Migration (Phase 3+)

Trigger: 50K+ active users, 500K+ monthly orders. Steps: deploy as Solana SPL token → migrate balances 1:1 → enable P2P transfers → seed DEX liquidity pool → file MiCA whitepaper with CONSOB. Not MVP.
