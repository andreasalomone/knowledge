# Prompt Templates

Copy-paste these to kick off standard operations. Edit as needed.

---

## INGEST — Single source

```
Ingest `raw/<filename>` into the wiki following the workflow in CLAUDE.md.
Read the file, summarize key takeaways for me, then:
1. Create wiki/sources/<slug>.md
2. Update or create relevant entity and concept pages
3. Update wiki/INDEX.md
4. Append to wiki/log.md
Tell me which pages you touched and flag any contradictions with existing wiki content.
```

## INGEST — Batch (unsupervised)

```
Ingest all files in raw/ that don't yet have a corresponding page in wiki/sources/.
For each: create the source page, update entity/concept pages, update INDEX.md, log it.
When done, give me a summary of what was added and any contradictions found.
```

## QUERY — Standard question

```
Question: <your question about the project>

Search the wiki (start with INDEX.md), read relevant pages, and give me a sourced answer.
If the answer is non-trivial, save it as a page in outputs/ and add it to INDEX.md.
```

## QUERY — Comparison / analysis

```
Compare <X> and <Y> across the wiki.
Produce a markdown comparison table. Save the result to outputs/<slug>.md and index it.
```

## LINT — Full health check

```
Lint the entire wiki following the CLAUDE.md lint workflow.
Report: contradictions, orphan pages, stale claims, stub concepts, data gaps.
Then suggest 3-5 new sources or questions worth investigating.
Append a lint entry to wiki/log.md.
```

## LINT — Quick orphan check

```
List all wiki pages that have no inbound links from other wiki pages.
```

## SESSION START — Re-orient

```
Show me the last 5 entries from wiki/log.md.
Briefly summarize where I left off and what's open.
```

## EXPORT — Slide deck (Marp)

```
Based on wiki pages [[page1]] and [[page2]], generate a Marp slide deck.
Save to outputs/<slug>.md with Marp frontmatter.
```

## SCHEMA UPDATE

```
The following convention has been working well / breaking down: <describe it>.
Update CLAUDE.md to reflect this. Also append an entry to CHANGELOG.md describing what changed and why.
Show me the diff before writing.
```
