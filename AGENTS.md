# AGENTS.md

Guidance for models working in this repository.

## What this is

A declarative VS Code Insiders extension (`mtrin.riff`, no JavaScript) that highlights
` ```riff ` fences in markdown, and the `authoring-riff` skill. Riff itself, its rules and its
frozen vocabulary (the `schema.immutable[...]` line) are defined and taught by the skill. The
extension only colors riff; never change the notation from the grammar. Token → scope → color
table: `README.md`.

## Layout

```
skills/authoring-riff/SKILL.md          the notation: starter block, grammar, word rules, checks
package.json                            language id riff + two grammar contributions
syntaxes/riff.tmLanguage.json           source.riff: the notation grammar
syntaxes/riff.markdown.tmLanguage.json  injection into text.html.markdown for riff fences
test/tokenize.js                        prints token scopes using VS Code's own engine
test/sample.md                          fixture covering every rule
```

## Rules

- **Vocabulary is hardcoded** in `riff.tmLanguage.json`: `path` (fsdir|fsfile), `url`,
  `date`, `noun`, `predicate` (is|only|partOf), `negation` (not). If the schema
  line in the `authoring-riff` skill changes, update those regexes and `test/sample.md`.
- **No `prompt`.** Riff dropped `prompt[...]`: fences hold chains only. A `prompt[...]` line
  left in a file highlights as a plain chain-start word with a tag list.
- **Unknown words are never errors.** They fall back to `head` (chain start) or `segment`
  (after `.`). `schema` and `immutable` rely on this.
- **Top-level pattern order matters.** Vocab rules must precede `segment` and `head`:
  TextMate gives a tie at the same column to the earlier rule.
- Inside `[...]`, content is tags: dots and vocab words there are not chain tokens. Nested
  `[ ]` are tag lists too.
- The injection mirrors `fenced_code_block_css` in the built-in grammar at
  `/Applications/Visual Studio Code - Insiders.app/Contents/Resources/app/extensions/markdown-basics/syntaxes/markdown.tmLanguage.json`.
  `L:` priority makes it win over the generic unknown-fence rule at the same column.
- Scopes are chosen to get distinct colors in Default Dark Modern (no theme is set, so the
  default is active). Check a new scope is styled there before using it; bare
  `constant.other`, for example, is not.
- Don't add a language-configuration, a `.riff` file association, or JavaScript unless asked.

## Verify

After any grammar edit, run the tokenizer from the repo root and read the scopes. It uses
the app's bundled vscode-textmate and vscode-oniguruma, so nothing needs installing:

```bash
ELECTRON_RUN_AS_NODE=1 "/Applications/Visual Studio Code - Insiders.app/Contents/MacOS/Code - Insiders" test/tokenize.js test/sample.md
```

Then **Developer: Reload Window** to see it in the editor.

## Install gotchas

- Installed as a symlink: `~/.vscode-insiders/extensions/mtrin.riff-0.0.1 -> <this repo>`.
  The running window adds it to `extensions/extensions.json` a few seconds after the link
  appears. `--list-extensions` run immediately after linking won't show it yet; that is not
  a failure.
- Removing the link while it is registered leaves a stale `extensions.json` entry, and
  `--install-extension` then fails with "Please restart VS Code before reinstalling". Put
  the link back instead.
- Untested: bumping `version` in `package.json` likely needs the link renamed to match,
  since the registered entry and folder name carry `0.0.1`.
