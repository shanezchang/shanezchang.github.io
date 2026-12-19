---
title: "Three AI Tools, One Plain-Markdown Git Repo, and a Monday Morning Health Check"
slug: "compiled-llm-wiki-instead-of-rag"
lang: "en"
date: "2026-12-19"
summary: "Why I skipped traditional RAG for personal notes and built a compiled LLM Wiki with Obsidian, plain Markdown, and a single-branch Git repo: 75 notes and 163 commits in 9 days, shared across three AI coding tools."
teaser: "Instead of stuffing personal notes into a vector database, I let three AI coding tools share and maintain one plain-Markdown Git repo — with an automated Monday checkup."
tags:
  - Agent
  - Tools
  - Notes
  - LLM Wiki
readingMinutes: 6
evidence: "L1 · PUBLIC"
pair: "compiled-llm-wiki-instead-of-rag"
---

The most annoying part of switching between Claude Code, Codex, and Antigravity on one machine has nothing to do with syntax errors. It is explaining the same project convention three times in two days.

You work out a debugging root cause or a machine setup constraint with one tool on Tuesday. On Wednesday you open another tool and watch it step on the exact same rake. When each tool added its own private memory folder, things got worse. One laptop ended up with three isolated brains that quietly drifted out of sync.

The standard recommendation here is RAG: chunk your notes, shove them into a vector store, and retrieve the top matches at query time.

I skipped that. On December 11, 2026, I started a plain-Markdown Git repository called `WALLE LLM Wiki`. All three AI assistants read and write to that same folder tree. Every Monday at 09:30, a scheduled job runs an automated health check on the repo and sends me a short summary on Telegram. Nine days in, by December 19, the vault held 75 Markdown files (54 of them compiled wiki pages) across 163 Git commits.

Vector search works fine for what it was designed to do. I simply did not want my tools waking up with amnesia every session and guessing my setup from five detached paragraphs.

## Why I skipped RAG for personal notes

RAG shines when you need to pull a handful of relevant snippets out of tens of thousands of documents. An individual engineer's working memory sits in a completely different regime: dozens to a few hundred dense notes packed with decisions, environment facts, and debugging lessons that keep changing.

At that scale, chunk-and-retrieve gave me three headaches:

- **Old and new facts sit side by side.** If Monday's note says "keep this fallback" and Friday's says "delete it," similarity search happily hands both to the model—or worse, only Monday's.
- **Chunking strips structure.** Preconditions, counterexamples, and links to neighboring decisions get severed at arbitrary token boundaries.
- **Failures are opaque.** When an assistant gives a stale answer, you cannot run `git diff` on an embedding index to see which fact rotted.

So I flipped the model. In a compiled LLM Wiki, **Obsidian is the IDE, the AI is the maintenance programmer, and Git is the ledger**. When a new conclusion lands, the AI edits the existing page in place, overwrites the stale claim, updates links, and leaves a commit. I can inspect every factual change with `git diff`, or fix a typo myself in plain text.

One honest boundary before anyone over-applies this: if you are querying 50,000 raw PDFs, support tickets, or application logs, full-text and vector retrieval still win. A compiled wiki is built for curated, high-density working memory that you actually care to keep current.

## A minimal layout you can copy

I forced the repository root down to six entries:

```text
Wiki/
├── Home.md          # Single landing page
├── 01-Projects/     # Active and shipped projects
├── 02-Topics/       # Cross-project topics and playbooks
├── 03-Ref/          # Machine map, ADRs, credential index (no plaintext secrets)
├── 04-Raw/          # Read-only source material (cleaned web clips + assets/)
└── _system/
    ├── index.md     # Full catalog (first file every AI reads)
    ├── log.md       # Reverse-chronological event log
    ├── GLOBAL_PROMPT.md  # Single master rule file, synced to all three tools
    └── lint-wiki.ps1     # Deterministic lint and auto-fix script
```

Two rules hold the whole layout together:

1. **`04-Raw/` is strictly read-only.** External articles are cleaned into Markdown with `defuddle` and dropped there. AI tools may read and cite them, never edit them. If a compiled note ever drifts from the source, the original evidence is untouched.
2. **Read `index.md` first, open files on demand.** All three assistants receive the same synced rule file telling them to open `_system/index.md` before answering questions about my machine, projects, or past decisions. At under a few hundred pages, a clean index file is the cheapest, most auditable router you can build.

Every compiled note carries five YAML frontmatter keys (`type`, `status`, `summary`, `tags`, `updated`) and connects to siblings via Obsidian `[[wikilinks]]`. I also mounted the seven official `obsidian-skills`; whenever Obsidian's CLI is running, renames and moves go through it so backlinks stay intact.

## Three loops: Ingest, write-back, and Monday 09:30 Lint

A folder layout alone dies in two weeks if it relies on weekend cleanup sessions. I broke upkeep into three repeatable loops.

**Ingest.** Drop a new source into `04-Raw/`. Ask an AI to compile it into `02-Topics/` or `03-Ref/`, explicitly flagging where it contradicts an earlier note, then update `index.md` and prepend an entry to `log.md` (`## [YYYY-MM-DD] ingest | Title`).

**Query write-back.** When a normal coding session surfaces something worth keeping—a confirmed preference, an architectural decision, a tricky root cause, a real config change, a project-boundary shift, or research that pays off across sessions—the agent updates the wiki before wrapping up and replaces outdated claims. Five things are explicitly banned from being written: one-off transient status, plain to-do lists, trivial code details that already explain themselves, unverified guesses, and any plaintext credentials, tokens, cookies, raw production emails, or real business sample IDs.

**Lint (Mondays at 09:30).** A Windows scheduled task runs unattended in two stages:

1. A deterministic script (`lint-wiki.ps1`) checks and auto-fixes mechanical issues alongside Git status and host facts.
2. A sandboxed AI pass handles the remaining structural, semantic, and fact-drift checks, wrapped in hard guards that protect `04-Raw/` and personal fiction drafts from edits.
3. After a clean re-check (zero errors) plus a secret and temp-file gate, the job commits and pushes to `main`, then posts a short report to Telegram.

Treating notes like CI turns maintenance from a willpower exercise into background hygiene.

## Three pitfalls from the first nine days

Most of the useful ideas in those 163 commits came from patching the exact ways AI agents behave badly inside a shared notebook.

**1. Agents opening branches or refusing to commit "someone else's" edits.**  
In a software repo, isolating work on feature branches is good discipline. In a personal wiki touched by multiple tools and parallel sessions, it creates instant branch clutter. The fix was a single-trunk rule: the wiki lives strictly on `main`, with no feature branches and no worktrees. Once an agent confirms there are no suspected secrets, temp files, or `.git/index.lock`, it commits everything, runs `git pull --rebase`, and pushes. If `index.md` or `log.md` conflicts during rebase, both sides stay in chronological order.

**2. The wiki quietly turning into a to-do graveyard.**  
Left alone, models love appending a `TODO` section, checking items off as `- [x] ~~done~~`, and slapping `v2` labels onto notes. Give it a week and half your vault is crossed-out history and uninstalled tools. My rule now is blunt: store only current facts and durable decisions. No standalone to-do sections. Once a verification item is done, delete the line outright, and never version-tag the wiki itself.

**3. Subtle syntax breaks and secret leaks cannot rely on prompts alone.**  
Put an aliased Obsidian link `[[Page|Alias]]` inside a Markdown table without escaping the pipe (`\|`) and the column splits in half. Edit a page and forget `updated`, and freshness tracking lies. Worse, a pasted snippet can easily hide an accidental token. Prompt reminders will eventually miss these. That is why the deterministic script runs first to catch dead links, broken anchors, ambiguous filenames, and formatting issues, followed by a hard secret and temp-file gate before anything can push.

## The ten-minute starter version

You do not need three AI tools, a scheduled task, or a Telegram summary on day one.

1. Create a private Git repo with `index.md`, `04-Raw/`, and one `notes/` directory, then open it in Obsidian.
2. Add a one-page rule file: read `index.md` first, never edit `04-Raw/`, never store plaintext secrets, and update `index.md` and `log.md` whenever you write a note.
3. Use it for one week, saving only things you genuinely refuse to look up twice.

The day you stop re-explaining your own setup to a fresh chat—and can run `git log` to inspect why you made a technical call three months ago—the repo has already paid for itself. Save the vector database for the day an index page stops fitting on your screen.

