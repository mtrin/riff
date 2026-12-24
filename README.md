# riff

Riff is a compact notation that declares and routes context for coding agents, inside
markdown fenced code blocks:

```riff
fsdir[./music].partOf[music,localrepo]
```

This repo holds two things:

- `skills/authoring-riff`: a skill that teaches an agent to write Riff and to set up the main
  context (`AGENTS.md`, `CLAUDE.md` or whichever file the agent always loads).
- A VS Code Insiders extension that highlights riff fences. Declarative only: two TextMate
  grammars, no JavaScript.

## Install the skill

From the repo root, link it into the folder your agent reads skills from. For Claude Code:

```bash
ln -s "$PWD/skills/authoring-riff" ~/.claude/skills/authoring-riff
```

Then ask the agent to set up Riff in your workspace.

## Install the extension

From the repo root, symlink the repo into the Insiders extensions folder:

```bash
ln -s "$PWD" ~/.vscode-insiders/extensions/mtrin.riff-0.0.1
```

The running window registers it within seconds, after which
`code-insiders --list-extensions` shows `mtrin.riff@0.0.1`. After editing a grammar, run
**Developer: Reload Window**.

## What gets colored

Fences: ` ```riff ` and ` ~~~riff `, case-insensitive, also nested in lists.

| Token                         | Example             | Scope                     | Dark Modern        |
|-------------------------------|---------------------|---------------------------|--------------------|
| `fsdir` `fsfile` `url` `date` | `fsdir`             | `storage.type`            | blue               |
| `is` `only` `partOf`          | `.partOf`           | `entity.name.function`    | yellow             |
| `not`                         | `.not`              | `keyword.control`         | purple             |
| Other chain-start word        | `schema`            | `entity.name.type`        | teal               |
| Other chained word            | `.immutable`        | `variable.other.property` | light blue         |
| Tag                           | `[music,localrepo]` | `variable.other.constant` | bright blue        |
| Path                          | `fsdir[./x]`        | `string.unquoted.path`    | orange             |
| URL                           | `url[https://...]`  | `string.unquoted.url`     | orange, underlined |
| Date                          | `date[2026-10-22]`  | `constant.numeric.date`   | light green        |

Other themes pick their own colors for the same scopes.

## Test

Prints every token's scopes using VS Code's own TextMate engine and built-in markdown
grammar. Nothing to install. From the repo root:

```bash
ELECTRON_RUN_AS_NODE=1 "/Applications/Visual Studio Code - Insiders.app/Contents/MacOS/Code - Insiders" test/tokenize.js test/sample.md
```

## Limits

- Editor only. The built-in markdown preview, Markdown Preview Enhanced and GitHub show
  riff blocks as plain text.
- Fences only: no `.riff` file association (RIFF is also the WAV/AVI container format)
  and no bracket matching.
- The vocabulary is hardcoded, so a change to riff's schema needs a grammar edit.
