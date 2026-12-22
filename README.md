# Português do Brasil

A reference for practical Brazilian Portuguese (São Paulo accent), built for memorizing. Live practice happens with people, not here.

## Use it

Open `index.html` in a browser (double-click it; no server needed). Microsoft Edge has the best Brazilian voices for the ▶ buttons.

- **Show all:** read and learn.
- **Hide Portuguese:** see the English, say the Portuguese, then click the card to check. This is the step that turns recognition into recall. In dialogues only your lines are hidden, so you can play your part.
- **Hide English:** the reverse.

When a card is revealed, mark it **Got it** or **Still learning**. Cards marked *Still learning*, from every topic, collect on the **Review** page. Marks are saved in your browser.

Options in the toolbar:

- **Shuffle:** mixes up the card order, so you can't rely on position.
- **Skip known:** in a hide mode, hides cards marked *Got it*.
- **Slow audio:** plays the ▶ buttons more slowly.
- **Speak on reveal:** in *Hide Portuguese*, plays the Portuguese when you reveal it.

Keyboard: **Space** or **Enter** reveals, **G** = got it, **L** = still learning, **arrow keys** move, **P** plays. Press **→** to start from the first card on screen.

Finding things:

- **Search** (press **/**) looks through Portuguese, English and notes in every topic. Click a result to jump to that card.
- **Links** in notes and tips go to the topic they mention. **Previous / Next** at the bottom of each topic follows the menu order.
- **Section addresses:** clicking a section in the sub-menu puts its address in the URL (`#topic/section`), so you can bookmark or share a spot.
- **Grammar Words** (in Foundations) explains every grammar term the lessons use.
- **Print** a topic to get a clean sheet with all the answers showing.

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
data/manifest.js    the menu: groups and topics, ordered by importance
data/<group>/*.js   content, one file per topic
CONVENTIONS.md      the rules every content file follows
tools/lint.js       checks every content file against those rules
.nojekyll           tells GitHub Pages to serve files as they are, without Jekyll
```

Content and presentation are separate, so the look can change without touching any data.

## Check the content

After editing any data file, run (needs [Node.js](https://nodejs.org), nothing to install):

```
node tools/lint.js
```

**Errors** break something and must be fixed: a file that doesn't load, a path whose letter case differs from the real file name (works on Windows, fails on GitHub Pages), a missing field, a link to a topic that doesn't exist, HTML in the data, two sections with the same address, or a card listed twice in one topic (its *Got it* mark would apply to both). **Warnings** are worth a look: a say-it spelling without exactly one stressed syllable, unmatched `*`, timing words like "now that you know", a topic named in plain text instead of `[[id]]`, a grammar word with no Grammar Words entry, the same phrase said differently in two topics, or a data file not yet added to git (it won't be published).

- `node tools/lint.js --dups` lists every phrase that appears in more than one topic. That's allowed, but the list shows where an edit may need repeating.
- `node tools/lint.js --sizes` lists each topic's item count against its size target.
