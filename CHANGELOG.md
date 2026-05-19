# Schema Changelog

Append-only log of schema and workflow changes to this template. Every meaningful change to `CLAUDE.md`, the directory structure, the operations, or the tooling gets an entry here.

Each clone of this template inherits this changelog — it carries forward what's been learned across all prior projects. Trim or reset only when starting a fully fresh template line.

Format: `## [YYYY-MM-DD] short summary` followed by 1–3 bullets.

---

## [2026-05-19] template polish (single-project clone-per-project model)

- `AGENTS.md` is now a symlink to `CLAUDE.md`. No more byte-identical drift between the two files.
- Renamed `karpathy-gist.txt` → `CONTEXT.md` and referenced it from `CLAUDE.md`.
- Added `CHANGELOG.md` (this file) — schema changes are now traceable across clones.
- Added `TODOS.md` — deferred template improvements.
- Added shadow-path rules to the INGEST workflow: empty source, source >50k tokens, image-heavy source, source-supersedes-prior.
- Added a SESSION START operation: show the last 5 `wiki/log.md` entries to re-orient.
- Added a "How to use this template" section to `CLAUDE.md` covering both standalone-repo and embedded-folder workflows.
- Schema-update prompt now requires a `CHANGELOG.md` entry.

## [2026-05-19] template bootstrap

- Initial schema based on the Karpathy LLM-wiki pattern (see `CONTEXT.md`).
- Conventions for frontmatter, cross-links, contradictions, gaps.
- Operations: INGEST, QUERY, LINT.
- `scripts/search.sh` grep wrapper over the wiki.
