---
title: Local — Investment Memo (Seed 2026)
type: source
tags: [investment, financials, market-sizing, risks, distribution, product]
sources: [investment_memo.html]
related: [unit-economics, business-model, ambassador-program, referral-system, target-market, competitors]
updated: 2026-04-07
---

Confidential seed-stage investment memo (2026). The most authoritative and comprehensive financial document in the knowledge base. Headline: 5% take rate, ~75% gross margin, break-even at 50 orders/month per venue, €0 avg. merchant CAC.

## Investment Thesis

Three market truths converge: (1) Glovo/Deliveroo unit economics are structurally broken in low-density markets — aggregators simply don't serve small Italian towns. (2) Those restaurants already take orders — over WhatsApp, phone, notepad — and desperately want software. (3) Technical cost of launching such software has collapsed: AI structures a 50-item menu from an Instagram page in under 5 minutes.

**Structural advantage:** By eliminating riders, Local's per-order cost base is **85% lower** than Deliveroo's. 75% gross margin at scale vs. 15–25% typical of rider-dependent delivery businesses.

Target market: **~6,000 Italian municipalities below 100,000 inhabitants**, representing over 30 million residents, where Local can own the commerce layer with no credible competition.

## The Problem

**For merchants:** A pizzeria averaging €25/order, 300 orders/month through a major aggregator, pays ~€2,250/month in commissions — equivalent to a part-time employee's salary. Aggregators own the customer data; the merchant is a supplier, not a business building its own.

**For consumers:** Residents of Tier-3/4 towns have no reliable way to discover local businesses, order digitally, or capture any economic value. Their spending flows to platforms headquartered in Amsterdam or San Francisco.

## The Product

Multi-role, multi-tenant iOS application (Expo/React Native) backed by Supabase/PostgreSQL.

Key technical decisions:
- **Deferred auth:** Users browse, build carts, authenticate only at checkout — eliminates primary e-commerce drop-off point.
- **Anti-tamper checkout RPC** (`create_order_v2`): server-side price recalculation vs. client totals within ±€0.05 tolerance, atomic wallet deduction, platform fee calculation, ledger entries — single transaction, no race conditions.
- **Real-time Kanban** for merchants (Supabase Realtime WebSockets): 7 order statuses, FSM-enforced state transitions at API and DB layers.
- **Real-time dashboard updates**: new order triggers live UI updates via WebSockets, no polling required.
- **5-min onboarding**: Firecrawl renders restaurant URL → Gemini extracts structured menu → idempotent upsert. Merchant is live in 5 minutes.

## Business Model (V4 Economic Model)

5% commission on menu price + €0.67 fixed service fee (pure profit). Commission split: **70% (3.5% of GMV) = net platform revenue**, **30% (1.5% of GMV) = community referral pool**. Stripe fees are absorbed entirely by the restaurant.

Expected pool outflow: ~0.315% of GMV. Maximum stress scenario: 1.5% (self-liquidating by design).

| Line Item | On €25 AOV | % of GMV |
|---|---|---|
| Restaurant Net | €23.75 | 95% |
| Platform Gross (5%) | €1.25 | 5% |
| Community Pool (30% of 5%) | €0.375 | 1.5% |
| Service Fee (consumer) | €0.67 | flat |
| Stripe Processing | €0.00 | absorbed by restaurant |
| **Platform Net Revenue** | **≈€0.875 + surplus** | **3.5%+** |

## EBITDA Progression (1 venue)

| Monthly Orders | Gross Revenue | EBITDA | Margin |
|---|---|---|---|
| 100 | €165 | €60 | 36% |
| 500 | €825 | €522 | 63% |
| 1,000 | €1,650 | €1,170 | 71% |
| 5,000 | €8,250 | €6,234 | 75% |

## Distribution

Any consumer can become B2B sales agent: €50 $LOCAL bonus on sign-up + **1% of that merchant's total Local revenue permanently** (`accrue_commission_v1` RPC).

Consumer referral: **0.6% of every order a referral ever places** in $LOCAL. **0.3% on second tier.** 100 $LOCAL = €1 discount at checkout.

$LOCAL credits only accrue when referred user's order reaches `delivered` status — not on sign-up. SMS OTP verification required before any $LOCAL can be earned.

## Market Opportunity

Italy: **~7,900 municipalities with populations between 5,000 and 100,000**. Conservative: 5 merchants × 150 orders × €25 AOV = **€1.5 billion annual GMV opportunity** before service verticals.

Food is the wedge: highest-frequency, highest-urgency use case that builds the $LOCAL wallet habit. Once loaded, every local commerce category benefits from the same infrastructure.

## Risks

| Risk | Severity | Mitigation |
|---|---|---|
| Merchant churn to WhatsApp | High | Kanban + Real-time visual alerts + analytics make Local operationally indispensable; consumer $LOCAL balance incentivizes ordering through app |
| Ambassador fraud | High | Credits accrue only on `delivered` orders; SMS OTP; anomaly detection (Phase 2) |
| $LOCAL regulatory classification | Medium | Closed-loop, non-convertible, fixed-rate (100:1). Legally analogous to airline miles. 100% backed by Stripe fiat. No on-chain component. |
| Incumbent retaliation | Medium | Incumbents cannot profitably operate in low-density markets with riders — structurally incompatible cost base. |

## The Ask

Pre-seed/seed round. Capital allocation:
- 50%: Ambassador acquisition (seed 20–50 ambassadors in 3–5 pilot municipalities)
- 30%: Product ($LOCAL wallet checkout, merchant analytics, Stripe Payment Sheet, community leaderboard)
- 20%: Infra & compliance (Supabase scale tier, EAS, Sentry, legal review of $LOCAL structure)

Target before Series A: 5 municipalities × 10 venues × 200 orders/month = ~€250k/month GMV.
