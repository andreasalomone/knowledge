# Knowledge Base — Schema & Workflow

## What This Is

A persistent, compounding wiki for a single project. This is not a RAG system. Sources are read once, knowledge is compiled into structured wiki pages, and the wiki grows richer with every new source and every question. The LLM maintains the wiki entirely; the human curates sources and asks questions.

This repo is a **template**. Clone it per project; each clone becomes that project's knowledge base, connected to that project's own git remote.

## How to use this template

Pick one of two workflows.

**Workflow A — standalone knowledge repo:**

```bash
git clone https://github.com/andreasalomone/knowledge.git my-project-knowledge
cd my-project-knowledge
git remote set-url origin <url-of-the-project's-knowledge-repo>
# Optionally remove existing CHANGELOG history and start fresh:
#   rm CHANGELOG.md && echo "# Schema Changelog" > CHANGELOG.md
```

**Workflow B — knowledge folder inside the project's existing repo:**

```bash
# In the project repo's root:
git clone --depth=1 https://github.com/andreasalomone/knowledge.git knowledge
rm -rf knowledge/.git
# Now `knowledge/` is part of your project repo. Add its .gitignore rules
# to the project's .gitignore if you want sources/wiki content gitignored.
```

Then customize: edit the entity types section below, drop sources into `raw/`, and use the prompt templates in `PROMPTS.md`.

## Directory Layout

```
knowledge/
├── CLAUDE.md          # This file — the schema and operating manual
├── AGENTS.md          # Symlink → CLAUDE.md (Codex-compat)
├── CONTEXT.md         # The "why this exists" philosophical doc
├── CHANGELOG.md       # Append-only log of schema changes
├── TODOS.md           # Deferred ideas / template roadmap
├── PROMPTS.md         # Reusable prompt templates
├── raw/               # Immutable source documents. NEVER modify these.
│   └── assets/        # Images, attachments downloaded from sources
├── wiki/              # LLM-owned. The compiled, interlinked knowledge base.
│   ├── INDEX.md       # Master catalog of all wiki pages (update on every ingest)
│   ├── log.md         # Append-only chronological record of all operations
│   ├── entities/      # Pages about specific things: features, people, competitors
│   ├── concepts/      # Pages about ideas, processes, metrics, business logic
│   └── sources/       # One summary page per raw source
├── outputs/           # Generated artifacts: reports, analyses, comparisons, decks
└── scripts/
    └── search.sh      # Grep wrapper for the wiki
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
- **Sections**: use `##` headings freely. Common: Overview, Key Details, Open Questions, Contradictions, Related.
- **Cross-links**: use `[[page-slug]]` format for all internal wiki links. Link liberally — if a concept is mentioned, link it.
- **Source citations**: use `[Source: filename]` inline when making specific claims.
- **Contradictions**: use a `> ⚠️ Contradiction:` blockquote when two sources conflict.
- **Gaps**: use a `> ❓ Gap:` blockquote for claims that need a source or questions that need investigation.

### Entity types (customize per project)

Starter set — keep what fits, delete the rest, add domain-specific ones:

- **features** — app features (e.g., login, checkout, settings)
- **metrics** — KPIs and business metrics (e.g., conversion rate, retention)
- **users** — customer segments, personas, partners
- **competitors** — industry competitors, positioning
- **tech** — system components, APIs, database choices, infrastructure
- **team** — roles, org structure, ownership
- **markets** — geographic regions, segments, launch stages

Research projects might add `papers`, `experiments`. Book wikis might add `chapters`, `characters`. Grant applications might add `programs`, `evaluators`.

---

## Operations

### 1. INGEST — Adding a new source

When told to ingest a source (or when a new file appears in `raw/`):

1. **Read** the source document completely.
2. **Summarize takeaways** with the user (or proceed directly if batch mode).
3. **Create a source page** at `wiki/sources/<slug>.md` — with frontmatter and a structured summary.
4. **Update `wiki/INDEX.md`** — add the new source page entry under Sources.
5. **Update or create entity/concept pages** — for every significant entity or concept in the source, update its wiki page (or create it if missing). A single source typically touches 5–15 pages.
6. **Flag contradictions** — if the source conflicts with existing wiki content, add a `> ⚠️ Contradiction:` note on the relevant page.
7. **Update `wiki/log.md`** — append: `## [YYYY-MM-DD] ingest | Source Title`

#### Shadow paths (handle these explicitly)

- **Empty/unreadable source:** do not create a sources page. Append a `> ❓ Gap:` entry to `wiki/log.md` and tell the user.
- **Source >50k tokens:** summarize-then-ingest. Produce a structured summary first; treat the summary as the source page. The raw file remains the canonical archive.
- **Image-heavy source (>5 images):** ingest text first. Explicitly view critical images in a second pass.
- **Source supersedes a prior source:** update the entity page with the new claim AND keep the old claim as a `> ⚠️ Contradiction:` note for traceability.

### 2. QUERY — Answering a question

When asked a question about the project:

1. **Read `wiki/INDEX.md`** to identify relevant pages.
2. **Read relevant pages** — entity pages, concept pages, source summaries.
3. **Synthesize an answer** with citations to wiki pages and original sources.
4. **Decide if the answer is worth filing** — if the synthesis is non-trivial (comparison, analysis, decision rationale), write it as a page in `outputs/` and link it from `wiki/INDEX.md`.
5. **Update `wiki/log.md`** — append: `## [YYYY-MM-DD] query | Question Summary`

### 3. LINT — Health-checking the wiki

When asked to lint the wiki:

1. Read `wiki/INDEX.md` and all wiki pages.
2. Report:
   - **Contradictions** between pages
   - **Orphan pages** — no inbound links from other wiki pages
   - **Stale claims** — pages not updated after a newer source superseded them
   - **Stub concepts** — terms mentioned in pages but with no dedicated page
   - **Data gaps** — important questions about the project with no answer in the wiki
3. Suggest 3–5 new sources to find or questions to investigate.
4. Append to `wiki/log.md`: `## [YYYY-MM-DD] lint | summary of findings`

### 4. Session start

At the start of every session, show the user the last 5 entries from `wiki/log.md`. Helps re-orient after time away.

```
grep "^## \[" wiki/log.md | tail -5
```

---

## INDEX.md Format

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

Parseable: `grep "^## \[" wiki/log.md | tail -10`.

---

## Evolving This Schema

`CLAUDE.md` is a living document. When you discover a convention that works well, add it here. When something breaks down at scale, revise it. The user and LLM co-own this file.

**Every schema change must append an entry to `CHANGELOG.md`.** That keeps the evolution traceable across clones — when this template gets pulled into a new project, the changelog shows what's been learned across all prior projects.
