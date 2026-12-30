# Englinoza

Englinoza is a free website for Arabic speakers who are learning English. It runs in the browser, needs no sign-up, and saves progress on the device.

[Play now](https://englinoza.netlify.app/)

## What is inside

- **Vocabulary**: 5,000 words from A1 to C2, played in rounds of ten.
- **Word types**: every word sorted into verbs, nouns, adjectives and adverbs, with a search, verb forms, plurals, comparisons, opposites, word families and 8 kinds of exercise.
- **Flashcards**: players star any word and review it at growing intervals, from one day to three months.
- **Grammar**: 24 topics with 240 exercises.
- **Challenge games**: 8 games with medals.
- **Duolingo English Test preparation**: practice for 13 task types, 20 numbered full tests and a quick test.
- **Mistakes**: wrong answers are collected and come back for review on later days.
- **Certificates**: one per level, plus grammar, test preparation and the complete programme. Each one has to be earned with a final exam or a set of finished goals.
- **Player profiles**: players can publish a profile and view those of others. Nothing is published before the player agrees.
- **More practice**: daily challenges, lessons, stories, writing, conversation and a placement test.
- **One step back**: a back button on every page returns to the screen before, at the same place in the list. The back button of the browser or phone does the same.

The site also works offline after the first visit, and has a dark mode.

## Site language

The language button in the header offers three choices:

| Choice | Buttons and instructions | Explanations |
| --- | --- | --- |
| العربية (default) | Arabic | Arabic |
| English + شرح عربي | English | Arabic |
| English only | English | English |

In both English choices, pages with explanations also have a button that switches those explanations between Arabic and English on the spot.

Word meanings and the questions in games and tests are the same in every language. Changing the language does not affect saved progress.

## Test preparation

The `/det/` section follows the order, timing and scoring scale of the real test.

- **Adaptive practice**: a right answer brings a harder question, and a wrong one brings an easier question.
- **Strategy drills**: each task type has a step-by-step plan, common traps and a short drill.
- **20 full practice tests**: 21 parts each, in the order of the real test, in 60 to 75 minutes. Every test has its own passages, conversations, photos and topics. Finished parts are saved, so you can stop and continue later.
- **Review**: after a full or quick test, every reading and listening question is shown with its right answer.
- **Practice by number or level**: choose easy, medium or hard, or open any passage, conversation or topic by its number.
- **Quick practice test**: 6 parts in about 12 minutes.
- **Reports**: an overall estimate from 10 to 160, four subscores, and feedback on writing and speaking.
- **Tools**: a daily plan, a warm-up, a phrase bank, a test guide, a score calculator, and a sound and microphone check.

The question bank holds:

| Task | Material |
| --- | --- |
| Read and Select | more than 4,500 real words and 521 invented ones |
| Fill in the Blanks | 372 sentences |
| Read and Complete | 61 texts |
| Listen and Type | 313 sentences |
| Interactive Reading | 49 passages, six tasks each |
| Interactive Listening | 48 conversations |
| Writing and speaking about photos | 80 photographs |
| Interactive Writing | 60 questions, each with three follow-ups |
| Read, Then Speak | 60 topics |
| Interactive Speaking | 40 topics, seven questions each |
| Writing and speaking samples | 54 topics |

Scores are practice estimates and do not guarantee an official result. Writing and speaking are marked by simple rules in the browser, which cannot judge meaning or pronunciation the way an examiner does.

Englinoza is independent and is not affiliated with or endorsed by Duolingo. The questions were written for this project.

## Run it locally

You need Node.js 24 and npm.

```sh
npm ci
npm run build
npx netlify-cli dev
```

Open the address shown in the terminal.

To preview only the pages after a build, you can use Python 3 instead:

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Then open http://127.0.0.1:8080/. Names, the leaderboard, profiles and device linking need Netlify Functions and Netlify Blobs, so they do not work in this mode. The contact form uses Netlify Forms.

## Project structure

The site is plain HTML, CSS and JavaScript with no framework. `build.mjs` joins the source files, minifies them and writes the result to `dist/`. Rebuild after every change, and never edit `dist/` by hand.

| Path | Purpose |
| --- | --- |
| `public/` | Pages, styles, fonts, images and all browser code |
| `bank/` | Question bank of the test preparation section, as text files |
| `kinds/` | Word types, irregular verbs, plurals, opposites and word families, as text files |
| `lang/` | English texts of the site, and the code that shows them |
| `netlify/functions/`, `netlify/shared/` | Server code |
| `build.mjs` | Build script |
| `netlify.toml` | Build, headers and functions settings |

### Browser code in `public/`

| Files | Purpose |
| --- | --- |
| `route.js`, `hub.js` | Page routing, the home page and the activity log |
| `back.js` | The back button: steps inside a page, the browser history and the place on the page |
| `game.js`, `words.js` | Vocabulary rounds and the word bank |
| `kinds.js`, `inflect.js`, `dictionary.js` | Word types section: its questions, the regular word forms and its pages |
| `cards.js` | Flashcards that players keep |
| `grammar.js`, `grammar-data.js` | Grammar section |
| `drill.js` | Exercise engine shared by several sections |
| `games.js` | Challenge games |
| `lab.js`, `voice.js` | Conversation, placement test and voice settings |
| `writing.js`, `read.js` | Writing and reading practice |
| `mistakes.js`, `awards.js`, `players.js` | Mistakes, certificates and public profiles |
| `plus.js`, `keep.js`, `backup.js` | Progress records, the second copy in IndexedDB, and backup files |
| `cloud.js`, `profile.js` | Device linking and player names |
| `lang.js` | Language button and its dialog |
| `sw.js` | Offline support |

### Test preparation files

| Files | Purpose |
| --- | --- |
| `det.js`, `det-data.js` | Shared base: task list, ability estimate and score scale |
| `exam.js` | Section pages, practice tests and reports |
| `exam-tasks.js` | The 13 task types |
| `exam-rate.js` | Marking for dictation, writing and speaking |
| `exam-coach.js` | Strategies, drills and phrases |
| `exam-bank.js` | Loads the question bank, plays the recordings and counts finished questions |
| `scenes.js` | Drawings: the speakers, and pictures for when a photo cannot be loaded |

`det.js` and `det-data.js` are part of the main bundle, `dist/play.js`. The other files are built into `dist/exam.js`, which only the `/det/` page loads. The questions are a separate file, `dist/bank.json`.

## Adding content

**Add new words and exercises at the end of their lists only.** Saved rounds and mistakes refer to items by position, so inserting, removing or reordering items would change what players have already saved.

### Word types

The files in `kinds/` are plain text, and the first lines of each file explain its format. `types.txt` gives every word of `public/words.js` one type, so a new word needs a place there too. Regular forms are worked out by `public/inflect.js`. Check your changes with:

```sh
node kinds/pack.mjs
```

The build runs the same check. It writes the lists to `dist/kinds.json` and the pages to `dist/dictionary.js`, which only `/words/` and `/cards/` load. `tests/kinds.mjs` builds every question once and checks that its answer is among the choices.

### The question bank

The files in `bank/` are plain text, and the first lines of each file explain its format. `first.js` holds the questions of the first release. Check your changes with:

```sh
node bank/pack.mjs
```

It lists every mistake it finds, such as a missing option or an answer that is not in the passage. The build runs the same check and stops if something is wrong.

The sentences are recorded in `public/audio/`. After you change or add a sentence, its old recording is ignored and the voice of the device is used until you record it again:

```sh
npm install --no-save kokoro-js wasm-media-encoders mpg123-decoder
node bank/record.mjs
node bank/record.mjs join
```

The first run downloads a voice model of about 330 MB.

### Screens and the back button

A page has a first screen and may draw others over it with `page()`. Tell `back.js` about them before drawing:

- `stepper.root()` for the first screen of a page.
- `stepper.open(name, back)` for a screen on top of it, where `back` draws the screen below. A third argument is a question to ask before leaving, as in a timed test.
- `stepper.up(path)` for buttons such as "all levels". It returns to that page where the player left it.

Without this, one step back leaves the page. Keep `history.state` when changing the address with `history.replaceState`. New pages need the `#stepBack` button in their `.crumb`, and `npm run check:dist` looks for it.

## Translating the site

The pages and scripts in `public/` are written in Arabic. Their English is kept in `lang/`, one text per line, as `Arabic == English`:

- `ui*.txt` holds buttons, titles and instructions, which are English in both English choices.
- `notes*.txt` holds explanations, which stay Arabic in "English + شرح عربي".

In a line, `{}` stands for a part that changes, `[day|days]` picks the singular or plural for the number before it, and `-` hides a text that English readers do not need, such as the translation of an English sentence.

After you add or change an Arabic text, add its English and run:

```sh
npm run check:lang
```

It lists every text that has no English yet. A missing text does not break the site: it is shown in Arabic. The build puts all the texts in `dist/en.js`, which only visitors who chose English download.

## How progress is saved

- Every answer is written to `localStorage` right away.
- A second copy, with one snapshot per day for the last seven days, is kept in IndexedDB. It is used if the first copy is missing or damaged.
- Players can link devices with a code, or download a backup file.

## Deployment

Netlify reads the build command, publish folder and functions folder from `netlify.toml`.

Existing player data lives in the original hosting account and on players' devices, not in this repository. Do not commit device-link codes or credentials.

If you publish your own copy, change the site address, page links, `sitemap.xml`, `robots.txt` and the AdSense publisher ID in the source files and `build.mjs`.

## Credits

The photographs in `public/photos/` were published under CC0 1.0 on StockSnap and Wikimedia Commons. Their [names, photographers and links](public/photos/sources.txt) are listed in the project. The voices were generated with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). They are not recordings of real people.

The word types in `kinds/types.txt` were sorted with the help of [WordNet 3.1](https://wordnet.princeton.edu/), Princeton University, and then reviewed for the meaning that the site gives each word.

Designed by Abdallah Alobaidy · [@7bo0d](https://www.instagram.com/7bo0d/)

## Vocabulary update

The existing 2,000 entries remain in place. Each of the 3,000 additional entries has a bilingual example in public/examples. The practice levels are approximate. See [vocabulary sources and licensing](public/examples/sources.txt) and [Tatoeba sentence credits](public/examples/credits.txt).

## Quality checks and release procedure

Use Node.js 22 or newer.

```sh
npm ci
npm run check
npm run build
npm run check:dist
```

GitHub Actions runs these checks for every push to main and pull request. Netlify runs the same checks before publishing from the linked main branch. Inspect the checks and the Netlify production deploy before announcing an update. The build does not rewrite sources. It keeps question IDs, storage keys, the encrypted save format and all 5,000 vocabulary entries stable.

The regression suite checks bounded JSON input, cross-site writes, score and identity validation, concurrent quest counters and best test results, vocabulary uniqueness and contextual examples, translated UI, question-bank assets, early dark mode, indexing directives and where the AdSense script can load. To test locally in a browser, serve dist from localhost and verify both languages, keyboard navigation, offline play after the first visit, an answered word, a writing exercise, and an exam recording. Production functions require the original site's Netlify Blobs stores; never test by deleting or replacing an existing player's records.

### The name and the old address

The site was called WordHop, at `wordhopen.netlify.app`, before it became Englinoza at `englinoza.netlify.app`. The old name stays in places that players never see, because changing them would lose data:

- the browser storage keys (`wordhop`, `wordhopTest`) and the `wordhop-keep` database
- `wordhop` as an accepted `app` value in backup files, so old files still open
- the Netlify Blobs stores (`wordhop-saves-v1`, `wordhop-players-v1` and the others) and the `wordhop-contact` form

Browsers keep progress per address, so progress from the old address does not appear at the new one by itself. The folder `old-address/` is a small separate site for `wordhopen.netlify.app`. It reads the saved progress in the player's own browser and carries it to `/move/` on the main site, which adds it to what is already there. It works like this:

- Nothing is deleted at the old address, and a second visit adds only what is new. The rules are in `public/move.js` and `tests/move.mjs`.
- The progress travels in the part of the address after `#`, which browsers do not send to a server, and `/move/` removes it from the address bar at once.
- `/move/` accepts progress only from `wordhopen.netlify.app`. Keep that Netlify name registered: whoever owns it can read the progress that players saved there and send progress to this site.
- Visitors without old progress go straight to the same page at the new address.

To publish the old address:

1. Open [Netlify Drop](https://app.netlify.com/drop) and drop the folder `old-address`. This creates a second site, next to the main one.
2. In the settings of that second site, change its name to `wordhopen`.
3. Publish the main site as usual, so that `/move/` is online. Then open `https://wordhopen.netlify.app/` in a browser that has old progress.

The folder has no build step. Drop it again on the same site only when its files change.

### Security and privacy limitations

- Device-link codes unlock encrypted progress and must stay private. The public nickname is not a login credential. Existing local and cloud saves remain compatible.
- The voluntary leaderboards accept client-reported scores. Their validation limits malformed and oversized reports but cannot prove that a player actually answered a question. A competitive leaderboard would require server-issued, replay-resistant question sessions and server-side scoring. Do not treat this leaderboard as an exam or prize system.
- Avoid simultaneous edits to the same active test/round on different devices. Independent counters and records merge, but active question state belongs to the device answering it. Best-effort browser backups do not replace an exported copy of important progress.
- Exam scores and CEFR placement are practice estimates. Englinoza is independent of Duolingo and does not grant official exam results. Automatic speech recognition is approximate and depends on the browser and device.

### Performance and monetization

Core pages and vocabulary are cached for offline use. The exam question bank and recordings load on demand; playback releases object URLs and bounds the in-memory and offline media caches. Some media needs a connection again if its cached copy is evicted. Audio selection keeps the US female preference at 0.8 speed; available voices vary with the browser.

AdSense remains restricted to standalone story pages and the publisher verification marker/ads.txt. Before monetizing, use the AdSense dashboard to confirm site approval, appropriate ad placements and consent messaging. For visitors in the EEA, UK and Switzerland, follow [Google's certified CMP requirements](https://support.google.com/adsense/answer/13554116) and configure applicable privacy messages using Privacy & messaging. Confirm consent behavior from the actual region. Do not encourage ad clicks or add ads to quizzes, navigation, sensitive progress or empty screens. Code checks alone cannot guarantee policy approval.
