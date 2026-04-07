---
title: Phased Roadmap
type: concept
tags: [roadmap, phases, product-strategy, milestones]
sources: [local-economy-vision, localapp-strategy]
related: [business-model, local-credits, ambassador-program, target-market]
updated: 2026-04-07
---

Local's roadmap follows a disciplined wedge strategy: start with restaurants only (the highest-frequency use case), prove unit economics, then expand to general local commerce. The north star: Local becomes the "Operating System for Local Commerce" in Italian small towns.

## Phase Overview

| Phase | Scope | Status (per LOCALAPP.md) |
|---|---|---|
| **Phase 0** | Food delivery in Tier 3/4 Italian municipalities | ✅ Live |
| **Phase 1** | General merchant onboarding + $LOCAL credits as in-app system | 🔄 Planning |
| **Phase 2** | Booking/appointment system for service providers | ✅ Live |
| **Phase 3** | Annunci (classifieds) + P2P $LOCAL transfers | 📋 Roadmap |
| **Phase 4** | Premium merchant features, promoted listings, analytics dashboard | 📋 Roadmap |

> ⚠️ Contradiction: LOCAL-ECONOMY-VISION.md uses a different phase numbering: Phase 0 = "Vision alignment (this document)", Phase 1 = "Restaurant-only MVP, weeks 1–6", Phase 2 = "General merchant, weeks 7–14", etc. LOCALAPP.md shows Phase 0 as already live. These represent different documents written at different points in time — the LOCALAPP.md phases are more current.

## Phase 0 → Phase 1: The Critical Constraint

"Phase 1 = restaurants ONLY. No new verticals until proven." — LOCAL-ECONOMY-VISION.

The product team has designed in the general merchant architecture (tenants table, business_settings, service_catalog) but will not activate it until the restaurant wedge is proven. This prevents spreading too thin.

## Revenue Streams by Phase

| Stream | Rate | Active Phase |
|---|---|---|
| Merchant Commission (food) | 5% | Phase 0 |
| Merchant Commission (services) | 10% | Phase 2+ |
| Merchant Commission (retail) | 8% | Phase 2+ |
| Promoted Listings | €5–50/week | Phase 2 |
| Premium Subscriptions | €29/month | Phase 2 |
| Classified Fees | €0.49–1.99/ad | Phase 3 |
| $LOCAL on-chain fees | Varies | Phase 3+ |

## General Merchant System (Phase 2)

Database migration: `tenants` table evolves to support any business type. UI terminology: "attività" instead of "ristorante". Business categories: Ristorante/Bar, Service Provider, Health/Wellness, Fitness, Retail.

Onboarding: "As easy as Instagram" — pick category → basic info → auto-scrape Instagram/Google My Business/P.IVA → service catalog template → IBAN or Stripe Connect → KYB.

## On-Chain Migration (Phase 3+)

Trigger: 50K+ active users, 500K+ monthly orders.
Steps: Deploy $LOCAL as Solana SPL token → migrate balances 1:1 → enable P2P transfers → seed DEX liquidity → enable buy/sell in-app → file MiCA whitepaper with CONSOB.

## Seed Round Milestones

Target before Series A: 5 municipalities × 10 venues × 200 orders/month = **~€250k/month GMV**. At those volumes, ambassador flywheel is self-funding and majority of new merchant growth occurs at zero marginal cost.
