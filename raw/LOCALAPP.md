# Local — Strategy & Market Intelligence

> **Updated:** March 2026 · v2.0
>
> For the technical product spec, see **[product-spec.md](file:///Users/andreasalomone/devving/LocalApp/product-spec.md)**.
> For the full platform vision, see **[LOCAL-ECONOMY-VISION.md](file:///Users/andreasalomone/devving/LocalApp/LOCAL-ECONOMY-VISION.md)**.

---

## Strategic Evolution: From Food Delivery to Local Economy OS

Local was conceived as a **food delivery platform** for underserved Italian small towns. The market analysis, competitive landscape, and unit economics below were built for this initial wedge — and they remain valid. **Food delivery is Phase 1.**

The platform now expands toward a **Virtual Local Economy**:

| Phase | Scope | Status |
|---|---|---|
| **Phase 0** | Food delivery in Tier 3/4 Italian municipalities | ✅ Live |
| **Phase 1** | General merchant onboarding (any business type) + $LOCAL credits | 🔄 Planning |
| **Phase 2** | Booking / appointment system for service providers | ✅ Live |
| **Phase 3** | Annunci (classifieds) + P2P $LOCAL transfers | 📋 Roadmap |
| **Phase 4** | Premium merchant features, promoted listings, analytics | 📋 Roadmap |

**$LOCAL** is an in-app credits system. Users earn $LOCAL through the Community Pool and ambassador bonuses. $LOCAL is spendable as discounts on any order in the ecosystem. Future: migrate to on-chain token once volume justifies it.

The market sizing and competitive analysis below focus on the **food delivery wedge**. The expanded TAM for general local commerce is estimated at **3–5x the food-only SAM** based on the addition of services, retail, and classifieds verticals.

---

## **1\. Market Sizing & TAM Analysis: Local**

**Industry:** Hyper-local Commerce / Local Economy Platform

**Geography:** Italy (Tier 3 & Tier 4 Municipalities)

### **Executive Summary: The "White Space" Opportunity**

Local targets the structural gap in the Italian local commerce market where high-commission, logistics-dependent giants fail to achieve unit economic viability. Starting with food delivery and expanding to all local services, Local leverages existing merchant infrastructure and a decentralized referral engine powered by $LOCAL credits to capture a "Blue Ocean" of small-town commerce.

---

### **A. Top-Down Approach**

* **Global Online Food Delivery Market:** \~€150B+ (Growing at \~10% CAGR).
* **Italian Online Food Delivery Market:** Estimated at \~€2.5B in 2025\.
* **Italian "Small Town" Segment:** Approx. 65% of the Italian population lives in municipalities with fewer than 50,000 inhabitants. While delivery penetration is lower here, the addressable volume of restaurant spend in these areas is estimated at \~€800M.
* **Local Segment:** Target municipalities (pop. 5k–30k) where big-tech logistics are absent or prohibitively expensive for local merchants.

### **B. Bottom-Up Approach**

* **Universe:** \~5,000 viable small municipalities in Italy.
* **Unit Logic:** * Average Restaurants per Town: 15
  * Average Daily Orders per Restaurant: 8
  * Average Order Value (AOV): €25
  * Local Commission: 5% (Assuming Deliveroo/JustEat at 30%; 80%+ reduction = 5% fee).
* **Calculation:** 5,000 towns × 15 rest. × 8 orders × 365 days × €25 AOV = €547.5M GMV. At 5% fee \= **€27.3M Potential Annual Gross Commission** (Plus Service Fees).

---

### **C. Market Breakdown (TAM, SAM, SOM)**

| Metric | Scope | Value (Annual Rev. Potential) |
| :---- | :---- | :---- |
| **TAM** | Total Italian Food Delivery Market | **€2.5 Billion** |
| **SAM** | Small-town Italy (No-rider/Own-fleet model) | **€800 Million** |
| **SOM** | Local 5-Year Target (15% Market Share of SAM) | **€120 Million** |

---

### **D. Growth & Projections (5-Year CAGR)**

* **Projected CAGR:** **18%**
* **Driver 1:** Low-friction onboarding (No rider recruitment/management).
* **Driver 2:** The "Viral Loop" (Revenue sharing minimizes traditional CAC).
* **Driver 3:** High merchant retention due to 60% lower fees than incumbents.

---

### **E. Key Assumptions & Methodology**

1. **Logistics:** Assumes 85% of small-town restaurants already employ "delivery boys" for phone orders; Local digitizes this existing behavior rather than creating a new workforce.
2. **Referral Loop:** Assumes the "Revenue Sharing" model reduces Customer Acquisition Cost (CAC) by at least 40% compared to traditional digital ad spend.
3. **Monetization:** 5% commission + €0.67 consumer service fee (pure profit) is sufficient to cover cloud infrastructure, referral payouts, and profit due to the lack of "Last-Mile" logistics liability. Stripe fees are absorbed by restaurants.

---

### **F. Market Comparison**

| Source | Segment View | 5-Year Outlook |
| :---- | :---- | :---- |
| **Statista (2024)** | Predicts Italy's delivery market to reach €3B+ by 2028\. | Positive; highlights growth in non-metropolitan areas. |
| **Deloitte Food Service** | Highlights "Convenience & Value" as top drivers for Italian consumers. | Validates Local's low-fee, high-reward model. |
| **Mintel Research** | Notes rising frustration among SMEs regarding aggregator commissions. | Supports Local’s 60%-less-fee competitive moat. |

---

### **Methodology Note**

This "Investor-Ready" model utilizes a **Hybrid Synthetic Approach**. We bridge the gap between high-level Italian macro-data and granular unit economics of the "own-rider" restaurant profile typical of the Italian province.

---

##

## **2\. Competitive Landscape: Local vs. The Italian Market**

### **Direct Competitors: The "Big 3" & Local Specialists**

The Italian market is dominated by three giants holding \~70% of the share, though their penetration in Tier 3/4 towns (Local’s target) is negligible due to logistics costs.

| Rank | Player | Est. Share (Italy) | Pricing Model | Target Audience | Key Weakness for Small Towns |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **1** | **Just Eat** | **31.7%** | 18-35% Comm. | Urban mass market | Struggles in towns without hubs |
| **2** | **Glovo** | **29.7%** | 30%+ Comm. | Multi-category urban | High operational cost per delivery |
| **3** | **Deliveroo** | **21.8%** | 30%+ Comm. | Premium/Urban | Abandoned many small-tier zones |
| **4** | **Alfonsino** | **\<2%** | Comm. \+ Fees | Small-medium towns | Uses riders (adds cost/complexity) |
| **5** | **Foodracers** | **\<2%** | Commission | Prov. capitals | Logistics-heavy model |
| **6** | **MyMenu** | **\<1%** | Premium Comm. | High-end/Business | Metropolitan focus only |
| **7** | **Deliverart** | **SaaS** | Fixed Monthly | Self-deliv. SMEs | Lacks a consumer marketplace/viral loop |

---

### **Indirect Competitors: The Market Boundary Pushers**

* **Too Good To Go:** Dominates the "food waste" niche; captures value-conscious users in small towns but lacks on-demand ordering.
* **Everli / Cortilia:** Grocery-focused; could pivot to "ready-to-eat" but currently lack the hyper-local restaurant speed.
* **HelloFresh:** Subscription meal kits; addresses the "dinner solution" but not the "immediate delivery" need.
* **Social Messaging (WhatsApp/Phone):** Local’s biggest actual competitor in small towns. Merchants currently take orders for free but lack digitization and tracking.
* **Proprietary Restaurant Apps:** Large chains (McDonald's, Burger King) have their own apps, but individual local trattorias cannot afford them.

---

### **Market Positioning Map (Price vs. Merchant Value)**

**The Strategic Gap:** Big-tech platforms provide high value (user reach) but at a price (30%+ commission) that kills small-town margins.

* **High Price / High Volume:** Deliveroo, Just Eat, Glovo.
* **Low Price / Low Reach:** Direct phone orders (WhatsApp).
* **Local’s "Winning Zone":** **Low Price (5% commission) / High Community Value.** Local offers the "Big Tech" experience with "Local" unit economics.

---

### **Competitive Moats: Why Local is Defensible**

1. **Logistics-Lite Infrastructure:** By having **zero riders**, Local eliminates the single biggest cost and liability center that causes incumbents to fail in small towns.
2. **The "Viral Revenue-Share" Loop:** Unlike incumbents who spend millions on TV ads, Local’s marketing is decentralized. Users become "affiliates" incentivized to onboard restaurants and friends.
3. **Hyper-Local Lock-in:** In a town of 10,000, once a restaurant is "brought in" by a local user for a lifetime discount, the switching cost to a 30%-commission competitor is effectively 100%.

---

### **White Space Analysis**

* **The "Town-That-Doesn't-Scale":** Global apps require a certain "density of riders" to work. Local thrives where there are **zero** third-party riders because it utilizes the restaurant's existing staff.
* **Referral Monetization:** No major player in Italy gives users a **permanent % of their friends' spending** as a discount. This turns every user into a Local sales agent.

---

### **Threat Assessment**

| Competitor | Threat Level | Why? |
| :---- | :---- | :---- |
| **Just Eat** | **Low** | Their model relies on hub-and-spoke logistics; small towns are too fragmented for their EBITDA goals. |
| **Alfonsino** | **Medium** | They understand the Italian province, but their rider-based costs make them more expensive than Local. |
| **WhatsApp Business** | **High** | The status quo. Local must prove its app is "easier" than a simple text message. |

---

**This consumer research report identifies the four critical archetypes that drive Local’s growth in the Italian "small-town" food delivery ecosystem. This strategy leverages the unique socio-economic fabric of Tier 3 and 4 Italian municipalities, where traditional third-party logistics models often fail due to high commissions and lack of rider density.**

---

## **3\. Customer Persona & Segmentation Analysis**

### **Persona 1: The "Digital Bridge" (The Super-Referrer)**

* **Demographics: 24–32 yrs; €18k–€30k income; Bachelor’s/Master’s degree; Resident of a town with 10k–25k pop; Freelancer or Remote Worker.**
* **Psychographics: Values community influence and "hustle" culture; believes in supporting local businesses over global giants; tech-forward but rooted in local social circles.**
* **Top 5 Pain Points: 1\. Lack of professional opportunities in their hometown.**
  **2\. High cost of living vs. local wages.**
  **3\. Inability to use urban conveniences (Glovo/Deliveroo) in their area.**
  **4\. Feeling "digitally isolated" from metropolitan trends.**
  **5\. Seeing local favorite restaurants struggle with low margins.**
* **Goals & Aspirations: To create a "passive" income stream or permanent discounts to offset dining costs; to be seen as a "local connector."**
* **Buying Behavior: Early adopter; uses "refer-a-friend" loops aggressively; evaluates apps based on the longevity of the reward (prefers recurring % over one-time coupons).**
* **Media Consumption: Instagram/TikTok for trends; WhatsApp for coordination; local Facebook "Sei di \[Town\] se..." groups.**
* **Objections: "Will the restaurants actually honor the discount?" "Is the payout system transparent?" "Will I lose social capital if the app glitches?"**
* **Trigger Event: Realizing they spend €200+/month on takeout and wanting to "hack" the cost via referrals.**
* **Willingness to Pay: Extremely price-sensitive but high lifetime value (LTV) due to the acquisition of other users.**

### **Persona 2: The "Overwhelmed Parent" (The Daily User)**

* **Demographics: 35–48 yrs; €35k–€60k (household); High school or Univ.; Suburban/Town center; Mid-level Manager or Teacher.**
* **Psychographics: Values time above all else; prioritizes family health/nutrition but often lacks time to cook; loyal to trusted local brands.**
* **Top 5 Pain Points: 1\. Delivery fees on big apps are "the price of a second meal".**
  **2\. Limited delivery options on weeknights.**
  **3\. Inconsistent delivery times with phone-in orders.**
  **4\. Poor communication from restaurants when orders are late.**
  **5\. Juggling childcare and work with zero "free" time.**
* **Goals & Aspirations: A reliable, weekly "pizza night" that doesn't feel like a financial splurge.**
* **Buying Behavior: Discovery via word-of-mouth or a recommendation from a friend (Persona 1); evaluates based on "total cost at checkout."**
* **Media Consumption: Facebook; local news sites; parenting WhatsApp groups.**
* **Objections: "I've always just called them on the phone—why change?" "Are the prices higher on the app than the menu?"**
* **Trigger Event: A late-night work meeting or a child's sports practice making cooking impossible.**
* **Willingness to Pay: High (will pay for convenience), but will switch immediately if fees exceed \~10% of order value.**

### **Persona 3: The "Traditionalist" (The Merchant Partner)**

* **Demographics: 45–60 yrs; Variable income; High school/Vocation; Town center; Owner of a Trattoria or Pizzeria.**
* **Psychographics: Proud of their food; skeptical of "Silicon Valley" apps; highly protective of their thin profit margins (often 10–15% net).**
* **Top 5 Pain Points: 1\. 30% commissions from Just Eat/Deliveroo make delivery unprofitable.**
  **2\. Losing direct contact with their customers.**
  **3\. Managing phone orders during "the rush" is chaotic.**
  **4\. Difficulty finding and managing their own riders in a small labor pool.**
  **5\. High activation fees for digital platforms.**
* **Goals & Aspirations: To modernize their business without "giving away the keys" to a platform.**
* **Buying Behavior: Relies on "neighbor proof"; will only join if a trusted regular customer (Persona 1\) introduces them.**
* **Media Consumption: Local radio; newspapers; professional FB groups (Ristoratori Italia).**
* **Objections: "I already have my own guy with a scooter—why do I need an app?" "The fees will still eat my profit."**
* **Trigger Event: Seeing a competitor in the same town get "too busy" because they went digital.**
* **Willingness to Pay: Moderate; 5% commission is the "sweet spot" for small-town profitability.**

### **Persona 4: The "Budget-Conscious Student" (The High-Frequency User)**

* **Demographics: 18–23 yrs; \<€12k income (allowance/part-time); University/High school; Lives with parents or in shared flat.**
* **Psychographics: Community-driven; gamification-motivated; values "cool factor" and social proof.**
* **Top 5 Pain Points: 1\. No money for €5 delivery fees.**
  **2\. Minimum order requirements are too high for one person.**
  **3\. Wanting "city-style" app experiences in their "boring" town.**
  **4\. Limited social activities in the evening.**
  **5\. Apps they see on TikTok aren't available in their postcode.**
* **Goals & Aspirations: To get "free food" by being the most active referrer in their friend group.**
* **Buying Behavior: Downloads based on a "share code"; very responsive to "referral challenges" and gamification.**
* **Media Consumption: TikTok; Instagram Reels; Twitch; Discord.**
* **Objections: "Does it work in my tiny village?" "Is the app slow or buggy?"**
* **Trigger Event: Scrolling TikTok at 9 PM and seeing a friend's referral link for a discount.**
* **Willingness to Pay: Low; strictly "deal-driven" until they build a referral balance.**

---

### **Segment Sizing & Prioritization Matrix**

| Segment | % of Market | Priority | Strategy |
| :---- | :---- | :---- | :---- |
| **Digital Bridge** | **15%** | **HIGH** | **The "Growth Engine." Focus on recruitment to onboard restaurants.** |
| **Overwhelmed Parent** | **40%** | **HIGH** | **The "Revenue Engine." Focus on reliability and family-sized bundles.** |
| **Traditionalist Merchant** | **10%\*** | **CRITICAL** | **The "Supply Engine." Must be onboarded first via Digital Bridges.** |
| **Budget Student** | **35%** | **MEDIUM** | **The "Volume Engine." Viral growth but lower AOV.** |

***\*Merchant percentage represents the share of total stakeholders, not users.***

---

This **Goldman Sachs Global Investment Research** brief provides a strategic trend analysis for **Local**, focusing on the evolution of the Italian FoodTech sector through 2026\. The current landscape is defined by a shift from "Growth at All Costs" to "Unit Economic Viability," providing a unique tailwind for logistics-lite models.

---

## **4\. Industry Trend Intelligence Brief**

### **A. Macro Trends: Global Forces Shaping the Industry**

| Trend | Force | Impact (1-10) | GS Analysis |
| :---- | :---- | :---- | :---- |
| **Monetary Tightness** | Economic | **8/10** | Persistent inflation in 2025-26 has made consumers "value-obsessed." Premium delivery fees are now a major deterrent, favoring low-cost disruptors. |
| **Platform Work Directive** | Regulatory | **9/10** | EU Member States must transpose the Directive by Dec 2, 2026\. This forces a "presumption of employment" for gig riders, threatening the 30% commission model. |
| **Logistics Digitization** | Tech | **7/10** | High 5G penetration in Italy (2026) enables seamless real-time tracking even in rural Tier 4 towns, lowering the barrier to entry for local apps. |
| **Hyper-Localism** | Social | **6/10** | Post-pandemic "support local" sentiment remains strong. Consumers increasingly reject "faceless" global aggregators in favor of community-centric apps. |
| **Fleet Electrification** | Env. | **5/10** | Emerging urban/town-center "Green Zones" in Italy increasingly require electric scooters for deliveries, a cost restaurants are better suited to manage than platforms. |

---

### **B. Micro Trends: Emerging Patterns (Last 12 Months)**

1. **Merchant Rebellion:** Italian SMEs are increasingly de-listing from major aggregators due to margin erosion (commissions exceeding 30%).
2. **Referral Monetization:** Social commerce patterns are merging with food delivery, where users demand "cash-back" or "revenue shares" rather than just coupons.
3. **The "15-Minute Town":** The expectation of rapid delivery is migrating from Milan/Rome to small towns (pop. \<20k), but without the rider density to support it.
4. **SaaS-Plus-Marketplace:** Move toward "BYO-Logistics" (Bring Your Own) models where the platform provides only the software and the order flow.
5. **Gamified Loyalty:** Customers in 2026 prefer recurring "ownership-style" rewards over static loyalty cards.
6. **Data Sovereignty:** Restaurants are demanding direct access to customer data (emails/habits) which major apps currently "gate-keep".
7. **Cloud Kitchen Micro-Hubs:** Emergence of "ghost kitchens" within traditional small-town restaurants to serve delivery-only menus.

---

### **C. Strategic Timeline (0-5 Years)**

* **Short-Term (0-1 yr):** Rapid adoption of "Revenue Sharing" loops to bypass high CAC. Regulatory scrutiny of competitors (Deliveroo/Glovo) intensifies in Italy.
* **Mid-Term (1-3 yrs):** The Dec 2026 EU Directive deadline causes a massive shakeout of logistics-heavy platforms in small towns. Local's "No Rider" model becomes the industry standard for non-urban zones.
* **Long-Term (3-5 yrs):** Consolidation of local apps into regional networks. Integrated AI demand forecasting for small-town merchants to manage "own-rider" peaks.

---

### **D. "So What" Analysis for Local**

* **Regulatory Advantage:** While competitors face massive legal costs to reclassify riders, Local’s **"zero-rider" model** is immune to the Platform Work Directive, as the employment relationship remains with the merchant.
* **Investment Signal:** VC "smart money" is moving away from logistics operations and toward **decentralized, high-margin software platforms** with viral growth loops—exactly Local's profile.
* **Customer Experience:** Local’s revenue-sharing model solves the "Price Sensitivity" problem of 2026 by allowing users to effectively "earn" their dinner through community growth.

---

This analysis, prepared through the lens of a **Harvard Business School** strategy framework, evaluates **Local**—a Seed-stage FoodTech disruptor focused on the Italian provincial market. Local’s decentralized, "logistics-lite" model positions it to bypass the structural and regulatory traps currently devaluing the "Big Three" (Just Eat, Glovo, Deliveroo).

---

## **5\. SWOT Analysis: Local**

### **Strengths (Internal Advantages)**

1. **Zero-Rider Cost Base:** Eliminates the largest OpEx and liability center of traditional apps; 100% of delivery costs remain with the merchant.
2. **Regulatory Immunity:** The EU Platform Work Directive (Dec 2026\) targets apps that "direct and control" riders; Local’s pure-software model is effectively exempt.
3. **Viral Revenue-Share Engine:** Permanent referral discounts create a lower Customer Acquisition Cost (CAC) compared to high-burn digital advertising.
4. **80%+ Lower Merchant Fees:** At a flat 5% commission vs. the 30%+ of incumbents, Local is the only platform where small-town merchants maintain healthy margins.
5. **Hyper-Local Loyalty:** "Revenue sharing" for onboarding restaurants creates local brand ambassadors who act as free B2B sales agents.
6. **Low Barrier to Entry (Merchants):** No new logistics required; restaurants use the staff they already have for phone orders.
7. **Data Sovereignty for SMEs:** Unlike "Big Tech," Local can offer merchants direct visibility into their customer base, fostering better CRM.

### **Weaknesses (Internal Limitations)**

1. **Logistics Unreliability:** No control over delivery times or rider professionality, as these are managed entirely by the restaurant.
2. **Uneven Geographical Coverage:** Service quality varies town-to-town based on the quality of local restaurant fleets.
3. **Low Market Awareness:** Limited brand recognition compared to Just Eat or Deliveroo in the early stages.
4. **Tech Support Constraints:** Small-scale operations may struggle to support merchants during peak hours in multiple disparate towns.
5. **Thin Margins per Order:** While low overhead, the lower commission requires massive volume to reach corporate profitability.
6. **Referral Fraud Risk:** Potential for users to game the revenue-sharing system with fake accounts.
7. **Slower Scaling:** Onboarding requires individual restaurant buy-in rather than "turning on" a town with a pool of third-party riders.

### **Opportunities (External Factors)**

1. **Post-2026 Regulatory Shakeout:** Competitors may exit small Italian towns entirely when forced to hire riders as employees.
2. **High Small-Town Population:** \~65% of Italians live in municipalities under 50k inhabitants—a massive, underserved "white space".
3. **Merchant Rebellion:** Rising SME resentment toward high-commission apps creates a high "switch-readiness".
4. **Digitization of the "Phone Order":** Capturing the existing €800M+ "offline" delivery market in the Italian province.
5. **B2B Expansion:** Pivoting the referral software to other local services (laundry, grocery, retail).
6. **Smart-Town Initiatives:** Potential for government subsidies/partnerships for digitizing local commerce in rural areas.
7. **Rising Cost of Living:** Increases consumer demand for the "earn-as-you-eat" referral model to offset food prices.

### **Threats (External Factors)**

1. **Incumbent Pivot:** Large apps could launch "Light" versions (software only) to compete on price.
2. **SaaS-Only Competitors:** Platforms like Deliverart could undercut Local with flat-fee software.
3. **Labor Shortage:** Restaurants may struggle to find their *own* riders, limiting the potential supply on the app.
4. **WhatsApp Dominance:** The "free" status quo remains the easiest way for many SMEs to take orders.
5. **Platform Fatigue:** Consumers may be tired of downloading "yet another app" for niche local use.
6. **Economic Stagnation:** A drop in Italian consumer spending could hit non-essential takeout first.
7. **Payment Processing Regulations:** Shifting EU laws on "revenue sharing" or affiliate payouts could increase compliance costs.

---

### **Cross-Analysis: Strategic Mapping**

* **SO Strategy (Strengths \+ Opportunities):** Use the **Regulatory Immunity** (S2) to aggressively capture Tier 3 towns as competitors exit (O1). Scale via the **Viral Engine** (S3) to reach the **Small-Town population** (O2) before incumbents can react.
* **WT Risks (Weaknesses \+ Threats):** Address **Logistics Unreliability** (W1) and **Incumbent Pivot** (T1) by implementing strict merchant-rating systems and "Gold Standard" delivery software that makes the merchant's fleet as efficient as a professional one.

---

## **6\. Porter’s Five Forces Analysis**

| Force | Rating (1-10) | Strategic Analysis |
| :---- | :---- | :---- |
| **Bargaining Power of Suppliers** | **3/10 (Low)** | Restaurants are the "suppliers." Their power is low because they are currently margin-starved by big apps and have few digital alternatives in small towns. |
| **Bargaining Power of Buyers** | **7/10 (High)** | Customers have high power due to low switching costs (using WhatsApp or another app) and extreme price sensitivity. |
| **Competitive Rivalry** | **4/10 (Med-Low)** | While high in cities, rivalry is low in Local's target geography (small towns) where major apps don't operate effectively. |
| **Threat of Substitution** | **8/10 (High)** | Cooking at home or calling the restaurant directly via phone/WhatsApp remains the primary "substitute" for a delivery app in the province. |
| **Threat of New Entry** | **6/10 (Medium)** | Barriers are rising due to regulation (EU Directive), but a well-funded SaaS competitor could copy the referral model. |

**Overall Industry Attractiveness Score: 7.5/10 (For the "Logistics-Lite" Niche)**

While the general food delivery industry is hyper-competitive and low-margin, the **Tier 3/4 niche in Italy** remains highly attractive for platforms that avoid the costs of a direct labor force and high marketing spend.

---

This pricing analysis evaluates **Local’s** competitive positioning as a low-overhead, high-growth "Logistics-Lite" platform. By focusing on the 7% commission mark, Local addresses the "profitability trap" faced by small-town merchants while leveraging its viral referral engine to keep acquisition costs low.

---

## **6\. Pricing Strategy Analysis: Local**

### **A. Competitor Pricing Audit (Marketplace vs. Full Service)**

Incumbents utilize a tiered commission structure based on who provides the logistics.

| Model | Platform | Commission | Extras |
| :---- | :---- | :---- | :---- |
| **Full Service** | Just Eat / Deliveroo | **25% – 35%** | Includes platform rider |
| **Marketplace** | Just Eat / Deliveroo | **14% – 17%** | Restaurant uses own riders |
| **SaaS/Flat Fee** | Deliverart / ChowNow | **€0 Per Order** | Flat monthly fee \+ transaction fees |
| **Local** | **Our Model** | **5%** | **Includes Viral Referral Loop (Community Pool)** |

**Strategic Insight:** While Local is "60% less" than the urban Full-Service standard (\~30%), it is **15–25% less** than the typical Marketplace-only competitor. The real disruption is providing a **marketplace** experience at a **sub-marketplace** price.

---

### **B. Value-Based Pricing Model**

Local’s price is justified by the **Net Profit Retention** for the merchant.

* **Competitor Order (€25):** 30% Comm. (Full Service) = **€17.50 Net to Merchant.**
* **Local Order (€25):** 5% Comm. + €0.67 Customer Service Fee = **€23.75 Net to Merchant.**
* **Customer Value:** Users earn permanent discounts through "Revenue Sharing," turning every order into an investment in future savings.

---

### **C. Cost-Plus & Floor Price Analysis**

As a logistics-lite software platform, Local’s cost structure is highly scalable:

* **Variable Costs:** Payment processing (\~2.9% \+ €0.25) \+ Cloud infrastructure (\~1%).
* **Estimated Floor Price:** \~4% per transaction.
* **Margin at 5%:** Local's 5% take-rate is split: **1.5%** is returned to the community (Referral/Ambassador Pool), and **3.5%** is the Net Platform Margin. The €0.67 Customer Service Fee is pure profit. Stripe fees are absorbed by restaurants.

---

### **D. Tiering Recommendation**

| Tier | Name | Target | Features |
| :---- | :---- | :---- | :---- |
| **Standard** | **The Local** | Solo Merchant | 5% Commission, Basic Analytics, Standard Listing. |
| **Viral** | **The Growth** | Multi-location | 5% Commission, **Revenue-Sharing Dashboard**, Priority Search. |
| **Premium** | **The Town Hero** | Local Franchises | 5% Commission, Exclusive Branding, Advanced CRM Data Access. |

---

### **E. Psychological Pricing Tactics**

1. **Anchoring:** Present the "Incumbent 30%" prominently to frame the 7% as a massive discount, even in marketplace-only zones.
2. **Charm Pricing:** For customer-facing delivery fees (if any), use **€0.99** or **€1.99** to maintain the "value app" perception.
3. **The "Forever" Decoy:** Market the referral discount as "Discount Forever," which psychologically outweighs a one-time promo code.

---

### **F. Revenue Projection Scenarios (Year 3\)**

*Assumes 20 active small towns, average 15 restaurants per town.*

* **Conservative (5 orders/day/rest.):** €1.3M Gross Revenue → **€65k Annual Commission.**
* **Moderate (10 orders/day/rest.):** €2.7M Gross Revenue → **€135k Annual Commission.**
* **Aggressive (Viral take-over, 20 orders/day):** €5.4M Gross Revenue → **€270k Annual Commission.**

---

### **G. Monetization Opportunities**

* **Upsells:** Premium "Featured Restaurant" placement (extra 2% commission).
* **B2B Data:** Selling anonymized town-level consumer habit reports to local suppliers.
* **Usage-Based:** SMS notification bundles for merchants who want direct-to-customer marketing.

---

As the **Chief Strategy Officer** for **Local**, I have designed this Go-To-Market (GTM) Playbook to capitalize on the unique structural vacuum of the Italian province in 2026\. This plan moves away from high-burn digital ads and toward a decentralized, community-owned growth model.

---

## **7\. Actionable GTM Playbook: Local Italy**

### **A. Launch Phasing & Timeline**

| Phase | Duration | Core Objective | Primary Owner |
| :---- | :---- | :---- | :---- |
| **Pre-Launch** | **Day \-60 to \-1** | Build "Supply Side" (Merchants) & recruit "Digital Bridges" (Referrers). | Founder / Head of Ops |
| **Launch Week** | **Week 1** | Trigger a "Town Takeover" event to maximize initial density. | Community Manager |
| **Post-Launch** | **Day \+1 to \+90** | Optimize the "Viral Revenue Loop" and stabilize merchant service. | Product / Growth |

---

### **B. Top 7 Acquisition Channels by Expected ROI**

1. **Peer-to-Peer Referral Engine (ROI: 12x):** The core engine. High LTV users are acquired through direct revenue-sharing incentives.
2. **Hyper-Local "Door-Drops" (ROI: 8x):** Physical flyers in targeted Tier 3 neighborhoods with a QR code "Founding Member" discount.
3. **WhatsApp Business Loops (ROI: 7x):** Integration with local restaurant group chats to migrate phone-orders to the app.
4. **Local "Pro Loco" & Community FB Groups (ROI: 6x):** Organic community engagement through local town influencers (Persona 1: Digital Bridge).
5. **B2B Merchant Direct (ROI: 5x):** Physical signage inside pizzerias: "Order via Local to help us keep prices low."
6. **TikTok/Instagram Reels (ROI: 4x):** Visual "behind-the-scenes" of local kitchens to build trust in 2026\.
7. **Sponsorship of Local Amateur Sports (ROI: 3x):** High visibility with "Persona 2" (Overwhelmed Parents) during weekend matches.

---

### **C. Messaging Framework**

* **Core Value Proposition:** *"Local: Il delivery del tuo paese, al prezzo del ristorante."* (The delivery of your town, at restaurant prices).
* **Supporting Message 1:** **Fair Play Pricing.** 60% lower fees for merchants \= no price markups for you.
* **Supporting Message 2:** **Earn While You Eat.** Share with a friend and get a permanent % of their order as credit.
* **Supporting Message 3:** **Support Your Neighbors.** No global riders; just the local staff you already know and trust.
* **Proof Point:** Average customer saves €4.50 per order vs. metropolitan apps.

---

### **D. Partnership Opportunities**

1. **Local "Pro Loco" (Tourist Boards):** To promote the app as the "Official Local Commerce App" for the town.
2. **Real Estate Agencies:** Inclusion of a "Local Welcome Kit" for new residents with a Local referral code.
3. **Local Sports Clubs:** Exclusive "Team Packs" available only on Local to feed teams after training.
4. **Merchant Associations (Confcommercio local):** Group-onboarding for 10+ restaurants at a time.
5. **Local Radio/Newspapers:** Weekly "Local Specials" segments featuring the town's best-selling dish.

---

### **E. KPI Framework (The "Decentralized Dashboard")**

* **User Referral Rate (Target: 15%):** % of users who refer at least one other person.
* **Merchant Churn (Target: \<2%):** Essential for a marketplace model with high stickiness.
* **Viral Coefficient ($K$):** Targeting $K \> 1.2$ where:
  $$K \= (\\text{Avg. Shares per User}) \\times (\\text{Conversion Rate of Referral})$$
* **Customer Acquisition Cost (CAC):** Target \< €5.00 (leveraging organic referrals).
* **Average Order Value (AOV):** Target €28.00 (family-style small-town orders).

---

### **F. Risk Mitigation & Quick Wins**

#### **Top 5 Launch Risks**

1. **Merchant Unreliability:** If restaurant riders are slow, Local takes the blame. *Contingency: Implement a "Wait Time" transparency rating system.*
2. **Referral Fraud:** Users creating fake accounts to "earn" credit. *Contingency: Require SMS verification for all referral payouts.*
3. **Incumbent Price War:** Major apps dropping fees temporarily. *Contingency: Focus on the "Permanent Discount" of referrals which they cannot match.*
4. **Low App Store Visibility:** *Contingency: Use QR codes at physical restaurant tables to bypass search.*
5. **Tech Glitches during "Peak Pizza":** *Contingency: Dedicated 24/7 WhatsApp support for merchants during the first 30 days.*

#### **Quick Wins (First 14 Days)**

* **The "10-Free-Pizzas" Challenge:** First 10 users to refer 5 friends get their next 10 orders for free.
* **Town Square Pop-up:** A physical stand on market day giving out "free tastes" from the top-rated local restaurant for app downloads.
* **"Founding Merchant" Signage:** Physical stickers for restaurant windows that say: *"Proudly supported by Local: We pay 60% less, so you do too."*

---

### **G. Budget Allocation (Example €20,000 Pilot)**

* **Referral Rewards Reserve:** €8,000 (40%) \- Initial credit for the "Digital Bridge" engine.
* **Hyper-Local Print/OOH:** €6,000 (30%) \- Flyers, window stickers, and sports jerseys.
* **Targeted Social Ads:** €4,000 (20%) \- Geo-fenced TikTok/FB ads in the specific town postcode.
* **Tech & Ops Support:** €2,000 (10%) \- Cloud scaling and local community manager.

---

## **9\. Financial Modeling & Unit Economics: Local**

### **A. Unit Economics Breakdown (Per Order)**

This model assumes an Average Order Value (AOV) of **€25.00**, typical for family-centric small-town Italian dining.

| Component | Value (Per Order) | % of GMV | Analysis/Justification |
| :---- | :---- | :---- | :---- |
| **Gross Merchandise Value (GMV)** | **€25.00** | 100% | Average order size in Tier 3/4 towns. |
| **Gross Take-Rate (5% Comm. + Fee)** | **€1.92** | **7.7%** | €1.25 B2B commission (5%) + €0.67 service fee (customer paid). |
| **Payment Processing (Stripe)** | **€0.00** | **0%** | Fees are absorbed entirely by the restaurant. |
| **Community Pool Allocation** | (€0.38) | 1.5% | 30% of the 5% commission (1.5% GMV) injected into $LOCAL rewards pool. |
| **Cloud Infrastructure & Support** | (€0.28) | 1.1% | Scalable Supabase/Vercel/AWS costs. |
| **Contribution Margin (Per Order)** | **€1.26** | **5.04%** | **Target: Positive CM immediately**. |

---

### **B. CAC, LTV, and Viral Efficiency**

Local’s viral loops significantly de-risk the typically high acquisition costs of FoodTech.

* **Customer Acquisition Cost (CAC):**
  * **Paid (FB/TikTok):** **€8.50** (Targeted geo-fencing in small towns).
  * **Viral (Referrals):** **€0.00** (Acquisition cost is a variable discount funded by the pool).
  * **Blended CAC Target:** **€3.80.**
* **Lifetime Value (LTV):**
  * **Assumption:** 2.5 orders/month for 24 months.
  * **Calculation:** 60 orders × €0.63 CM = **€37.80.**
* **LTV:CAC Ratio:** **10x** (Industry benchmark is 3x; Local’s ratio remains high due to low viral CAC).
* **Payback Period:** **~6 Orders** (User becomes profitable within the first 10 weeks).

---

### **C. 3-Year Financial Projection**

#### **Revenue & Volume Growth**

* **Year 1:** 20 Towns | 300 Restaurants | 550k Orders | **€346k Net Rev.**
* **Year 2:** 80 Towns | 1,200 Restaurants | 2.6M Orders | **€1.6M Net Rev.**
* **Year 3:** 200 Towns | 3,000 Restaurants | 7.5M Orders | **€4.7M Net Rev.**

#### **Break-Even Analysis**

* **Monthly Fixed Ops (Staff, R&D, HQ):** **€45,000.**
* **Required Orders for Break-Even:** **~71,000 orders/month.**
* **Timeline:** Projected to reach break-even in **Month 18** (assuming 40 towns active).

---

### **D. Key Assumptions & Sensitivity Analysis**

| Scenario | Commission | Growth Rate | Year 3 Net Profit |
| :---- | :---- | :---- | :---- |
| **Best Case** | 7% | 15% MoM | **€2.1M** |
| **Base Case** | **5%** | **10% MoM** | **€1.2M** |
| **Worst Case** | 5% | 5% MoM | **(€1.8M)** |

**Red Flags to Watch:**

1. **Referral Saturation:** If $K$-Factor (Viral Coefficient) drops below 1.0, CAC will spike.
2. **Merchant Attrition:** If restaurant churn exceeds 5% monthly, the "supply side" collapses.
3. **Take-Rate Compression:** If Just Eat drops its marketplace fee to 10% to kill local competition.

---

### **E. Industry Benchmark Comparison**

| Metric | Industry Standard (Logistics) | Local (No Logistics) | Advantage |
| :---- | :---- | :---- | :---- |
| **Gross Margin** | 15% – 20% | **65% – 75%** | Low variable cost |
| **Contribution Margin** | (5%) – 2% | **4% – 6%** | Sustainable unit economics |
| **Marketing % of Rev.** | 30% – 50% | **15% – 20%** | Viral-led growth |

---

**11\. Market Entry & Expansion Strategy**

### **Market Attractiveness Scoring: Southern Italy**

| Factor | Score (1-10) | Weight | Weighted Score | Strategic Rationale |
| :---- | :---- | :---- | :---- | :---- |
| **Market Size & Growth** | **8** | **25%** | **2.0** | **Italian delivery market is reaching $7.0B in 2025 with a 5.59% CAGR through 2034\.** |
| **Competitive Intensity** | **9** | **20%** | **1.8** | **Low. Major players like Deliveroo/Glovo focus on urban hubs (Rome/Milan), leaving Southern provinces underserved.** |
| **Regulatory Environment** | **6** | **15%** | **0.9** | **Moderate. 2026 shifts focus toward food safety tracking and digital transparency.** |
| **Customer Accessibility** | **8** | **15%** | **1.2** | **High. Smartphone penetration is at 87.7%, and younger cohorts are "digital-first" for daily needs.** |
| **Infrastructure Readiness** | **7** | **15%** | **1.05** | **Mobile payments (Nexi) grew 61% YoY; PayTech is becoming the norm.** |
| **Local Loyalty Trad.** | **9** | **10%** | **0.9** | **Southern Italy has the highest density of family-owned pizzerias using own-fleet riders.** |
| **TOTAL SCORE** |  | **100%** | **7.85 / 10** | **Highly Attractive / Priority Expansion** |

---

### **Entry Mode Analysis: Digital-First Partnership**

The recommended mode is a Digital-First Entry with Local Community Partnerships, leveraging Local's unique revenue-sharing model to bypass the high costs of physical agents.

* **Mode:** Partnership/Community Model
  * **Pros**: Minimal capital outlay; high trust through local "Digital Bridge" referrers; no rider employment liability.
  * **Cons**: Lower control over merchant branding; requires high initial user training.
  * **Cost**: Low (€20k–€40k per regional cluster).
  * **Timeline:** 3–4 months for initial town cluster activation.

---

### **Localization Requirements**

* Product Adaptations: Update the app interface to support regional dialects in marketing copy; add "Family-Size" ordering features which are a dominant Southern consumer behavior.
* Pricing Adjustments: Commissions should remain at 5%, but target lower AOV (Average Order Value) benchmarks for non-urban pizzerias.
* Legal & Compliance:
  * SCIA & VAT: Must register local business activity and obtain regional SCIA (Certified Notice of Start of Activity).
  * PSD3 Compliance: Ensure checkout meets 2026 "Strong Customer Authentication" (SCA) standards for mobile wallets.
* Payment Preferences: Prioritize local gateways like Nexi, Satispay, and PostePay, which lead in Italian digital transaction volume.
* Talent: Recruit "Regional Community Leads" who have existing relationships with local merchant associations (Confcommercio).

---

### **12-Month Entry Roadmap**

* **Month 1-2: Market Mapping. Identify the first 10 "cluster towns" in regions like Campania or Puglia with no incumbent presence.**
* **Month 3-4: Anchor Merchant Onboarding. Use "Digital Bridge" users to sign the top 5 pizzerias in each town via the referral engine.**
* **Month 5-6: Town Takeover. Launch local physical marketing (QR codes in-restaurant) and activate the user-to-user revenue-sharing loop.**
* **Month 7-9: Regional Optimization. Adjust referral percentages based on local retention data; integrate regional specialty-food categories.**
* **Month 10-12: Scale & Solidify. Transition from pilot to full regional coverage (targeting 50+ towns).**

---

### **Investment & Success Metrics**

| Category | Budget Estimate (Year 1\) | Resource Allocation |
| :---- | :---- | :---- |
| **Launch Ops** | **€100,000** | **Regional Leads & Legal/Registration.** |
| **Viral Rewards** | **€150,000** | **Referral pool (user/merchant payouts).** |
| **Local Mktg** | **€50,000** | **QR signage & community sponsorships.** |
| **Tech/Support** | **€30,000** | **24/7 Merchant WhatsApp support.** |
| **TOTAL** | **€330,000** |  |

**Success Metrics (KPIs):**

* **Month 6: 15 active towns; \<€4.00 blended CAC; \>1.2 Viral Coefficient.**
* **Month 12: 50 active towns; 1,000+ active merchants; \>€2.0M Gross Transaction Volume (GTV).**

---

To: CEO, Local

From: Senior Partner, McKinsey & Company

Date: February 20, 2026

Subject: **Strategic Recommendation: Orchestrating the Italian Hyper-local Economy**

---

## **Executive Summary: 2-Minute Strategic Overview**

Local represents a structural disruption in the Italian food delivery sector by decoupling the **marketplace** from the **logistics**. In Tier 3 and 4 municipalities, the high-commission models of Deliveroo and Just Eat fail due to lack of rider density. By digitizing the existing "own-rider" infrastructure of local merchants and utilizing a viral "revenue-sharing" acquisition engine, Local captures a "Blue Ocean" of Italian commerce with a commission structure 60% lower than incumbents.

The core value proposition lies in the **social-financial loop**. Unlike traditional apps that rely on high-burn performance marketing, Local converts users into permanent stakeholders who earn a % of their network's orders. This effectively turns Customer Acquisition Cost (CAC) from a sunk expense into a variable, performance-based incentive, enabling a Lifetime Value (LTV) to CAC ratio of nearly 19x—a metric virtually unseen in metropolitan FoodTech.

The recommendation is to move beyond "food delivery" and position Local as the **Operating System for Local Commerce**. By dominating the small-town pizza/trattoria segment first, Local builds a defensible network effect that can eventually scale to other local services. Success hinges on rapid "cluster-based" geographic expansion before incumbents can pivot their software to match your low-fee, logistics-lite model.

---

## **Current State Assessment: Brutal Honesty**

* **The Moat is Thin but Deep:** Your software is currently your only moat. While the revenue-sharing model is genius, it is copyable. Your defense is the **first-mover speed** in towns where Just Eat hasn't even bothered to map the streets.
* **Quality Variance:** Since you don't control the riders, the customer experience is entirely at the mercy of the restaurant's professionalism. One bad local pizzeria can ruin the Local brand for an entire town.
* **Operational Fragility:** You are currently a high-margin software business with "startup-level" support. Scaling from 20 to 200 towns requires a robust automated onboarding process that doesn't exist yet.

---

## **Strategic Options**

| Feature | Option A: Conservative | Option B: Balanced (Recommended) | Option C: Aggressive |
| :---- | :---- | :---- | :---- |
| **Path** | Deepen presence in current 10-15 towns; focus on churn. | "The Cluster Strategy": Rapidly dominate 3-4 whole provinces. | National Blitz: Onboard 500+ towns via digital-only ads. |
| **Expected Outcome** | Stable, profitable boutique biz. | Dominant regional player; Series A ready. | High user growth; likely high churn & tech strain. |
| **Investment** | €50k (Ops focus) | €350k (GTM & Growth) | €1M+ (Aggressive CAC) |
| **Timeline** | 12 Months | 6-9 Months | 3 Months |
| **Key Risks** | Loss of market share to fast-followers. | Hiring the wrong regional leads. | Systemic failure of the viral loop at scale. |

---

## **Recommended Strategy: Option B (Balanced Growth)**

We recommend the **"Provincial Cluster"** approach. By dominating a geographic cluster (e.g., all of Puglia's inland towns), you create a "network of networks." Merchants talk to each other across town lines; your brand becomes the regional standard. This provides enough scale to attract Tier-1 VC funding while maintaining the operational oversight needed to ensure local delivery quality.

---

## **Priority Initiatives: The 90-Day Sprint**

1. **\[Rank 1\] Viral Loop Optimization:** Automated "Referral Dashboard" for users to see their "Lifetime Earnings" in real-time to drive engagement.
2. **\[Rank 2\] The "Merchant Kit":** Standardized physical signage (stickers/QR table tents) for restaurants to convert phone-order customers to Local users.
3. **\[Rank 3\] Regional Lead Recruitment:** Hire 3 "Growth Hustlers" in target provinces (Campania, Puglia, Sicily) on commission-only structures.
4. **\[Rank 4\] Quality Rating Engine:** Implement a "Rider Performance" rating specifically for merchant-owned fleets to gamify restaurant delivery speed.
5. **\[Rank 5\] Payment Integration:** Partner with **Satispay** or **PostePay** for deep integration, reducing transaction friction for the Southern Italian demographic.

---

## **Resource Requirements**

* **People:** 1 Head of Growth (Viral specialist), 1 Full-stack dev (Mobile focus), 3 Regional Ambassadors.
* **Money:** €350,000 Seed capital for the first 50-town expansion.
* **Tools:** Segment/Mixpanel (for viral funnel tracking), Zendesk (automated merchant support), and a robust AWS backend to handle peak "Sunday Night" spikes.

---

## **Decision Framework: The "Local Filter"**

*Use this for every major choice:*

| Question | If YES | If NO |
| :---- | :---- | :---- |
| Does this feature lower the merchant's work? | **Proceed.** | Reject. |
| Does this action incentivize a user to refer a friend? | **Priority.** | Secondary. |
| Does this town require us to provide riders? | **Hard Exit.** | Target Town. |
| Can this be automated for 1,000 restaurants? | **Scale.** | Do not build. |

---

## **"If I Only Had 1 Hour" Brief**

**The Insight:** Local isn't a food delivery app; it's a **referral-based social bank** for small towns.

**The Action:** Launch a **"Restaurant Bounty"** immediately: Any user who successfully onboards a restaurant gets 0.6% of that restaurant's *entire Local revenue* forever. This turns your users into a free, aggressive B2B sales force.

---

Questa simulazione finanziaria analizza l'economia di un **singolo ordine tipo da 25,00 €** (valore medio stimato per i piccoli centri italiani nel 2026) confrontando il modello **Local (5%)** con lo standard **Just Eat Marketplace (15%)**.

### **Simulazione Economica: Ordine da 25,00 €**

| Voce di Costo | Local (5%) | Just Eat (15%) | Differenza / Nota |
| :---- | :---- | :---- | :---- |
| **Valore Lordo Ordine (GMV)** | **25,00 €** | **25,00 €** | Prezzo di listino ristorante. |
| **Commissione Piattaforma (5%)** | **(1,25 €)** | **(3,75 €)** | Local costa 3 volte meno di Just Eat. |
| **Community Rewards (1,5%)** | **(0,37 €)** | **0,00 €** | Parte della commissione torna agli utenti (Referral + Ambasciatore). |
| **Costi Transazione (Stripe/Satispay)** | **0,00 €** | **(0,63 €)** | Su Local sono assorbiti dal ristorante (0,63€). |
| **Ricavo Netto per Local** | **1,55 €** | **3,12 €** | Local trattiene il 3,5% + 0,67€ di puro profitto. |
| **Incasso Netto Ristorante** | **23,12 €** | **21,25 €** | **+1,87 € di profitto extra per il locale.** |

---

### **Analisi dei Flussi: Dove vanno i 1,92 € di Local (1,25€ commissione + 0,67€ fee)?**

A differenza dei competitor che usano le commissioni per coprire l'acquisizione clienti (Google/Meta Ads), Local redistribuisce esattamente metà del suo take-rate nella comunità:

1. **Costi Tecnici e Cloud (~0,28 €):** Copre l'infrastruttura cloud (0,28€). I costi Stripe sono assorbiti dal ristorante.
2. **Community Rewards (0,37 €):** Pari al 1,5% del valore ordine. Questo budget finanzia i premi Referral (L1 0,6%, L2 0,3%) e la quota Ambasciatore (0,6%).
3. **Margine Operativo Local (1,55 €):** Profitto netto per ordine (Contribution Margin) costituito dal 3,5% del GMV e il Service Fee di 0,67€.

### **Il Vantaggio Competitivo per il Ristoratore**

In una pizzeria media che gestisce 50 ordini al giorno, l'utilizzo di Local rispetto a Just Eat genera un **risparmio mensile di circa 1.350 €**. Questo importo copre quasi interamente lo stipendio di un rider proprietario part-time, rendendo il modello sostenibile anche per le piccole attività di provincia che non potrebbero permettersi i costi del "full delivery" (30%+).

---

**Insight Strategico:** Mentre Just Eat trattiene il 15% come puro costo di servizio, Local trasforma la sua commissione del 5% in uno strumento di marketing attivo per il ristorante. Il ristoratore non paga solo per "stare online", ma finanzia una rete di clienti locali incentivati a promuovere la sua attività per ottenere sconti.

---

Questo piano operativo trasforma la strategia **"Cluster Provinciale"** in un'esecuzione tattica mese per mese. L'obiettivo è validare il modello nei primi **10 comuni pilota** entro i primi 6 mesi, per poi scalare rapidamente.

---

## **1\. Fase 1: Setup e Selezione dei "Cluster" (Mesi 1-2)**

In questa fase identifichiamo dove la mancanza di competizione è più alta e dove il tessuto sociale è più ricettivo.

* **Selezione dei Comuni:** Identificare 10 comuni (target: 10.000 \- 25.000 abitanti) raggruppati in una singola area geografica (es. entroterra campano o pugliese).
* **Criterio di Esclusione:** Evitare comuni dove Just Eat o Glovo hanno già una flotta di rider attiva.
* **Adempimenti Legali:** Configurazione dei contratti per il "Revenue Sharing" (inquadramento come sconti su ordini futuri o crediti in-app per evitare complicazioni fiscali immediate).
* **Tech Readiness:** Setup dei cruscotti di monitoraggio per tracciare la provenienza dei referral (Utente $\\rightarrow$ Ristorante, Utente $\\rightarrow$ Utente).

---

## **2\. Fase 2: Acquisizione dell'Offerta "Anchor" (Mesi 3-4)**

Non servono centinaia di ristoranti, ma i 5 "top" di ogni paese.

* **Reclutamento degli "Ambasciatori":** Identificare 2-3 utenti influenti per ogni comune (Persona 1: *Digital Bridge*).
* **Offerta "Founder Merchant":** Ai primi 5 ristoranti per comune viene offerta una commissione fissa allo **0% (gratis)** per i primi 3 mesi in cambio di esclusiva digitale o promozione attiva dell'app.
* **Installazione Kit Fisico:** Distribuzione di adesivi per vetrine e "cavalieri" da tavolo con QR code: *"Ordina con Local e risparmia il 10% per sempre"*.
* **Training Logistico:** Formazione dei ristoratori sull'uso dell'interfaccia ordini e sulla gestione dei propri rider tramite l'app.

---

## **3\. Fase 3: Lancio Virale e Acquisizione Utenti (Mesi 5-6)**

Attivazione del motore di crescita decentralizzato.

* **Evento "Town Takeover":** Un weekend di lancio in cui ogni primo ordine effettuato tramite Local riceve un bonus di 5€.
* **Campagna "Cacciatore di Ristoranti":** Lancio ufficiale della taglia: *"Porta il tuo locale preferito su Local e guadagna l'0.6% di ogni suo ordine per sempre"*.
* **Marketing di Prossimità:** Inserzioni geo-localizzate su Facebook e Instagram mirate esclusivamente ai CAP dei 10 comuni selezionati.
* **Monitoraggio Qualità:** Prima revisione dei tempi di consegna dei rider dei ristoranti. Se un ristorante è costantemente lento, viene temporaneamente de-indicizzato per proteggere il brand.

---

## **4\. Fase 4: Ottimizzazione e Scalata (Mesi 7-12)**

Dal singolo comune al dominio regionale.

* **Analisi dei Dati:** Identificazione dei pattern di successo (Quali piatti funzionano meglio? Quale incentivo referral converte di più?).
* **Espansione del Cluster:** Iniziare il pre-onboarding nei comuni confinanti, sfruttando il passaparola dei ristoratori soddisfatti del primo cluster.
* **Automazione Supporto:** Implementazione di chatbot per gestire le richieste standard di utenti e commercianti, mantenendo il team centrale snello.
* \*\* fundraising:\*\* Utilizzo dei dati di crescita dei primi 10 comuni per chiudere un round di finanziamento Seed da **€500k-€1M**.

---

## **Metriche di Successo (KPI) al Mese 6**

| Metrica | Obiettivo | Perché è fondamentale? |
| :---- | :---- | :---- |
| **Ristoranti Attivi** | 50 (5 per comune) | Garantisce varietà minima per l'utente. |
| **Viral Coefficient (K)** | \> 1.2 | Significa che ogni 10 utenti ne portano altri 12 gratis. |
| **Frequenza d'Acquisto** | 2.5 ordini/mese | Indica che l'app è diventata un'abitudine, non una prova. |
| **Costo Acquisizione (CAC)** | \< 4,00 € | Dimostra l'efficienza del modello rispetto ai competitor (CAC \> 15€). |

---

### **Decision Framework: "Go / No-Go" per ogni comune**

Prima di entrare in un nuovo comune del cluster, rispondi a queste 3 domande:

1. Esistono almeno **3 pizzerie con rider propri** che fanno già consegne telefoniche?
2. Abbiamo almeno **1 "Ambasciatore" locale** pronto a promuovere l'app?
3. La competizione (Just Eat/Glovo) è assente o carica commissioni \>20%?

**L'intuizione chiave per i primi 10 comuni:** Non cercare di essere "ovunque". Cerca di essere "l'unica opzione" in quei 10 posti. Se Local diventa sinonimo di pizza a domicilio a \[Nome Comune\], hai vinto.

---

Ecco una serie di **script di vendita** pronti all'uso, pensati per i tuoi **Ambasciatori** (gli utenti che portano i ristoranti in piattaforma). Lo scopo è superare la naturale diffidenza del ristoratore di provincia puntando sul risparmio immediato e sulla semplicità.

---

## **1\. Lo Script per l'Ambasciatore (B2B Sales)**

*Obiettivo: Convincere il proprietario a iscriversi per risparmiare e digitalizzarsi.*

**Ambasciatore:** "Ciao \[Nome Proprietario\], sono \[Nome\], vengo spesso a mangiare qui. Volevo chiederti: voi usate già qualche app per le consegne o fate tutto al telefono con i vostri ragazzi?"

**Ristoratore:** "Facciamo quasi tutto al telefono. Le app grandi ci chiedono il 30% e non ci conviene."

**Ambasciatore:** "Esatto, è proprio per questo che ti parlo di **Local**. È un’app nata apposta per i piccoli centri dove i ristoranti hanno già i loro rider. Ti costa il **5%**, tre volte meno di Just Eat o Glovo.

La cosa bella è che io, portandoti dentro, ricevo uno sconto, ma tu risparmi migliaia di euro all'anno di commissioni. In più, l'app ti toglie il caos delle chiamate al telefono il sabato sera. Ti va se ti faccio vedere come funziona in due minuti? È tutto automatizzato."

---

## **2\. Gestione delle Obiezioni (F.A.Q. Tattiche)**

*Prepara i tuoi Ambasciatori alle risposte dei ristoratori più scettici.*

* **Obiezione:** *"Non voglio un'altra app, il telefono funziona bene."*
  * **Risposta:** "Il telefono ti fa perdere tempo e rischi di sbagliare gli ordini quando c'è confusione. Con Local l'ordine arriva già pagato e scritto bene. Inoltre, i tuoi clienti giovani preferiscono cliccare su un'app che chiamare."
* **Obiezione:** *"Chi paga i rider?"*
  * **Risposta:** "I rider restano i tuoi. Local non ti obbliga a usare i loro (che non hanno). Ti dà solo la tecnologia per gestire meglio i tuoi ragazzi e farti trovare da nuovi clienti in paese."
* **Obiezione:** *"Il 5% è comunque tanto."*
  * **Risposta:** "Considera quanto ti costa il tempo perso al telefono o un ordine sbagliato. Con il 5% hai la gestione dei pagamenti digitali sicuri e un sistema di sconti automatico che porta i clienti a tornare da te invece che andare dalla concorrenza."

---

## **3\. Script per il Personale di Sala (B2C Sales)**

*Obiettivo: Convertire i clienti che ordinano al telefono o fisicamente in utenti dell'app.*

**Cameriere/Proprietario:** "Grazie per l'ordine\! Sapevi che se la prossima volta ordini tramite l'app **Local**, hai uno sconto fisso e aiuti noi a pagare meno commissioni ai giganti del delivery? Scaricala da questo QR code sul tavolo, è un’app locale\!"

---

## **4\. Messaggio per i Social / WhatsApp del Ristorante**

*Testo pronto da inviare nella lista broadcast o postare su Facebook/Instagram.*

"🚀 **Grandi novità da \[Nome Ristorante\]\!**

Da oggi siamo su **Local**, l'app di delivery dedicata al nostro territorio\!

Perché ordinare da lì?

✅ Ordini veloci senza attese al telefono.

✅ Paghi comodamente con carta o Satispay.

✅ **Sostieni il commercio locale:** Local ci costa il 60% in meno delle altre app\!

Scarica Local, cercaci e usa il codice \[CODICE\_AMBASCIATORE\] per il tuo primo sconto. Portiamo noi la pizza a casa tua, con i nostri soliti ragazzi\! 🍕🚴‍♂️"

---

### **Kit Fisico di Supporto (Indispensabile)**

Per rendere questi script efficaci, ogni ristorante deve ricevere:

1. **Vetrofania:** "Siamo su Local \- Sostieni i ristoranti locali".
2. **Flyer per cartone della pizza:** Un foglietto piccolo da inserire in ogni consegna telefonica per "convertire" il cliente all'app la volta successiva.
3. **QR Code univoco:** Ogni Ambasciatore ha il suo, così il tracciamento del revenue-sharing è istantaneo.

