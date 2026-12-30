# Make agents read it

> Read when Claude Code or Codex should find `product.md` by itself.

Neither tool looks for `product.md`. Each reads its own instruction file at the start of a session, so that file must mention the page. The facts below were checked in the documentation of [Claude Code](https://code.claude.com/docs/en/memory) and [Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) in December 2026. If something does not behave as described, read those pages again.

## Who reads what

| Tool | Reads |
| --- | --- |
| Codex | From the root of the project down to the current folder, one file per folder: `AGENTS.override.md` if there is one, otherwise `AGENTS.md`. By default it stops adding files at 32 KiB in total. It does not read `CLAUDE.md` unless its settings say so |
| Claude Code | `CLAUDE.md`, `.claude/CLAUDE.md` and `CLAUDE.local.md`, in the current folder and those above |
| Claude Code, from 2.1.277 | If none of those three exists there, `AGENTS.md` instead. A setting can change this |

Claude Code also loads a file named with `@`, such as `@AGENTS.md`, in full and in every session. The Codex documentation describes nothing similar: for Codex, write a sentence.

## The line to propose

```md
Before writing or changing anything users see, or any product document, read `product.md`: users, words, goals and limits. Point out what contradicts it, and do not change it without agreement.
```

Write it in the language of the file. The backticks matter: without them, `@product.md` would be loaded in every session of Claude Code, even to fix a build. Propose `@product.md` only if nearly every session concerns the product, or if the sentence is not followed.

## Where it goes

| The project has | Propose |
| --- | --- |
| `AGENTS.md` only | The line in `AGENTS.md`. Do not create a `CLAUDE.md` for it: Claude Code would then stop reading `AGENTS.md` |
| `CLAUDE.md` only | The line in `CLAUDE.md`. If the team also uses Codex, an `AGENTS.md` with the same line |
| Both, and `CLAUDE.md` contains `@AGENTS.md` | The line in `AGENTS.md` |
| Both, without that import | The line in each: it changes the least. Or `@AGENTS.md` in `CLAUDE.md`, but then Claude Code follows everything in `AGENTS.md`: read it first and say what would change |
| Neither | A new `AGENTS.md` with this line. For a Claude Code older than 2.1.277, also a `CLAUDE.md` containing `@AGENTS.md` |

Look for `CLAUDE.local.md` and `AGENTS.override.md` too: either can hide `AGENTS.md` from one of the tools. If `CLAUDE.md` is a link to `AGENTS.md`, there is only one file to change.

Show the file and the exact line, and wait for a yes. Change nothing else in the file. If Git ignores `product.md`, begin the line with "If `product.md` exists".

## Verify

Start a new session: the files are read at the start.

- **Claude Code**: `/context all` lists the instruction files under "Memory files". `product.md` is in that list only if it was loaded with `@`.
- **Both**: ask for something the page alone can answer, such as "What do we call a rented piece of land here, and where is that written?" The answer should give the word and name `product.md`.

These files guide an agent and do not force it. If the page is still ignored, look first for a longer or contradictory instruction file.
