# Local Knowledge Base — Schema & Workflow

## What This Is

A persistent, compounding wiki about **Local** — a food delivery app. This is not a RAG system. Sources are read once, knowledge is compiled into structured wiki pages, and the wiki grows richer with every new source and every question. The LLM maintains the wiki entirely; the human curates sources and asks questions.

## Directory Layout

```
local-knowledge/
├── CLAUDE.md          # This file — the schema and workflow spec (the LLM's operating manual)
├── PROMPTS.md         # Reusable prompt templates for common operations
├── raw/               # Immutable source documents. NEVER modify these.
│   └── assets/        # Images, attachments downloaded from sources
├── wiki/              # LLM-owned. The compiled, interlinked knowledge base.
│   ├── INDEX.md       # Master catalog of all wiki pages (update on every ingest)
│   ├── log.md         # Append-only chronological record of all operations
│   ├── entities/      # Pages about specific things: features, people, competitors
│   ├── concepts/      # Pages about ideas, processes, metrics, business logic
│   └── sources/       # One summary page per raw source
└── outputs/           # Generated artifacts: reports, analyses, comparisons, decks
```

## Page Conventions

### Frontmatter (required on every wiki page)
```yaml
---
title: Page Title
type: entity | concept | source | output
tags: [comma, separated, tags]
sources: [source-slug, source-slug]   # raw sources this page draws from
related: [page-slug, page-slug]       # links to other wiki pages
updated: YYYY-MM-DD
---
```

### Body structure
- **First paragraph**: one-paragraph plain-English summary. No jargon. A new team member should understand it.
- **Sections**: use `##` headings freely. Common sections: Overview, Key Details, Open Questions, Contradictions, Related.
- **Cross-links**: use `[[page-slug]]` format for all internal wiki links. Link liberally — if a concept is mentioned, link it.
- **Source citations**: use `[Source: filename]` inline when making specific claims.
- **Contradictions**: use a `> ⚠️ Contradiction:` blockquote when two sources conflict.
- **Gaps**: use a `> ❓ Gap:` blockquote for claims that need a source or questions that need investigation.

### Entity types for Local
- **features** — app features (ordering flow, tracking, ratings, promotions)
- **metrics** — KPIs and business metrics (GMV, DAU, take rate, NPS, delivery time)
- **users** — customer segments, driver segments, restaurant partners
- **competitors** — other food delivery apps, competitive positioning
- **tech** — system components, APIs, infrastructure decisions
- **team** — people, roles, org structure
- **markets** — geographic markets, launch stages

---

## Operations

### 1. INGEST — Adding a new source

When told to ingest a source (or when a new file appears in raw/):

1. **Read** the source document completely.
2. **Summarize takeaways** with the user (or proceed directly if batch mode).
3. **Create a source page** at `wiki/sources/<slug>.md` — with frontmatter and a structured summary.
4. **Update INDEX.md** — add the new source page entry under Sources.
5. **Update or create entity/concept pages** — for every significant entity or concept in the source, update its wiki page (or create it if missing). A single source typically touches 5–15 pages.
6. **Flag contradictions** — if the source conflicts with existing wiki content, add a `> ⚠️ Contradiction:` note on the relevant page.
7. **Update log.md** — append: `## [YYYY-MM-DD] ingest | Source Title`

### 2. QUERY — Answering a question

When asked a question about Local:

1. **Read INDEX.md** to identify relevant pages.
2. **Read relevant pages** — entity pages, concept pages, source summaries.
3. **Synthesize an answer** with citations to wiki pages and original sources.
4. **Decide if the answer is worth filing** — if the synthesis is non-trivial (comparison, analysis, decision rationale), write it as a page in `outputs/` and link it from INDEX.md.
5. **Update log.md** — append: `## [YYYY-MM-DD] query | Question Summary`

### 3. LINT — Health-checking the wiki

When asked to lint the wiki:

1. Read INDEX.md and all wiki pages.
2. Report:
   - **Contradictions** between pages
   - **Orphan pages** — no inbound links from other wiki pages
   - **Stale claims** — pages not updated after a newer source superseded them
   - **Stub concepts** — terms mentioned in pages but with no dedicated page
   - **Data gaps** — important questions about Local with no answer in the wiki
3. Suggest 3–5 new sources to find or questions to investigate.
4. Update log.md: `## [YYYY-MM-DD] lint | summary of findings`

---

## INDEX.md Format

The index is a content-oriented catalog. Structure:

```markdown
# Wiki Index

_Last updated: YYYY-MM-DD — N pages total_

## Entities
| Page | Summary | Updated |
|------|---------|---------|
| [[feature-ordering-flow]] | End-to-end ordering UX from browse to delivery | 2026-04-07 |

## Concepts
| Page | Summary | Updated |

## Sources
| Page | Summary | Raw File |

## Outputs
| Page | Summary | Date |
```

## log.md Format

Append-only. Each entry:

```markdown
## [YYYY-MM-DD] <operation> | <title>

<1-3 sentence description of what was done, what changed, what was notable.>
Pages touched: [[page1]], [[page2]]
```

Parseable with: `grep "^## \[" wiki/log.md | tail -10`

---

## Evolving This Schema

This CLAUDE.md is a living document. When you discover a convention that works well, add it here. When something breaks down at scale, revise it. The user and LLM co-own this file. Update it whenever the workflow meaningfully changes.
