# Template TODOs

Deferred improvements to this template itself (not for any single project — those live in each project's wiki).

These travel with the template across clones. When you discover something that should change, edit `CLAUDE.md`, append to `CHANGELOG.md`, and update this list.

## P1 — When friction shows up

- [ ] **qmd integration** — replace `search.sh` with [qmd](https://github.com/tobi/qmd) once any project crosses ~50 pages. Hybrid BM25/vector + LLM re-rank, on-device. Has both CLI and MCP server.
- [ ] **URL ingest helper** — `scripts/ingest-url.sh <url>` that fetches a page via readability and drops markdown into `raw/`. Build when you find yourself web-clipping 3+ articles a week.

## P2 — Worth doing eventually

- [ ] **Template variants** — branches or sibling repos for `research`, `startup`, `book`, `grant` flavors that pre-populate entity types and starter prompts. Currently every clone starts from the same generic set.
- [ ] **MCP server** — expose the wiki as a Model Context Protocol server so any LLM (Claude Code, ChatGPT, Cursor) can query it natively. Tie to qmd.
- [ ] **Lint script** — `scripts/lint-wiki.sh` that validates frontmatter YAML parses and `[[links]]` resolve. Wire into a pre-commit hook.
- [ ] **Weekly synthesis prompt** — a PROMPTS.md entry that summarizes the last 7 days of log entries.

## P3 — Defer until clear need

- [ ] **Gmail / Slack / Calendar auto-ingest** — security + auth complexity. Build only when manual ingest becomes the real bottleneck.
- [ ] **Public/private mode** — selectively share a single wiki without exposing raw sources.
- [ ] **Obsidian vault settings** — commit `.obsidian/` workspace config so the experience is consistent across machines.

## P3 — Documentation

- [ ] **Quickstart README at repo root** — for human visitors of the template repo on GitHub. Currently `CLAUDE.md` covers it but it's aimed at the LLM.
- [ ] **Example wiki** — committed seed pages (anonymized) so a new clone has 3-5 example pages to learn the pattern from.
