# Wiki Log

Append-only chronological record of all operations on this knowledge base.
Parse recent entries with: `grep "^## \[" wiki/log.md | tail -10`

---

## [2026-04-07] init | Knowledge base bootstrapped

Wiki initialized following Karpathy's LLM Wiki pattern.
Structure created: raw/, wiki/, wiki/entities/, wiki/concepts/, wiki/sources/, outputs/, raw/assets/.
CLAUDE.md expanded into full schema with ingest/query/lint workflows.
Pages touched: [[INDEX]], [[log]]

---

## [2026-04-07] ingest | pg-how-to-convince-investors.md (scraped via agent browser)

Scraped "How to Convince Investors" by Paul Graham from ycombinator.com/library using the Vercel agent browser (gstack/browse). Saved to raw/pg-how-to-convince-investors.md.
Created source page [[pg-how-to-convince-investors]] and concept page [[investor-pitching-framework]].
Concept page includes application of PG's three criteria (formidable founders, market, traction) to Local, with explicit gap flags: team slide and traction slide are both empty and are the most important things to fill before pitching.
Pages touched: [[pg-how-to-convince-investors]], [[investor-pitching-framework]], [[INDEX]], [[log]]

---

## [2026-04-07] query | Sequoia investor pitch deck

Generated Marp slide deck at [[investor-pitch-sequoia]]. 13 content slides + 3 appendix slides. Structure: Company Purpose → Problem → Solution → Why Now → Market → Product → Business Model → Flywheel → Distribution → Competition → Traction (gap) → Team (gap) → The Ask → Appendices (unit economics sensitivity, risks, roadmap).
Two gaps flagged: Traction metrics and Team bios need to be populated before use.
Pages touched: [[investor-pitch-sequoia]], [[INDEX]], [[log]]

---

## [2026-04-07] update | V4 canonicalization + lean canvas

Resolved all outstanding contradictions by marking V4 (investment memo) as the single canonical economic model. Updated pages: [[local-credits]], [[referral-system]], [[ambassador-program]], [[unit-economics]], [[flywheel]], [[local-app]]. Added superseded banners to [[local-economy-vision]] and [[branding-framework-it]]. Corrected ambassador program: no sign-up bonus, 1% of volume only.
Created output: [[lean-canvas]] — full 9-section lean canvas synthesised from all sources.
Pages touched: [[local-credits]], [[referral-system]], [[ambassador-program]], [[unit-economics]], [[flywheel]], [[local-app]], [[local-economy-vision]], [[branding-framework-it]], [[lean-canvas]], [[INDEX]]

---

## [2026-04-07] ingest | Batch — all 10 raw sources

Ingested all 10 raw source files. Created 23 wiki pages total (10 source pages, 9 concept pages, 4 entity pages).

**Sources ingested:**
- DESIGN.md → [[design-system]]
- LOCAL-ECONOMY-VISION.md → [[local-economy-vision]]
- LOCALAPP.md → [[localapp-strategy]]
- aarrr_funnel.html → [[aarrr-funnel]]
- branding-framework.md → [[branding-framework-it]]
- branding_definition.html → [[branding-definition]]
- business_canvas.html → [[business-canvas]]
- competitive_landscape.html → [[competitive-landscape]]
- economic_flywheel.html → [[economic-flywheel]]
- investment_memo.html → [[investment-memo]]

**Concept pages created:** [[local-credits]], [[zero-rider-model]], [[ambassador-program]], [[referral-system]], [[unit-economics]], [[flywheel]], [[brand-identity]], [[design-system-concept]], [[phased-roadmap]]

**Entity pages created:** [[local-app]], [[competitors]], [[user-personas]], [[target-market]]

**Contradictions flagged:**

1. **Commission rate** — LOCAL-ECONOMY-VISION.md (v3.0) and branding-framework-it use **15% commission**. All other sources (AARRR funnel, business canvas, economic flywheel, investment memo, LOCALAPP strategy) use **5% commission**. The 5% rate is canonical per the investment memo (most authoritative source). The 15% model appears to be an earlier, superseded version.

2. **Referral rates** — LOCAL-ECONOMY-VISION.md and branding-framework-it document **2% L1 / 0.5% L2**. Newer sources (AARRR funnel, business canvas, investment memo) consistently use **0.6% L1 / 0.3% L2** (B2C) and **1% lifetime** (B2B ambassador). The 0.6%/0.3% rates are the canonical V4 model.

3. **Average Order Value** — LOCAL-ECONOMY-VISION.md uses **€28 AOV**. All other financial docs use **€25 AOV**. €25 is canonical.

4. **Phase numbering** — LOCAL-ECONOMY-VISION.md and LOCALAPP.md use different phase numbering schemes reflecting different document vintages. LOCALAPP.md (Phase 0 = already live) is more current.

**Data gaps:**
- Year 1 financial projection under the canonical 5% model (all projections use the superseded 15% model)
- Exact ambassador sign-up bonus size (50 $LOCAL = €0.50 or €50 worth of $LOCAL = 5,000 $LOCAL)
- Current active restaurant count and municipality count
