# LOCAL — The Operating System for Local Commerce

> **Version:** 3.0.0 · **Date:** 7 March 2026 · **Author:** Product & Strategy
> *L'economia del tuo paese, nelle tue mani.*

---

## Executive Summary

Local pivots from a **food-delivery-only platform** to the **Operating System for Local Commerce** — a hyper-local marketplace where **any merchant** can onboard as easily as creating an Instagram profile, and **any user** can buy, sell, book, and trade services using **€** and **$LOCAL** (in-app credits).

**MVP = restaurants only.** The general merchant architecture is designed in, but activated incrementally.

**$LOCAL** is an in-app credit — like diamonds in a mobile game. Non-convertible to €. Earned via referrals. Spent as discounts on orders. Fixed rate: **100 $LOCAL = €1**. Future: migrate to on-chain token once volume justifies it.

---

## 1. The Flywheel

```
User joins → earns $LOCAL (referrals) →
  spends $LOCAL as discount on orders → saves money → orders more →
    refers friends (earns 2% of their orders forever) →
      friends refer friends (0.5% second-level) →
        word-of-mouth flywheel → Local becomes the default
```

**Why people invite others:**
- **2% of every order your referral ever makes** — permanent, in $LOCAL.
- **0.5% second-level** — your referral's referrals earn you too.
- $LOCAL = real savings. 100 $LOCAL = €1 off your next order.

---

## 2. $LOCAL — In-App Credits System

### 2.1 Design

| Property | Value |
|---|---|
| **Name** | $LOCAL |
| **Type** | In-app credits (non-convertible, non-transferable for now) |
| **Fixed Rate** | **100 $LOCAL = €1** |
| **Earned Via** | Referral commissions (2% of referrals' orders), ambassador bonus |
| **Spent On** | Discounts on orders (deducted at checkout) |
| **Transferable?** | No (Phase 1). Future: P2P transfers, then on-chain migration |
| **Convertible to €?** | No. Future: possible via regulated off-ramp when migrated to blockchain |
| **Expiry** | No expiry |

### 2.2 $LOCAL Issuance Events

| Event | Amount | Example (€28 order) |
|---|---|---|
| **Referral commission** | 2% of referral's order total in $LOCAL | 56 $LOCAL per referred order |
| **Second-level referral** | 0.5% of 2nd-level referral's order | 14 $LOCAL per order |
| **Ambassador bonus** | 50 $LOCAL per merchant onboarded | 50 $LOCAL one-time |

### 2.3 $LOCAL Redemption

- **At checkout:** Toggle "Usa $LOCAL" → balance converted at 100:1 and deducted from total.
- **Maximum discount:** Up to 100% of order total can be paid in $LOCAL (configurable per tenant).
- **Display:** "$LOCAL balance: 2,800 (≈ €28.00)"

### 2.4 Why This Model Works Financially

$LOCAL costs Local **€0 to issue** (it's DB entries). The cost materialises only when **redeemed** as discounts — and even then, Local's commission absorbs it.

| Metric | Value |
|---|---|
| $LOCAL issued per order (total, all parties) | 140 $LOCAL max (= €1.40 equivalent) |
| Industry loyalty point redemption rate | 40–60% |
| Effective cost per order at 50% redemption | **€0.70** |
| Effective cost per order at 100% redemption | **€1.40** |
| Commission per order (15% of €28) | **€4.20** |
| Room for $LOCAL absorption | **€2.80–3.50** |

**$LOCAL rewards are funded entirely by commission margin.** No external funding needed. EBITDA-positive from order #1.

### 2.5 Future: Migration to On-Chain Token

When volume justifies it (target: 50K+ active users, 500K+ monthly orders):
1. Deploy $LOCAL as Solana SPL token
2. Migrate all balances on-chain 1:1
3. Enable P2P transfers
4. Seed DEX liquidity pool
5. Enable buy/sell in-app
6. File MiCA whitepaper with CONSOB

This is Phase 3+. Not MVP.

---

## 3. Unit Economics — Profitable From Day One

### 3.1 Per-Order Economics (AOV = €28)

| Component | Value | % of GMV |
|---|---|---|
| **GMV** | €28.00 | 100% |
| **Platform commission (15%)** | €4.20 | 15.00% |
| **Payment processing** | (€0.91) | 3.25% |
| **$LOCAL redemption (50% rate)** | (€0.70) | 2.50% |
| **Cloud infra** | (€0.28) | 1.00% |
| **Contribution margin** | **€2.31** | **8.25%** |

### 3.2 Sensitivity Analysis

| Scenario | $LOCAL Redemption Rate | Contribution Margin | % of GMV |
|---|---|---|---|
| **Best case** (low redemption) | 30% | €2.78 | 9.93% |
| **Base case** | 50% | €2.31 | 8.25% |
| **Worst case** (everyone redeems) | 100% | €1.61 | 5.75% |

**Even at 100% redemption, every order is profitable.**

### 3.3 Break-Even (Fixed Costs)

| Monthly Fixed Cost | Amount |
|---|---|
| Cloud infrastructure | €500 |
| Founder salary (modest) | €2,000 |
| Tools & services | €500 |
| **Total** | **€3,000/month** |

| Scenario | Orders/month needed for break-even |
|---|---|
| Base case (€2.31 CM) | **1,299 orders** (~43/day) |
| Worst case (€1.61 CM) | **1,863 orders** (~62/day) |

With 10 active restaurants averaging 6 orders/day each = 1,800 orders/month → **break-even at 10 restaurants**.

### 3.4 Year 1 Projection (Conservative)

| Quarter | Towns | Restaurants | Orders/month | Monthly Rev | Monthly Profit |
|---|---|---|---|---|---|
| Q1 | 2 | 10 | 1,800 | €7,560 | €2,982 |
| Q2 | 5 | 30 | 5,400 | €22,680 | €9,474 |
| Q3 | 10 | 60 | 10,800 | €45,360 | €21,948 |
| Q4 | 15 | 100 | 18,000 | €75,600 | €38,580 |
| **Year 1 Total** | | | **108,000** | **€453,600** | **€218,000** |

---

## 4. General Merchant System (Post-MVP)

### 4.1 From "Ristoratori" to "Commercianti"

The current `tenants` table evolves to support **any business type**. Restaurants are the MVP vertical.

| Current | Future |
|---|---|
| `tenant` | Keep internally; UI says "attività" |
| `restaurant_settings` | `business_settings` |
| `cuisineType` | `business_category` |
| `menu_categories` / `products` | `service_catalog` |

### 4.2 Onboarding — "As Easy as Instagram"

| Step | What Happens |
|---|---|
| **Business Type** | Pick category (Ristorante, Idraulico, Osteopata, Palestra, ...) |
| **Basic Info** | Name, bio, location |
| **Auto-Scrape** | Instagram, Google My Business, P.IVA → auto-fill |
| **Service Catalog** | Template per business type |
| **Bank Account** | IBAN or Stripe Connect |
| **KYB** | P.IVA + ID verification |

### 4.3 Business Categories & Features (Post-MVP)

| Category | Features |
|---|---|
| **Ristorante / Bar** | Menu, delivery/pickup, reservations |
| **Service Provider** | Service catalog, appointments, quotes |
| **Health / Wellness** | Classes, appointments, waitlists |
| **Fitness** | Memberships, class schedules |
| **Retail** | Product catalog, delivery/pickup |

---

## 5. Annunci & P2P Economy (Phase 3+)

### 5.1 Classifieds

| Category | Examples | Fee |
|---|---|---|
| **Vendi** | Furniture, electronics | €0.99/ad |
| **Cerco** | Babysitter, tutor | €0.49/ad |
| **Offro Aiuto** | Moving, lawn care | Free |
| **Promo** | Events, sales | €1.99+ |

### 5.2 P2P Transfers (Requires On-Chain Migration)

Sending $LOCAL between users. Only after blockchain migration in Phase 3+.

---

## 6. Revenue Model

### 6.1 Revenue Streams

| Stream | Rate | Phase |
|---|---|---|
| **Merchant Commission** | 15% (food) / 10% (services) / 8% (retail) | MVP (food only) |
| **Classified Fees** | €0.49–1.99/ad | Phase 3 |
| **Promoted Listings** | €5–50/week | Phase 2 |
| **Premium Subscriptions** | €29/month | Phase 2 |
| **$LOCAL on-chain fees** | Varies | Phase 3+ |

### 6.2 Why Profitable From Day One

1. **$LOCAL costs €0 to issue** — it's a database entry.
2. **Redemption is capped at commission margin** — at worst, $LOCAL reduces commission but never inverts it.
3. **Not all $LOCAL gets redeemed** — industry loyalty redemption is 40–60%.
4. **No rider costs, no warehouse, no inventory** — pure software margins.

---

## 7. Phased Rollout

| Phase | Scope | Timeline |
|---|---|---|
| **Phase 0** | Vision alignment (this document) | ✅ Done |
| **Phase 1 (MVP)** | Restaurant-only. $LOCAL as in-app credits. Dual balance (€ wallet + $LOCAL). 2% referral. | Weeks 1–6 |
| **Phase 2** | General merchant onboarding. Booking system. Auto-scrape. Promoted listings. | Weeks 7–14 |
| **Phase 3** | Annunci. P2P $LOCAL transfers. On-chain migration evaluation. | Weeks 15–22 |
| **Phase 4** | Premium tiers. Analytics dashboard. Blockchain migration if warranted. | Weeks 23–30 |

---

## 8. Competitive Advantage

| What We Have | What Nobody Else Combines |
|---|---|
| 15% commission (vs. 30%+ incumbents) | Lower than any competitor in the market |
| $LOCAL referral rewards | Permanent, compounding — not one-time coupons |
| Ambassador B2B loop | Users are a free sales force |
| General merchant architecture | One platform for all local commerce |
| Zero logistics liability | Restaurant handles delivery |

---

## 9. Risks & Mitigations

| Risk | Severity | Mitigation |
|---|---|---|
| **$LOCAL confusion with crypto** | MEDIUM | Never say "token." Call it "crediti Local" or "punti." |
| **Referral fraud** | HIGH | SMS verification, minimum order thresholds, anomaly detection |
| **Low redemption = wasted marketing** | LOW | Actually good for margins. Monitor engagement metrics. |
| **High redemption = margin compression** | MEDIUM | Cap at 100% of order total. Adjust reward % if needed. |
| **Spreading too thin** | HIGH | Phase 1 = restaurants ONLY. No new verticals until proven. |
| **Merchant quality** | MEDIUM | KYB verification, rating system, community moderation |

---

## 10. North Star Question

Before every decision: **"Would my nonna in a 10K-person town understand and trust this?"**

If no, simplify until yes.

---

*100 $LOCAL = €1. Semplice. Chiaro. Profittevole.*
