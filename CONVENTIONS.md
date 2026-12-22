# Conventions

This is the spec every data file follows. If a file breaks a rule here, fix the file. If a rule turns out to be wrong, change it here first.

## Target language

- **Spoken Brazilian Portuguese, São Paulo accent.** Teach what people actually say. Mark a formal or written form with `tag: "formal"`, and include it only when it's commonly needed.
- Use *você* forms. Treat *tu* and *vós* as regional or archaic: mention them only in Pronouns and Regional Differences.
- Use spoken Brazilian word order and pronouns (*eu vi ele*, not *eu o vi*).
- **Lead with what São Paulo says most.** In every section, the most common São Paulo form comes first (*Tudo bem?* before *E aí?*). A core phrase belongs on the page where someone would look for it, even if it is also in Survival Phrases. When another region's word differs, give the São Paulo word and name the other in a note.
- **Don't guess at frequency.** If it's unclear whether São Paulo speakers really say something, or how often, flag it for checking with native speakers instead of presenting it as common.

## Site interface

- **Mobile first, touch only.** Every feature must work by tapping on a phone. Don't add keyboard shortcuts or key handlers, or features that only make sense with a keyboard or mouse (hover-only controls, focus navigation). The one exception is the phone keyboard's own Go key in the search box.

## Writing rules for notes and examples

1. **Assume nothing.** Topics are read in any order, so every note must make sense on its own. Use a grammar term only if the note explains it in plain words, or links the topic that does. Every grammar term used anywhere must have an entry in Grammar Words (`data/foundations/grammar-words.js`).
2. **No timing or sequencing.** Never write "first week", "now that you know…", "later you'll…" or anything similar. Order comes only from where a topic sits in the menu.
3. **One idea, one or two short sentences.** If a point needs more than that, move it into a `concept` section or drop it.
4. **An empty field beats a vague one.** Never pad an entry. Text must teach something: a rule, how or when a word is used, or where related words live. Leave out intros, notes and tips that restate a title, list what a page or section contains, give study advice ("learn these by heart"), or reassure ("you'll be understood anyway"). An intro is optional.
5. **Each example:** one short sentence, showing the item's most common use, with a full natural translation. Give the literal meaning only when it helps memory.
6. **Gendered forms:** say plainly who uses which (e.g. "Men say *obrigado*. Women say *obrigada*.").
7. Always list nouns with their article (*o livro*, *a mesa*) so the gender comes with the word.

## Say-it spelling

The full key is on the Sounds page (`data/foundations/sounds.js`). In short:

- Syllables are separated by hyphens. The stressed syllable is in CAPITALS (the page shows it bold).
- One-syllable words stay lowercase.
- A tilde (ã ẽ ĩ õ ũ) marks a nasal vowel.
- `h` = Portuguese R/RR. `r` = a quick tap. `j`/`ch` = d/t before an "ee" sound. `zh` = j/ge/gi. `w` = l at the end of a syllable.
- Open vs. closed vowels are marked only in stressed syllables: `eh`/`ay`, `aw`/`oh`.
- Final unstressed -o, -e and -a are written `oo`, `ee` and `uh`.

## Data format

Each topic is one file, `data/<group-folder>/<id>.js`. File and folder names use only lowercase letters, digits and hyphens, and the file name matches the `id`. GitHub Pages treats `Food.js` and `food.js` as different files even though Windows doesn't, and it drops names that start with `_`.

```js
PT.register({
  id: "food",                 // must match the id in data/manifest.js
  title: "Food & Drink",
  intro: "Optional: a rule or a pointer to a related topic.",
  sections: [ /* see types below */ ],
});
```

Text can use `*word*` (shown as Portuguese/emphasis), `**word**` (bold) and `[[topic-id]]` (a link to another topic, shown with its current title: write *see [[verb-system]]*, never the title itself). Never put HTML in the data.

| type | fields | use for |
|---|---|---|
| `cards` | `items: [{ pt, say, en, ex?: [pt, en], note?, tag? }]` | vocabulary, phrases |
| `concept` | `text?: [..], points?: [..], examples?: [{ pt, say, en }]` | grammar ideas, rules |
| `table` | `columns: [..], rows: [[..]], sayCols?: [index]` | conjugation endings, patterns, keys |
| `sounds` | `items: [{ spell, say, rule, words: [{ pt, say, en }], note? }]` | pronunciation |
| `conjugation` | `verbs: [{ inf, say, en, forms: [[pt, say] ×4], note?, tag? }]`, optional `persons` | one tense per section; forms in order: eu · você/ele/ela/a gente · nós · vocês/eles/elas |
| `verbs` | `items: [{ pt, say, en, forms?: [[english label, pt, say]], ex?, note?, tag? }]` | verb lists: give only irregular forms; no `forms` shows as regular |
| `dialogue` | `lines: [[speaker, pt, en]]` | short exchanges in conversation topics; speaker "You" is highlighted; no say line (each phrase has a card) |
| `patterns` | `items: [{ from, to, rule?, words: [{ pt, say, en }], note? }]` | word-building rules (cognates, plurals) |
| `tip` | `text` | one short side remark |
| `glossary` | `items: [{ term, pt?, say?, def }]` | grammar terms: English term, Portuguese name, a plain definition ending with *See [[topic-id]].* |

Every section can also have `title` and `intro`. A section's address is made from its title (`#verbs/regular-ar-verbs`), so renaming a section breaks links to it.

A learner's *Got it / Still learning* marks are saved by topic `id` + the card's `pt` (for `verbs`: + section `title`; for `conjugation`: + section `title` + `inf`). So a card's `pt` can appear only once per topic, and a verb only once per section. Changing any of these clears that card's mark, so leave them alone when an edit doesn't need it.

To add a new content type, add a renderer in `app/render.js` (the `R` object) and its styles in `app/style.css`. Existing data files don't change.

## Size targets

These keep "complete" finite. They count items, not sections.

| Topic | Target |
|---|---|
| Common nouns | ~300 (beyond those in themed topics) |
| Common verbs | ~150, each with its irregular forms only |
| Adjectives | ~100 |
| Themed vocabulary (food, home, …) | 40–80 each |
| Conversation topics | 25–50 phrases each |

## Workflow

- **Build a topic:** ask Claude to "build `<id>`". It writes the data file and adds `file:` to that entry in `data/manifest.js`.
- **Update a topic:** ask Claude to "add …", "fix …" or "split …" for that topic. Only that data file changes.
- **Check:** run `node tools/lint.js` after any change. It must report 0 errors; fix warnings or confirm they're intended. When a phrase is in several topics (`--dups`), an edit to one copy usually belongs in the others.
