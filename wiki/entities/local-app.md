---
title: Local — The App
type: entity
tags: [local, product, overview, food-delivery, italy]
sources: [investment-memo, local-economy-vision, localapp-strategy, business-canvas, aarrr-funnel]
related: [zero-rider-model, local-credits, ambassador-program, referral-system, unit-economics, flywheel, user-personas, target-market, competitors, brand-identity, design-system-concept, phased-roadmap]
updated: 2026-04-07
---

Local is a zero-rider food delivery app and commerce platform for Italian small towns (Tier 3/4, 5k–100k residents) — the first vertical of an ambition to become the "Operating System for Local Commerce." It charges a 5% commission (vs. 30%+ incumbents), runs on restaurants' existing delivery staff, and uses a community-owned referral system ($LOCAL credits) to grow virally with near-zero marketing spend.

## What It Is

Local gives small-town Italian restaurants a digital ordering presence without paying aggregator commissions that kill their margins. It gives residents a way to order from every local restaurant in one app and earn real savings through referrals. It gives ambitious locals ("Ambassadors") a way to earn permanent income by bringing businesses onto the platform.

**North star question:** "Would my nonna in a 10K-person town understand and trust this?"

**Slogan:** *L'economia del tuo paese, nelle tue mani.*

**Brand positioning:** "The Shopify meets Robinhood for Tier-3 Italy." A political campaign against multinational delivery platforms, not a product brochure.

## Why This Market

~7,900 Italian municipalities between 5,000 and 100,000 inhabitants. 30+ million residents. Major aggregators (Glovo, Deliveroo, JustEat) cannot serve them profitably — their rider fleets require density that small towns don't have. Restaurants currently take orders by phone/WhatsApp, with no digitization, no payments, no data. Local digitizes this existing behavior.

## The Product

**Tech stack:** React Native + Expo (iOS/Android), Supabase/PostgreSQL backend, Stripe Connect for payments.

**Three roles in one app:** Consumer / Merchant / Ambassador — a single account can switch between all three.

**Key consumer features:**
- Conversational UI ("In quanti siete?" before you see menus) — no generic restaurant grid
- Deferred authentication: browse and build cart without login; sign up only at checkout
- $LOCAL wallet: earn and spend credits at checkout (100 $LOCAL = €1)
- Real-time order status feed

**Key merchant features:**
- Real-time order Kanban (Supabase Realtime WebSockets), 7 statuses from `pending` to `in_delivery`
- FSM-enforced state transitions at API and DB layers — no invalid status changes
- Telegram push notification on new order via `pg_net` Postgres trigger, no polling
- 5-min onboarding: paste Instagram URL → Firecrawl renders page → Gemini extracts structured menu → idempotent upsert → live in minutes

**Key platform features:**
- Anti-tamper checkout RPC (`create_order_v2`): server-side price recalculation vs. client total within ±€0.05 tolerance; atomic wallet deduction + ledger entries in a single transaction
- Referral code system (`apply_referral_code` RPC): one-time, idempotent
- Ambassador commission accrual (`accrue_commission_v1` RPC): permanent, tied to merchant's lifetime revenue

## The Economics

| Metric | Value |
|---|---|
| Platform commission | **5%** of order GMV |
| Consumer service fee | **€0.67** per order (covers Stripe) |
| Net platform margin | **~3.5%** of GMV (after 1.5% community pool) |
| Gross margin at scale | **~75%** |
| Break-even per venue | **50 orders/month** |
| Average order value | **€25** |

→ See [[unit-economics]] for full per-order waterfall.

> ⚠️ Contradiction: LOCAL-ECONOMY-VISION.md (v3.0) documents a **15% commission / €28 AOV** model. All newer sources confirm **5% / €25**. The 5% model is canonical per the investment memo (the most authoritative source).

## The Growth Engine

See [[flywheel]] and [[local-credits]] for full detail.

Consumer referral: 0.6% of every referred friend's orders, forever. 0.3% second-level.
Ambassador (B2B): 1% of onboarded merchant's Local revenue, forever.
All credits (costs) capped at 1.5% of GMV — the platform can never lose money on the flywheel.

> ⚠️ Contradiction: LOCAL-ECONOMY-VISION and branding-framework-it document **2% L1 / 0.5% L2** rates. The investment memo, AARRR funnel, and business canvas all confirm **0.6% L1 / 0.3% L2**. The lower rates reflect the current canonical V4 model.

## Competitive Position

Only viable food delivery infrastructure for Italian towns under 100,000 residents:
- No riders = 85% lower cost base than Deliveroo
- Community referral moat = competitor must buy out the town's accumulated equity
- Regulatory immunity to EU Platform Work Directive (Dec 2026) = incumbents face massive cost pressure, Local does not

Biggest current competitor: WhatsApp/phone. Must prove app is easier than a text message.

## Roadmap

MVP: restaurants only. → Phase 2: general merchants (services, retail). → Phase 3: classifieds, P2P $LOCAL transfers. → Phase 3+: on-chain $LOCAL (Solana SPL token, MiCA compliance).

→ See [[phased-roadmap]] for full phase breakdown.

## Brand & Design

Visual identity: "La Rivoluzione" — dark cinematic, Italian tricolor semantic colors (verde = us, rosso = them), Anton display font, confrontational Italian copy. Not a warm trattoria, a political campaign.

→ See [[brand-identity]] and [[design-system-concept]] for full specs.
