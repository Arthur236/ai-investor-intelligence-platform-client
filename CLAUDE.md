# AI Investor Intelligence Platform — Agent Notes

## What this is
Client app for the AI Investor Intelligence Platform. Early scaffold stage — see `docs/ARCHITECTURE.md` for current state.

## Stack
- React Router 8 (framework mode, SSR) + Vite 8
- antd 6 for UI components
- TypeScript, pnpm

## Orientation
Before nontrivial work, read:
- `docs/ARCHITECTURE.md` — current architecture snapshot
- `docs/JOURNAL.md` — dated log of changes, decisions, and gotchas (skim the most recent entries)

## Keeping the docs alive
This repo keeps its own memory in `docs/` so any agent can pick up context without re-deriving it. After finishing nontrivial work (new feature, structural change, a tricky bug fix, a dependency/config gotcha, an architecture decision):

1. **If it changes app purpose, stack, structure, or a standing convention** — update `docs/ARCHITECTURE.md` in place so it matches current reality. It's a snapshot, not a log: don't append, overwrite the stale part.
2. **Always** — append a dated entry to the *top* of `docs/JOURNAL.md` (newest first). A few lines: what changed, why, and any non-obvious gotcha. Skip trivial changes (typos, formatting, dependency bumps with no behavior change).

Don't restate what git already tells you (diffs, file lists, authorship, timestamps) — `git log`/`git blame` are authoritative for that. Journal entries are for the *why* and for findings that would otherwise have to be rediscovered the hard way (e.g. a non-obvious config fix, a rejected approach and why it didn't work, a constraint that isn't visible from reading the code alone).

If `docs/JOURNAL.md` grows past ~40 entries, move the oldest half into `docs/JOURNAL_ARCHIVE.md` (create it if needed) and leave a one-line pointer at the bottom of `docs/JOURNAL.md`.

If you notice `docs/ARCHITECTURE.md` describing something that's no longer true (a removed dependency, a renamed directory, a fixed gotcha), fix it on the spot even if that wasn't the task you were asked to do.
