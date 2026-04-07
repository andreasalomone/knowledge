---
title: Lean Canvas — Local
type: output
tags: [lean-canvas, strategy, business-model]
sources: [investment-memo, business-canvas, localapp-strategy, aarrr-funnel, economic-flywheel]
related: [local-app, unit-economics, zero-rider-model, local-credits, ambassador-program, referral-system, competitors, user-personas, target-market, flywheel]
updated: 2026-04-07
---

Strategic one-pager for Local. Based on V4 canonical model (5% commission, €25 AOV, 0.6%/0.3% referral rates, no ambassador sign-up bonus).

---

## 1. Customer Segments

**Primary niche:** Residents and restaurants in Italian Tier-3/4 municipalities (5,000–100,000 inhabitants) — towns where major aggregators either don't operate or have structurally broken logistics economics.

**Early adopters on the demand side — [[user-personas]]:**
- **Digital Bridge** (24–32, freelancer/remote worker): the super-referrer. Wants passive income from their social network. Downloads first, recruits aggressively. The growth flywheel starts here.
- **Overwhelmed Parent** (35–48): the daily user. Wants reliable, affordable weeknight delivery. Highest LTV. Discovered through the Digital Bridge.

**Early adopters on the supply side:**
- **Traditionalist Merchant** (45–60, trattoria/pizzeria owner): will only join if a trusted regular customer introduces them. Thin margins (10–15% net) make them desperate for an alternative to 30% commission aggregators. The supply engine.

**Future segments:** Budget Students (volume/virality), Solo Service Providers, general merchants (Phase 2+).

---

## 2. Problem

The top three pain points — each severe and currently unaddressed in Tier-3/4 Italy:

1. **Margin destruction for restaurants.** Incumbents charge 25–35% commission. A restaurant doing 300 orders/month at €25 AOV pays ~€2,250/month in commission — the equivalent of a part-time employee — with margins of 10–15% that turn negative. Delivery is unprofitable, so most small-town restaurants simply don't offer it.

2. **No viable delivery infrastructure in small towns.** Glovo, Deliveroo, and JustEat require high rider density to break even. In a 10,000-person town, that volume doesn't exist. The market is served entirely by WhatsApp and phone calls: no digital discovery, no payments, no tracking, no data.

3. **Consumers keep nothing.** Residents spend, and the surplus flows to a platform headquartered in Amsterdam or San Francisco. They have no way to earn from their community loyalty, no digital way to discover the full range of local businesses, and no tools to make ordering reliable.

---

## 3. Solution

Three features that directly resolve each problem:

1. **Zero-rider software platform at 5% commission.** Local provides the digital ordering infrastructure; the restaurant uses its existing delivery staff. No rider fleet = 85% lower cost base than incumbents. The 5% commission leaves the restaurant with €23.75 of every €25 order — versus €17.50 on a 30% platform. Profitable delivery, first time ever for small-town restaurants.

2. **5-minute AI-powered onboarding.** A merchant pastes their restaurant URL or Instagram link. Firecrawl renders the page; Gemini extracts structured menu categories, items, prices, and modifiers; an idempotent upsert makes the storefront live. No data entry, no technical knowledge required. The sales pitch is: "Your menu will be live in five minutes." This compresses the cold-start supply problem from weeks to a weekend.

3. **$LOCAL community credit system.** Every consumer earns 0.6% of every referred friend's orders (and 0.3% on their friend's referrals), forever, in $LOCAL credits spendable as discounts (100 $LOCAL = €1). They earn by growing Local's network and spend by deepening engagement with local merchants. The community captures value instead of watching it flow to a multinational.

---

## 4. Unique Value Proposition

> **The only food delivery platform built to be profitable in a 10,000-person town — where every order earns you something back.**

Or in Italian copy: *"L'economia del tuo paese, nelle tue mani."*

For merchants: cut delivery commission from 30% to 5%, keep your customer data, go live in five minutes, no logistics to manage.

For consumers: order from every restaurant in your town in one app, earn permanent credits from your referral network, keep money in your local economy.

Neither side has a viable alternative. Aggregators won't serve small towns. WhatsApp doesn't pay you for loyalty.

---

## 5. Unfair Advantage

Three moats that compound over time — see [[flywheel]]:

**1. Zero-rider structural advantage.** Incumbents cannot match 5% commission without eliminating their rider fleets. Their cost base is structurally incompatible with Tier-3/4 markets. They will not enter — and if they try, the math doesn't work.

**2. Community equity lock-in.** Once a town's social network is mapped to $LOCAL referral chains, a competitor must not only replicate the app — it must buy out the community's accumulated earnings. Every active user has a portfolio of referral relationships paying them 0.6% on friends' orders forever. Leaving Local means losing that income. This cannot be replicated by price competition.

**3. Regulatory immunity.** The EU Platform Work Directive (Dec 2026) forces a "presumption of employment" for gig riders, threatening the unit economics of every rider-dependent aggregator in Italy. Local's zero-rider model is structurally exempt. As incumbents face massive compliance costs, Local is untouched.

---

## 6. Channels

**B2B (supply acquisition):**
- Ambassador program: any Local user can onboard a merchant and earn 1% of that merchant's Local revenue permanently. No hired sales force — the user base is the sales team. Geographic scaling with zero HQ overhead.
- 5-minute AI onboarding removes friction from the moment of interest to the moment of live.

**B2C (demand acquisition):**
- L1/L2 referral system: existing users earn $LOCAL for inviting friends (0.6%/0.3% on all future orders). Financially incentivised word-of-mouth.
- Physical QR codes at restaurant tables: converts in-dining customers into app users at the moment of highest intent.
- Digital Bridge persona: 24–32 early adopters who work their social networks aggressively for referral income. They carry the initial growth in each town.

**Paid CAC:** Near zero. The referral and ambassador systems make growth variable-cost and self-funding.

---

## 7. Revenue Streams

All revenue extracted via automated Stripe Connect split-payments at time of transaction.

| Stream | Rate | Notes |
|---|---|---|
| **Merchant commission** | **5% of GMV** | Primary revenue. Restaurant pays per order, no upfront cost. |
| **Consumer service fee** | **€0.67 per order** | Fixed fee charged to the consumer. Covers Stripe processing entirely, protecting the commission margin. |
| **Net platform margin** | **~3.5% of GMV** | After 1.5% community pool allocation. |

**Future streams (Phase 2+):**
- Promoted listings: €5–50/week per merchant
- Premium merchant subscriptions: €29/month (analytics dashboard, CRM data, priority listing)
- Classified ad fees: €0.49–1.99/ad (Phase 3)
- Service/retail merchant commissions: 10% and 8% respectively

---

## 8. Cost Structure

**Variable costs (per order):**
- Stripe payment processing: ~€0.62 per order at €25 AOV (fully absorbed by €0.67 service fee)
- $LOCAL community pool: max 1.5% of GMV (~€0.375 per order). Expected real outflow: ~0.315% of GMV. Self-liquidating — capped at commission allocation.

**Fixed costs (monthly, lean phase):**
- Cloud infrastructure (Supabase scale tier): ~€500
- Founder salary: ~€2,000
- Tools, services, monitoring (EAS, Sentry): ~€500
- **Total fixed: ~€3,000/month**

**Capital deployment (seed round):**
- 50%: Ambassador acquisition (seed 20–50 ambassadors across 3–5 pilot municipalities)
- 30%: Product (wallet checkout end-to-end, merchant analytics, community leaderboard)
- 20%: Infrastructure & compliance (Supabase scale, legal review of $LOCAL structure and merchant terms in Italy)

**What Local does not pay:** riders, warehouses, inventory, last-mile logistics. Pure software margins.

---

## 9. Key Metrics

| Metric | Definition | Why It Matters |
|---|---|---|
| **Orders/month per venue** | Number of orders processed through Local per active restaurant | Primary unit economics driver; break-even at 50/month |
| **Active restaurants per town** | Number of live merchants in a given municipality | Determines supply density and consumer value |
| **GMV** | Gross merchandise value across all orders | Top-line health indicator |
| **Take rate** | Platform net revenue / GMV | Should track toward 3.5% at steady state |
| **$LOCAL redemption rate** | % of earned $LOCAL actually spent as discounts | Industry baseline: 40–60%; higher = better retention signal |
| **Referral conversion rate** | % of referred users who place ≥1 order | Measures flywheel momentum |
| **Ambassador-attributed merchant onboards** | Merchants onboarded via ambassador vs. direct | Validates zero-CAC distribution thesis |
| **Community pool surplus** | Pool allocation minus actual outflow | Should be ~1.2% of GMV at realistic referral density |
| **EBITDA per venue** | Net margin per active restaurant | 36% at 100 orders/month → 75% at 5,000 |

**Early success signal:** 50+ orders/month per venue across 3+ active venues in a pilot municipality, with ≥3 ambassadors active and a referral chain depth ≥2 levels.

---

*Generated 2026-04-07. Sources: [[investment-memo]] (canonical), [[business-canvas]], [[localapp-strategy]], [[aarrr-funnel]], [[economic-flywheel]].*
