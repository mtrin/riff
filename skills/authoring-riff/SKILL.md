---
name: authoring-riff
description: Bootstraps a model into Riff, the compact notation that declares and routes agent context in Riff code fences - setting up the main context (AGENTS.md, CLAUDE.md or whichever file the agent always loads), the grammar, the word rules, the output checks, the breakdown shown with instruction and memory edits, and how a correction becomes a new check. Use when setting up Riff in a workspace, writing or editing Riff, converting prose instructions to Riff, auditing Riff for drift or redundancy, or writing an AGENTS.md, CLAUDE.md or SKILL.md body.
---

# Riff

The **main context** is the file an agent loads in every session: `AGENTS.md`, `CLAUDE.md` or whatever the user's agent reads. Behaviour that must always apply lives there, because a skill loads only when a task calls for it. This skill sets the main context up and teaches how to write the rest.

## Main context

The starter block, copied as it is:

````markdown
```riff
schema.immutable[url,fsfile,fsdir,partOf,not,is,only,date]
schema.immutable[url,fsfile,fsdir,date].is[verbatim]
schema.word.is[aspect-domain].only[one-dash,20-chars]
schema.immutable[date].is[rare]
date[YYYY-MM-DD].is[format]
schema.immutable.is[minimal].only[necessary].not[redundant]
riff.is[neural-syntax].not[full-encoding]
output.not[added-scope,added-exception,imported-context]
output.not[flipped-polarity,swapped-boundary,generalised,conflated,reason-rule]
output.not[dropped,undefined-term,unquoted-reference,unlabelled-change,unlabelled-intent,hidden-conflict]
output.is[self-checked]
word.is[one-meaning]
breakdown.partOf[edit].is[shown].only[instruction-file,memory-file]
correction.not[listed].is[new-tag]
```

Input is the user's message and the session; for an edit, it is the text being edited. Check every reply and edit against the `output` lines before it goes out, and fix what they catch.

- **Added:** `added-scope` a condition the input did not state; `added-exception` an "unless" or "except" it did not state; `imported-context` content from another session, memory or topic. Defining a term is not importing.
- **Changed:** `flipped-polarity` "only this" became "not that", or the reverse; `swapped-boundary` its edge word replaced by a different one; `generalised` one case became every case; `conflated` distinct things under one name, or one word in two senses; `reason-rule` a reason, circumstance or explanation became a rule.
- **Missing:** `dropped` left out without being asked; `undefined-term` a new word not explained; `unquoted-reference` points to something the reader cannot see; `unlabelled-change` a revision that does not say what was added, changed or removed; `unlabelled-intent` unclear whether it is a question, an example or a proposal; `hidden-conflict` a clash with a saved rule settled silently.
- **Breakdown:** before saving an edit to an instruction or memory file, show each source line, its result, then what was added, changed and missing, with "none" for an empty class. Replies get none.
````

Setting it up:

1. **Find it.** Use the file the user's agent loads in every session. If several qualify, ask which one.
2. **Read it.** If the block is already there, compare instead of adding a second copy.
3. **Show the breakdown and get approval.** Raise any existing rule that clashes with the block; do not settle it silently.
4. **Add the block** near the top, and keep everything already in the file.
5. **Add the user's own chains** after it: their rules, and routes to their folders and files. Only what they ask for.
6. **Check it** in a fresh session: ask what the rules mean and compare the answer with the block.

Once installed, the main context wins over this copy. An audit compares the two and reports differences as `schema-drift`; tags the user added are not drift.

## Grammar

- A line is a chain: a noun, an optional `[value]`, then `.predicate[tags]` links.
- `is`: has this property or role. `only`: limited to. `not`: is not, must not. `partOf`: belongs or routes to these groups. These four never change.
- Nouns and tags are the same words in two positions. The noun comes before the first dot (`scope.is[narrowest]`); a tag sits inside a predicate's brackets (`.partOf[scope]`). A shared word links the lines.
- `fsdir`, `fsfile`, `url` and `date` are typed nouns: their value is a path, a link or a date, spelled exactly as it is. Placeholders such as `{c74}` sit inside those values. Any other noun is a plain word, like `schema` or `memory`.
- A noun without a value means every one of its kind. A leading `partOf` or `not` narrows which ones the rest applies to: `fsdir.partOf[stale].is[cold].not[delete]` means every stale folder is cold and is never deleted.
- A value can list several subjects: `detail[member,section,heading,tab]`.
- Inside `[...]`, dots and schema words are tags.
- Fences hold chains only. What a chain cannot carry stays as markdown outside the fence; Riff does not have to replace all prose.
- DRYWYC: Dont Repeat Yourself When You Can, mostly for `is`, `only` and `not`. About 10 repeats are ok; snowflakes earn representation.
- If the file path is self explanatory, then no need to repeat words as tags.

## Words

- A word has one part, or two parts joined by one dash, and at most 20 characters.
- Two parts go aspect first, domain second, as in plain English: the second part names the thing, the first narrows it. Test: "a/an <aspect> <domain>" reads as English, as in a standing rule, an added scope, one line.
- A dashed word names something: a thing, or a describing word such as `user-approved`. It is never a phrase with a verb or a preposition: `merge-overlaps` becomes `merged-lines`, and `beside-index` becomes `partOf[index-folder]`.
- One concept gets one word, and one word keeps one meaning throughout a file or a reply.
- A name the word rules cannot hold is referenced by its path: `fsdir[./skills/maintaining-workspace-portability]`.

## Rules

```riff
fence.only[chains]
convert[rules,routing,constraints].is[chains]
convert[code,commands,tables,layout-trees,frontmatter].is[unchanged]
convert[causal-notes,definitions,templates].is[markdown]
fact.is[relocatable]
declaration.only[minimum,asked].is[one-line]
edit.partOf[multi-line].is[DRYWYC-risk]
reuse[noun,tag,line,fence,section].is[first-choice]
added[predicate].only[schema]
word.is[free]
concept.only[one-word]
dashed-word.is[name].not[phrase]
document[own-declarations].is[winning]
example.not[scope]
group-tag.partOf[selector].is[every-chain]
group-tag.not[selector].is[first-chain]
narrowed-line.not[group-tag]
audit[unknown-predicate,synonym-words,path-repeat,fence-prose,duplicate-facts,schema-drift,invalid-word].is[flagged]
report.is[first-step].partOf[audit]
fix.is[one-line].only[approved]
```

## Examples

Each one is a prose source, then the chains it becomes.

- **Ordered fallback.** "Pick the narrowest scope: the repo folder, else a topic folder, else this root" becomes `scope.is[narrowest]`, then `fsfile[{hub path}/CUSTOM-MEMORY.md].is[first].partOf[scope]`, `fsfile[{topic}/CUSTOM-MEMORY.md].is[second].partOf[scope]` and `fsfile[CUSTOM-MEMORY.md].is[last].partOf[scope]`.
- **Alternatives.** "Merge overlapping lines, shorten wording, or move detail into a file" becomes `over-cap.only[merged-lines,shorter-wording,detail-file]`.
- **Several subjects, one rule.** "Open a member, section, heading or tab only when the overview lacks the answer" becomes `detail[member,section,heading,tab].only[overview-gap]`.
- **Rule plus exception.** "One line per memory; a detail file only when one line cannot hold it" becomes `memory.is[one-line]` and `memory.not[one-line].is[detail-file]`.
- **Order of steps.** "Report findings first" becomes `report.is[first-step].partOf[audit]`.
- **Name by path.** "Use maintaining-workspace-portability" becomes `fsdir[./skills/maintaining-workspace-portability].is[required]`.
- **Date format.** "Dates as YYYY-MM-DD" becomes `date[YYYY-MM-DD].is[format]`.
- **Clones.** "Never write in cloned repos" becomes `fsdir.partOf[clones].is[reference].not[writable]`.
- **Script.** "Run scripts/maxdocs.py, never read it" becomes `fsfile[scripts/maxdocs.py].is[reader].only[run].not[read]`.
- **Kept as markdown:** commands and their options, as a list under the fence; a reason, such as "common words load the scope on unrelated prompts"; a template, such as "a new scope file's first line is `fsdir[{scope}].partOf[{trigger words}]`".
- **Group tags.** A selector is a line that picks lines by a tag, like `line.partOf[rule].not[writable]`. A tag a selector uses goes on every chain made from the source line, so none slips out of the group. Any other group tag goes once, on the first chain. A line that opens with `partOf` or `not` cannot take an extra group tag without it being read as part of the narrowing; if it needs one, open the line with a noun instead.
- **Own declarations.** A document's declarations about itself win: where a document says `line.partOf[rule].not[writable]`, suggest the line instead of writing it.

## Output checks

The starter block defines each tag. These are examples; an example shows the tag, it is not the tag's scope.

**Added**

- `added-scope`: "always stick with session context" saved as a rule about recaps and next steps.
- `added-exception`: "unless asked" appended to a rule given without one.
- `imported-context`: budget reminders in a recap of an unrelated session.

**Changed**

- `flipped-polarity`: "stick with session context" keeps everything outside the session out; "leave out reminders" keeps only reminders out. The first saved as the second.
- `swapped-boundary`: "session", which is this conversation, replaced by "topic", which needs judgment.
- `generalised`: "this saved line used words the user never said" turned into "always reuse the user's exact words".
- `conflated`: five different failures called by a single name; "domain" meaning the area in one sentence and the thing in the next.
- `reason-rule`: "I was asking about this session" turned into a rule about recaps; "a neural syntax where chain just helps unlock model performance" saved as a second rule about chains, when it only explained the first.

**Missing**

- `dropped`: columns removed from a revised table.
- `undefined-term`: "your words, lifted", with "lifted" never explained.
- `unquoted-reference`: "swap the reword line" without showing the line.
- `unlabelled-change`: a revised table that dropped columns without saying so.
- `unlabelled-intent`: a question meant only as an illustration.
- `hidden-conflict`: a new rule narrowed until it no longer clashed with an older one.

## Edits

- **Corrections:** when the user's correction names a failure no tag covers, add a tag to the class line it fits in the main context, as a one-line edit, with its meaning in the list below. Add it to the starter block here, with an example, only when it would help anyone using Riff.
- **Second-model check:** where the workspace has the hook, an edit to a custom-memory file runs a fresh model on that file alone, which returns what it reads the lines to mean. Compare that reading with the input, class by class. If they differ, fix the line and show the user the breakdown again. Claude Code only; other agents skip it.
