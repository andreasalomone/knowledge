---
title: Local — Brand Pyramid & Positioning (Biddle Framework)
type: output
tags: [branding, positioning, brand-pyramid, gibson-biddle, strategy]
sources: [gb-branding-for-builders, branding-definition, branding-framework-it, poke-musse-pilot]
related: [brand-identity, design-system-concept, user-personas, flywheel, investor-pitching-framework]
updated: 2026-04-07
---

Formal application of Gibson Biddle's Positioning Model and Brand Pyramid to Local, updated with V4 economics and Poke Musse pilot traction. This supersedes the informal pyramid in [[brand-identity]] at the analytical level — [[brand-identity]] remains the operational brand guide. Source framework: [[gb-branding-for-builders]].

---

## Part 1 — The Positioning Model

### Three Questions

**1. In simple terms, how do you describe Local?**

Software-only food delivery and local commerce infrastructure for small Italian towns — at 5% commission, with no riders, owned by the community that uses it.

**2. How does it benefit customers?**

*For merchants:* Keep 95% of GMV instead of 20-30%. Own your customer data. Go digital in 5 minutes.

*For consumers:* Order from local businesses, earn a cut of your friends' orders forever, and keep the money circulating in your own town.

*The one-sentence synthesis:* "Order local, earn local, stay local."

**3. What is Local's personality?**

> "Il ragazzo del posto che è andato via, ha capito come funziona il mondo tech, ed è tornato per costruire qualcosa per la comunità."
> ("The local kid who left, learned how the tech world works, and came back to build something for the community.")

At a cocktail party: someone would describe Local as opinionated, concrete, and generous. It quotes numbers instead of adjectives. It takes sides. It's not neutral.

Core traits: **Familiare · Schierato · Generoso · Concreto · Combattivo**

### The One Word Local Owns

**Paese.**

Not "local" (too generic), not "delivery" (the wrong battlefield), not "community" (too soft). *Paese* — the Italian word for hometown, village, the place you're from — is irreducibly specific, emotionally loaded, and owned by no competitor. JustEat doesn't own it. Glovo doesn't even try. WhatsApp can't claim it.

In the long term, every Italian in a small town should hear "Paese" and think of Local the way they hear "safety" and think of Volvo.

---

## Part 2 — The Brand Pyramid

Read bottom to top.

```
┌─────────────────────────────────────────────────────────┐
│  HEADLINE                                               │
│  "L'economia del tuo paese, nelle tue mani."            │
├─────────────────────────────────────────────────────────┤
│  SOMETHING BIGGER                                       │
│  Ricostruire la sovranità economica dei piccoli         │
│  centri italiani                                        │
├─────────────────────────────────────────────────────────┤
│  EMOTIONAL BENEFITS                                     │
│  Pride · Protagonism · Sovereignty                      │
├─────────────────────────────────────────────────────────┤
│  PRODUCT BENEFITS                                       │
│  Merchants keep 95% of GMV. Consumers earn              │
│  passively forever. Money stays in the town.            │
├─────────────────────────────────────────────────────────┤
│  PRODUCT ATTRIBUTES                                     │
│  5% commission · $LOCAL credits · zero riders ·         │
│  5-min AI onboarding · 0.6%/0.3% referrals ·           │
│  1% ambassador program · real-time Kanban               │
└─────────────────────────────────────────────────────────┘
```

---

### Level 1 — Product Attributes

*What features deliver the benefits? (This level changes with innovation.)*

| Attribute | What it is |
|---|---|
| 5% commission | vs. 18–35% for incumbents; 80% fee reduction for merchants |
| $LOCAL credits | 100 = €1; earns 0.6% L1 / 0.3% L2 on all referred orders, forever |
| Zero-rider model | Restaurant uses own staff; Local is pure software |
| 5-minute AI onboarding | Firecrawl + Gemini extracts menu from Instagram or website |
| Ambassador program | 1% of onboarded merchant's Local revenue, permanently |
| Real-time Kanban | Supabase Realtime; merchant sees orders the moment they arrive |
| Anti-tamper checkout | Server-side price recalculation; atomic wallet deduction |

These attributes will evolve. Phase 1 adds generic merchant onboarding. Phase 3 adds P2P $LOCAL transfers and classifieds. The upper pyramid levels stay constant through all of it.

---

### Level 2 — Product Benefits

*How does Local improve customers' lives?*

**For merchants:**
- Net 95% of every order instead of 65–70%
- Own the customer relationship and data — the aggregator doesn't sit between you
- Quantified: a restaurant doing 300 orders/month at €25 AOV saves ~€1,875/month vs. JustEat (from paying ~€2,250 to ~€375)

**For consumers:**
- Earn passively on your social graph's orders — forever, not as points but as real credit with a fixed exchange rate
- Support local businesses directly, not through a Amsterdam-headquartered pipe

**For the town:**
- Every order recirculates margin locally instead of extracting it to a platform's HQ

---

### Level 3 — Emotional Benefits

*How does Local make customers feel?*

**Pride** — "I support my town, not a multinational corporation. Every order I place keeps a local restaurant alive instead of subsidising a VC-backed platform."

**Protagonism** — "I am not just a consumer. I am part of the growth story. My referrals earn me income forever. When my friend orders pizza, I earn. I have skin in the game."

**Sovereignty** — "This economy belongs to us. The app is ours. The surplus stays here. No one is extracting from our community."

**The Poke Musse proof:** 44.9% of users placed 2+ orders in 3 months — vs. 20–30% industry average for food delivery at the same stage. Users are choosing to stay. The $LOCAL flywheel (earn on every order, incentivised to return and spend balance) is generating real retention that maps directly to the emotional benefits above. These are not hypothetical feelings — they're expressed in the data.

---

### Level 4 — Something Bigger

*In 20 years, if Local fully delivers, what gets dented?*

> **"Ricostruire la sovranità economica dei piccoli centri italiani."**
> Rebuilding the economic sovereignty of small-town Italy.

Every Italian town under 100,000 people runs on locally-owned digital commerce infrastructure. The surplus from every transaction stays in the community — not in Amsterdam, not in San Francisco. Local merchants own their customer data. Local residents earn from their social networks. The $LOCAL wallet becomes the financial layer for the entire town economy: food, services, classifieds, P2P transfers.

The parallel: Amazon built logistics infrastructure for e-commerce. Shopify gave merchants the tools to own their own stores. Local does for Tier-3 Italian municipalities what Shopify did for independent retailers — but with a community-owned financial layer that neither Amazon nor Shopify ever built.

---

### Headline

> **"L'economia del tuo paese, nelle tue mani."**
> ("Your town's economy, in your hands.")

This is not an ad campaign tagline for external use — it's internal alignment shorthand. Like Netflix's "Movie Enjoyment Made Easy," it summarises the entire pyramid in one sentence. Every product decision, every copy line, every UI pattern should be evaluable against it: does this put the town's economy more, or less, in the hands of its people?

---

## Part 3 — Application to Product Decisions

The point of this exercise is not the document. The point is the filter it creates.

**Does a feature belong on Local?** Ask: does it put the town's economy in the hands of its people? If yes, build it. If not, don't.

- Zero-rider: yes (lowers cost → more margin stays local)
- $LOCAL referral system: yes (residents earn from their network)
- Paid advertising slots for merchants: no (introduces extraction dynamic)
- P2P $LOCAL transfers: yes (town's financial layer becomes more sovereign)
- Influencer partnerships with non-local accounts: no (conflicts with "paese" positioning)

**Does a copy line fit the brand?** Check it against the pyramid:

- "Ordina velocemente" → fails. Benefit is speed, not sovereignty.
- "€4.200 rimasti a Recco quest'anno" → passes. Concrete, local, pride.
- "La tua community, il tuo guadagno" → passes. Protagonism + sovereignty.

**Is a market worth entering?** Ask if it can generate the emotional benefits. A town with no existing restaurant with loyal customers — no JustEat to switch from, no community pride to activate — won't generate the flywheel. The Poke Musse model requires a merchant who already has relationships. The emotional substrate has to exist before Local can crystallise it.

---

## Comparison: Local vs. Netflix (Biddle Framework)

| | Netflix | Local |
|---|---|---|
| One word | Entertainment | Paese |
| Positioning | Entertainment delivered conveniently | Local commerce at community-owned terms |
| Benefit | Movie enjoyment made easy | Town economy in your hands |
| Emotional | Escape, immersion | Pride, protagonism, sovereignty |
| Something bigger | Technology fades; pure story experience | Economic sovereignty for small-town Italy |
| Headline | "Movie Enjoyment Made Easy" | "L'economia del tuo paese, nelle tue mani" |
| Attributes change? | DVDs → streaming → originals | Food → services → classifieds → on-chain |
| Upper levels change? | No (20 years) | No (designed to hold through Phase 3+) |

Netflix's brand was strong enough by 2013 to replace page complexity. Local's brand will be strong enough when a resident in a new town recognises "L'economia del tuo paese" and trusts it before the first order. That's the metric to build toward.
