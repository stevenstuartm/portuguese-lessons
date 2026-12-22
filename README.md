# Português do Brasil

A reference for practical Brazilian Portuguese (São Paulo accent), built for memorizing. Live practice happens with people, not here.

## Use it

Open `index.html` in a browser (double-click it; no server needed). Microsoft Edge has the best Brazilian voices for the ▶ buttons.

- **Show all:** read and learn.
- **Hide Portuguese:** see the English, say the Portuguese, then click the card to check. This is the step that turns recognition into recall.
- **Hide English:** the reverse.

## Organization

Topics are grouped by kind, and ordered by importance within each group. Learn them in any order.

- **Foundations:** sounds, survival phrases and the core grammar ideas (pronouns, gender, the verbs for "to be", how verbs work).
- **Core Vocabulary:** themed word groups.
- **Conversation:** phrase sets for real situations: restaurants, directions, family gatherings.
- **Advanced:** the subjunctive, the remaining tenses, idioms, regional differences.

The menu lists every topic. Grey ones aren't built yet.

### Verb tenses, by importance

present → *ir* + verb (future) → *estar* + -ndo (right now) → preterite (finished past) → imperfect (ongoing or habitual past) → commands → subjunctive (Advanced).

Verbs are taught as patterns. Learn the regular endings once; after that, the verb list shows only the irregular forms.

## Layout

```
index.html          page shell
app/render.js       turns data into pages (all presentation logic)
app/style.css       all styling
data/_manifest.js   the menu: groups and topics, ordered by importance
data/<group>/*.js   content, one file per topic
CONVENTIONS.md      the rules every content file follows
```

Content and presentation are separate, so the look can change without touching any data.
