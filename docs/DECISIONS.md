# Decisions

A running log of calls made while you were away, with the reasoning, so you
can overturn any of them quickly. Newest first. Anything marked **worth your
eye** is either a judgement call I am least sure about or something with a
cost you should know about.

---

## 2026-11-03 — capture-expression roadmap, browser checks

Each entry gets a Chrome check after it merges, from a separate worktree. These
notes live on the local `verify-log` branch of that worktree (not pushed), so they
stay out of the runner's tree. Defects here are notes, not fixes.

### Entry 1: capture-control-surface (PR #1, `5986674`)

Checked at a true 375×667 viewport (an iframe, since this Chrome window will not
shrink), dark and light, on a five-string part with a chord and a triplet. Light
was the `prefers-color-scheme: light` tokens copied onto the root, not a real OS
theme. Dev server, on a separate origin, so your data was not touched.

Holds: strip reads as part of the neck; unarmed chip separated by its border in
both themes; armed chip is a solid accent bar; arming moves no control; sheet
readable with visible separators; chord edit through the sheet works and the field
keeps its text; no page scroll; all five strings shown. The sheet stayed open after
a simulated long press followed by the finger-lift click, which was review F2.

**Worth your eye:**

- **Long press on a real phone is unconfirmed.** Touch was simulated here and in
  the review. Android Chrome and iOS Safari need trying by hand.
- **Chord label still clipped.** With a chord and a tuplet, cursor at the end, the
  label loses 7.2 px of its 17.6 px height at the top of the staff. `main` recorded
  7.4 px, so the "no worse than main" test passes, but F18's fix has not removed
  clipping in this state.
- **Status row wraps with a chord active and stack armed.** "stacking onto the
  marked column", "start" and "end" each break over two lines, and the chord tones
  truncate. Review F23 records `main` doing the same, so it is not new, but it is
  the wrapped-label look this file calls a layout bug. Entry 2's longer latch
  messages may make it more common.
- **No release came from this merge.** The squash subject took the PR title, with no
  `feat:` type, so semantic-release had nothing to publish. This happened because my
  extra roadmap commit made it a two-commit PR. A single-commit PR keeps its
  `feat(...)` subject, as PR #2 did, so entry 1 reaches the changelog only if a later
  release picks it up by hand.

### Entry 2: playing-techniques (PR #2, `421b130`)

Same setup, on a five-string part with all four connectors and all six decorations:
`5 h 7 p 5 / 9 \ 5 7~ <7> (7) 7b t7 7m`. T048 is still unticked on `main`, because
its last item needs a real phone.

Holds, in dark and light: all four connectors can be told apart and `/` and `\` stay
crisp; `t7` reads differently from `5h7`; all five chips sit on one line and are
legible lit and unlit; toggles read on and off by fill, not hue; connectors stay
legible inside a selection and on the song page's raised surface. Each decoration
landed alone, so no toggle flipped on a simulated finger lift.

**Worth your eye:**

- **Hold a column and lift, on a real phone.** The last item of T048. Only simulated
  here.
- **A selection hides the top string.** With a selection up, G is out of view and four
  of five strings show. F18 measured `main` hiding one too, so this is not new.
- **Chord symbols truncate on narrow columns.** "Em7" reads "Em…" on capture and "E…"
  on the song page, which hides the chord. The `truncate` class is on `main` from
  before this roadmap, so it is not new, but later entries add no fix for it.

---

### Entry 3: generalised-grouping (PR #3, `eaa56ba`)

Checked at a true 375×667 viewport, dark and light (same iframe and token copy as
above), on a new six-string part of 23 columns. Touch is simulated, so this proves
appearance, not how it feels under a thumb.

Holds: any-size bracket from a six-column selection, with the selection ended and
the cursor unmoved; plain bracket; plain to numbered on the same columns; a selection
across a barline drops the numbered control and makes one bracket per bar; `ungroup`
from two columns removes the whole bracket; the sheet reads `tuplet of 6` and its
`ungroup` closes it; the triplet button makes no bracket from two notes, shows
`a triplet needs three columns in one bar`, and the message clears on the next tap;
16 offers a numbered control and 17 does not. Plain brackets show on capture, the
song page in both densities and the play view, and over a selected column. The empty
bracket reads as a bracket. All seven controls fit on one line, unwrapped.

Not checked: the `,-----,` export by eye (unit tests cover it); the control's digits
at 3 and 16 by eye (seen at 2, 4, 6, 8 and 10; 16 confirmed by its label only); whether
copy, cut and delete feel right, and thumb comfort, which need a real phone. T056,
the Postgres sync item, was run by the review, not by me.

**Worth your eye:**

- **Bracket numerals are faint.** 10.4px text at about 3.4:1 in light (`#8a8a94` on
  white) and roughly 3.5:1 in dark, under the 4.5:1 AA needs for text this size. They
  are legible but they are the weakest thing on the staff, and the number is the whole
  point of a tuplet. Added to entry 7.
- **A new bracket can land out of sight on six strings.** At rest the band shows the
  low strings, so making a group gives no visible result until you swipe up. Confirmed
  on the real flow. Already in entry 7.
- **The two bracket controls are 28px wide.** Above the 24px floor, well under 44px, and
  they sit side by side. Added to entry 7.

### Calls made while you were away (2026-11-04)

- **Six strings at 375×667: reachable by swipe.** You chose this; FR-020, SC-009 and
  INV-013 were amended in `specs/003`.
- **T021 and T023 narrowed, T057 and T058 added.** **Worth your eye.** Implement stalled
  on two broad tasks, so I cut each to what was done and moved the rest to new tasks.
  Nothing was dropped.
- **Entry 7, `usability-pass`, added after `reading-aids`.** **Worth your eye.** You
  asked for it; the contents are my reading. It audits every screen first, recovers
  height on capture, sets density by pointer rather than width, and closes the defects
  logged here. From Songsterr it takes ideas only: a collapsible control cluster,
  desktop keyboard shortcuts, bar numbers and section labels, a reading cursor, and
  width-filling tab in the play view. I saw Songsterr on desktop only, not its phone
  layout. The capture toolbars stay as a judgement call for that spec, because capture
  speed depends on one-tap controls.

### Entry 4: ascii-import, line classification (2026-11-04)

**Worth your eye.** Five reviews each found a blocker in how the parser tells a tab row
from commentary (13, 6, 3, 5, then 1 finding). I had planned to refuse any block the
parser could not place with certainty. I dropped that: refusing every line touching a
staff would refuse the lyric line between systems, which Story 2 scenarios 5 and 7
require. I took review F61's choice instead (T082): a line holding both a note and a
rail or pipe counts as a row. The cost is that lines like `-- Verse 2 --` move from
listed to refused, which is safe and cheap to overturn.

Still read as commentary on purpose (F62): `5 7 5 7`, `(5) (7)` and `5-sl-7`. They are
the declared edge of the rule. Reopen them on a real paste, not a wider sweep.

**Worth your eye, added after round 9.** Each round has moved the parser toward refusing,
and that has a cost in real pastes. Of 202 ordinary lines from tab headers, chord charts
and footers, each standing alone, 42 now refuse the whole paste until deleted (review F75,
rated MINOR): `Am7-D7`, `(c) 1999-2004`, `m.1-4`, `1-2-3-4-`. Each names its line, costs
one tap to delete, and none is read as notes. Hyphen-joined chord lists are the likeliest
to appear and the cheapest to narrow. Try a real web tab before judging this one.

### Entry 4: ascii-import, browser check (PR #4)

Checked at a true 375×667 viewport, dark and light (same iframe and token copy), on a
six-string song and a new empty song. Pasting was simulated by setting the box's value,
so a real paste gesture is still owed (quickstart §7), as is the 30-second phone timing
(SC-005) and the box with the phone keyboard up.

Holds: **Paste tab** and **+ part** share one line; the empty song's two buttons sit
together; 16px text in the box, so no iOS focus zoom from it; a 200-character line stays
inside its box and refusal with no sideways page scroll; refusals show line number, text
and reason legibly; the preview scrolls inside itself; the ignored list reads well in
light (`#5c5c66`, 14px). A two-system, eight-bar paste with commentary read as 8 bars, 40
columns with three ignored lines listed; a real import added part C and closed the box.

**Worth your eye:**

- **`|-` draws as one `⊢` glyph.** JetBrains Mono's ligatures are on (`font-variant-ligatures:
  normal`), so in the paste box and refusal lines, tab text is not shown as typed. Here that
  misleads: the whole point of those views is to show the characters. Added to entry 7.
- **A chord line refuses with the wrong reason.** `Am7-D7` above a staff says "This
  character is not part of the tab notation", which does not tell you it took a chord list
  for a tab row. This is the false refusal noted above, seen on a real shape. Added to entry 7.
- An empty song shows **Paste tab** twice, once in the header and once in the panel. Harmless.

### Entry 5: rhythm-and-tempo, browser check (PR #5)

Checked at a true 375×667 viewport, dark and light, plus a greyscale filter on light, on
a six-string part with all six durations set and 96 bpm. Touch is simulated, and nothing
here proves timing or sound; I could not listen to the click.

Holds: the capture header's tempo control is findable (`no tempo`, then the value); the
tempo sheet shows its reading large, and real clicks gave a clear out-of-range message;
all six duration positions fit on one line at 54×44 each; the rhythm row reads on the
play view in both themes and in greyscale, so nothing depends on colour; the click bar sits
below the tab rather than on it, and its controls are 44px high; Start gives Stop, a
beat dot and a silent-switch hint; Stop returns to Start. No sideways page scroll.

Not checked: a long title against the tempo control, the lit position in the inspector,
accent and soft beats told apart (I only saw the plain beat), the song-page rhythm row, and
a tempo read from real taps. Simulated taps did not register on the pad.

**Worth your eye:**

- **Rhythm marks sit left of their notes.** Measured text centres: marks at 55, 72, 91, 109,
  138, 165 against notes at 60, 79, 97, 119, 146, 173, so 5 to 10px left in 18 to 27px
  columns. The cells line up; the text in them does not. In a dense part a mark could read
  as belonging to the column before. Added to entry 7.
- **The marks are small:** 10.4px, the same size as the bracket numerals.

**Owed to a real phone:** click audible over a played bass; silent switch; airplane mode from
the home screen; screen stays on for five minutes; lock and incoming call stop it cleanly;
fast tapping neither zooms nor drops taps.

**Flaky test on main.** `review-redraw-ledger.test.ts` (from entry 4) runs at the default 5s
timeout. It passes alone, 26 of 26 in about 14s, but "row 1" timed out twice in the
pre-commit run while the runner was busy, blocking a docs commit. It is the same class as
entry 5's F17. Nothing is wrong with the parser. Added to entry 7.

### Entry 6: reading-aids, browser check (PR #6)

Checked at a true 375×667 viewport on the song page, in dark, and in light with a greyscale
filter, on a variant with one column removed, two added and a chord added. Play view
checked in dark and without a variant.

Holds: the control row fits with export, BPM, density and the view control; note names and
intervals were correct against the frets and against `Am` (`5`, `1`, `b3`, `b7`, `4`); with no
chord the intervals view shows note names and says so; marked columns read at a glance,
including in greyscale; the caption read `1 changed, 2 added, 1 removed`, which was right.
No sideways page scroll.

Not checked: variant marks on the play view (variants are not offered in the arrangement's
add buttons, so I could not put one there), the `·` mark, a print preview, the caption's
fit there, and a classic Windows scrollbar past the card's width.

**Worth your eye:**

- **The view control is 28px high**, like the density control beside it. Above the 24px floor,
  under 44px. Entry 7's audit should pick it up; it was not named in that entry.
- **Accidentals are all sharps**: `A#` and `D#` in a part with no chord or key. Correct, not
  always what a player would write.

### Entry 6: calls made while you were away (2026-11-05)

- **Timeouts in three test files, by hand.** **Worth your eye.** Entry 4's heavy sweeps ran on
  the default 5s and failed the commit hook while another project loaded the CPU. I added
  `vi.setConfig({ testTimeout: 120_000 })` to three files. No assertion moved. The review then
  caught that this broke entry 6's own guard, which it fixed in the plan and the guard.
- **Rebased PR #6 and force-pushed its branch.** The 1.9.0 release conflicted, and the branch had
  flipped `package.json` and `ci.yml` to CRLF. I kept the new scripts and main's line endings.
- **The 20ms budget stayed.** CI failed at 25.06ms and 23.39ms on a shared runner while the
  desktop passed. SC-009 says "on a desktop", so the check arguably measures the wrong machine,
  but I did not change a failing check. T073 sped up `compareVariants` instead, through
  implement and review, and CI passed. **Worth your eye:** the budget may flake on CI again;
  whether it belongs there is your call.
- **Set PR #6's title to `feat(...)`** so a two-commit squash still releases.

### Browser check: usability-pass (PR #7, `8de435d`)

Checked in Chrome from the verify worktree on a 375×667 same-origin iframe. The harness has a mouse pointer, so it shows the fine-pointer sizes. Touch sizes come from the e2e suite, not from this check.

**Works**

- Capture, six strings with a bracket, shows all six strings at 375×667 with no swipe, in both themes. The page does not scroll.
- Song page: tools and add-to-arrangement panels collapse and leave the parts in view.
- Play view wraps at 375 and at 1280, with bar numbers. No sideways page scroll.
- Highlight with the click following the notation: a solid 2px outlined column, clear in both themes, moves with the beat, stays above the control bar, and does not look like a selection. Tested with a real click after setting quarter notes on part B in the test origin's database.
- Selection row: copy, cut, delete and cancel all show.
- Help overlay lists only what works on the play view.

**Defects, for Jamie (not fixed)**

- The help overlay has no padding. `KeyboardHelp.tsx:55` lacks the `p-4` that `TempoSheet` has, because `Sheet` is `p-0`. The heading, keys and Close button sit against the sheet's edge at every width. One class.
- With four parts, the capture title gives way to `← …` at 375, so capture shows no song name. This follows from F28's fix, where the title yields first. Worth your eye: whether the name matters more than seeing a fourth chip.
- At 1280 on a short song, the play view's control bar sits directly under the card, mid-page. It is sticky, so it only reaches the bottom on a long song.
- A part whose notes lack durations gets no highlight and no way to find out why beyond `Click is a plain beat.` This is FR-053 as written.

**Calls made, worth your eye**

- `--chord-ch` is 7px, not 6.72px. Linux Chrome at 1× rounds glyph advances to whole pixels, which failed 14 CI tests. Not reproducible on Windows: the arithmetic matched CI's -4.96 and CI passed after the change. It costs 0.28px per character on columns a chord label widens.
- I split T072 and T106, cleared a stale block on T062, removed a false block on T181, and added T153 to T156, T173, T182 and T183 by hand.
- I ran T181's remaining slices myself outside the pipeline and ticked it, recording one failure not on its exception list. Review round 4 ruled it a test race in an untouched file (FU27).
- T121 was written so the double tap had to be fixed in the product, with its test left alone.

**Not checked**

Status row with stack armed, chord-tone contrast in the light theme, mouse density at 500×800, landscape capture, print preview, and sideways scrolling of a bar wider than a line on Windows. T114 stays owed for these. T108 to T113 are owed to a real phone. 33 non-gating follow-ups are in `specs/007-usability-pass/review.md`.

## 2026-11-02 — session with Jamie away

### Process

**Browser testing is now part of "done", not an afterthought.**
Three defects this session reached you despite a green suite, and all three
were rendering or wiring problems a test could not see: a selection band that
was invisible, a cursor highlight that buried the staff, and buttons wrapping
their labels. Playwright asserts structure; it does not have an opinion about
whether something is legible. Every visual change from here gets looked at in
Chrome at actual size.

**Verifying a colour through a magnified crop is not verifying it.**
I confirmed the selection band by zooming into a 400×120 region, which
flatters a subtle tint into looking obvious. Screenshots for colour and
contrast decisions are taken at actual size now.

**Two stale-artifact traps bit this session; both are now closed.**

- The long-running dev server served a CSS chunk that predated a whole
  feature. Source and clean build were both correct. If styling ever looks
  impossible, kill the dev server and `rm -rf .next` before debugging
  anything else.
- Playwright was reusing an orphaned `next start` left behind by an
  interrupted run, so the suite was testing a build from before the changes —
  a renamed button passed its own test. `reuseExistingServer` is now `false`.
  Costs ~20s a run; worth it.

---

### Fixed

**Light mode: the fretboard was unusable.** Worth your eye — this one was a
genuine defect, not a polish item, and nobody had ever looked at the light
theme. The cell tiers were `bg-raised` at 25% and 60% opacity. On near-black
that gives three readable steps; on near-white `bg-raised` *is* white, so the
tiers collapsed into the background and the fret numbers went with them. The
primary input surface effectively disappeared if your phone was in light mode.

Tiers are now explicit colour tokens per theme (`--fret-cell`,
`--fret-cell-inlay`, `--fret-number`) rather than opacity over a surface.
Checked in both themes at actual size.

The lesson generalises: opacity over a surface token is only safe when the
surface is dark. Anywhere else, name the colour.

---

### Merged: chord-tone highlighting (another Claude session)

**Worth your eye** — this is someone else's feature and I merged it on your
behalf. A second session built it in a worktree on `feat/chord-tones`: chord
symbols are parsed into notes, and the frets belonging to the chord in force
at the cursor light up on the neck. Roots in bold, the notes actually in the
current column still win. 26 new unit tests; the status bar now reads e.g.
`C · C E G`.

I reviewed it rather than taking their word, rebased it onto main, resolved
one conflict in the fretboard cell renderer, and verified it in a browser. It
is on main. Revert `6d62315..5982f0b` if you would rather it waited.

Two things I changed in the merge:

- Their background tiers used the opacity approach I had just removed for
  breaking the light theme, so the resolution kept their `tier`/`ink` split
  but on the per-theme tokens.
- **The feature silently did not work after merging**, and the measurements
  caught it where eyes would not have: the chord-tone colour was rendering at
  the resting grey. `.fret-cell { color }` was beating `text-accent`.

  The cause is worth remembering. Lightning CSS flattens `@layer components`
  into plain rules and hoists the layer declaration to the top, so custom
  classes land *after* the utilities in source order and win every specificity
  tie. Wrapping rules in a layer buys nothing here. The fretboard has no
  classes of its own now — the tokens are exposed as Tailwind colours and the
  component emits exactly one background utility and one text utility per
  cell. Nothing to override, nothing to order.

### `npm run dev:clean`

Turbopack's CSS cache went stale on the long-running dev server three separate
times today, each time silently: source right, production build right, browser
serving an older chunk. It is what made the selection highlight look invisible
to you. Added a `dev:clean` script that clears `.next` first, and documented it
in the README as the first thing to try when a style change appears to do
nothing.

---

### Design

**Favicon — the app was still shipping Next's default.** `src/app/favicon.ico`
was the 15KB scaffold file, so every browser tab showed the Next.js logo.
Replaced with the staff mark at 16/32/48 (469 bytes), generated by the same
script as the app icons. At 16px the five-string staff turns to mush, so the
small sizes drop to three strings and one note.

Next decodes `app/favicon.ico` at build time and its ICO reader rejects an
embedded PNG that is not RGBA — my first attempt broke the build outright with
"The PNG is not in RGBA format!". The generator writes RGBA now.

**Tab font: Geist Mono → JetBrains Mono.** Measured, not picked. At the 11px
the staff actually renders at, JetBrains Mono has a visibly larger x-height
than Geist Mono, IBM Plex Mono or Roboto Mono — and all four turn out to share
an identical 0.6em advance, so the digits get easier to read at zero cost in
columns per screen. Columns per screen being the whole point of this app, that
made it a free win rather than a trade.

**No third font.** Geist Sans stays for the interface. Nothing about a band
tool is improved by a more opinionated UI face, and a third family is weight
an offline PWA carries for no return. The wordmark is monospace, which ties it
to the content rather than to a logo typeface.

**Logo:** three strings and a note — the icon, simplified. Five lines close
into a grey block at header size. Deliberately not a guitar, a pick or a
quaver: the app is about tablature, and a staff with something on it is what
tablature looks like from across a room.

**Homepage:** the explanation now lives in the empty state and disappears
once you have a band. Someone opening it for the first time has no idea what
it is; someone opening it for the hundredth wants their bands and nothing
else.

### Paperwork

Added `/privacy`, `/terms` and `SECURITY.md`, linked from a footer and from
the sign-up form, which is the actual consent point. Written specifically for
this app rather than from a template — most of what a privacy policy usually
discloses genuinely does not apply, since there are no third parties, no
analytics and no advertising.

Two things I made a point of disclosing because nobody would guess them:

- **Deletes are soft.** Tombstoned rows stay in the database until purged.
  That is what makes offline merging work, and it is dishonest to call it
  deletion without saying so.
- **A full copy lives in the browser.** Which is also the reassuring half: if
  you never sign in, nothing leaves the device.

I am not a lawyer and this is not legal advice. For a band tool on your own
box it is proportionate; if you ever host it for strangers, have someone
qualified read it.

### ~~Needs you~~ RESOLVED: MIT (Jamie chose, 2 Nov)

**Settled.** `LICENSE` added, `package.json` says MIT, README links it.
The copyright line reads `jamiebclark` — the GitHub identity, since the only
other names available were "Jamie" and the machine's git label "Jamie
 Desktop". Say the word if you want your full legal name there instead; it is
a one-line change and worth getting right while the project is young.

The reasoning that was waiting on you is kept below for the record.

`gh repo view` reports the repo is **public**, and it has no `LICENSE`. The
default in that situation is *all rights reserved*: legally nobody may use,
copy or modify it, which is often not what someone publishing code intends.

I did not pick a licence because it is a grant to the public that cannot be
withdrawn from a commit once pushed, and it is a decision about your property
rather than a technical one. Options, briefly:

- **MIT** — do anything, keep the notice. The usual default.
- **AGPL-3.0** — anyone running a modified copy as a service must publish
  their changes. Fits self-hosted software if that matters to you.
- **No licence, make the repo private** — if it was only public by accident.
- **No licence, stay public** — fine as a deliberate choice; people can read
  it and legally not much else.

Say which and I will add it. I also checked the history for leaked secrets
given it is public: `.env` and `.env.local` were never committed, and the only
matches are placeholder variable references in the compose file. Clean.

---

### Merged: chord tones carried by weight, not colour

The other session found a real gap in my own fix, and I verified their numbers
from the committed tokens rather than taking them:

```
            chord tone      non-chord
dark        9.47 / 8.66     3.79 / 3.46
light       5.02 / 4.15     5.28 / 4.36
```

In the light theme the non-chord grey is *more* contrasty than a chord tone —
separation of −0.26. Both are legible, but "is this note in the chord" was
resting entirely on hue at matched lightness, which is the first thing to go
in glare, on a stage, or for a colour-blind reader.

Every chord tone is now semibold, with the root and a slash bass bold. Weight
reads identically in both themes and needs no colour at all.

The test that comes with it is the better half. Asserting roles and
aria-labels is exactly what let the original bug through — those were all
correct while the colour was gone, so the chord tests passed against a blank
neck. The new one reads computed font-weight off the cells, and they confirmed
it fails without the fix.

---

### Verified, not assumed

The other session checked something about the font change that I had not, and
it is the kind of thing that hides well: computed `font-weight` reports 600
whether or not the family actually has a 600, so the chord-tone weight test
would stay green while the distinction visually collapsed. `next/font` emits
`font-weight: 100 800` for JetBrains Mono, so 400/600/700 are genuine
instances off the variable axis — no synthesis, no snapping. Worth knowing if
anyone ever pins a static weight.

They also traced the "zombie server on port 3100" to its real cause, which
was running `npm run build` twice while their own `next start` held the same
`.next`. Same corruption I hit earlier in the day. The port was never the
problem, and `reuseExistingServer: false` does fail loudly as intended.

---

### Terminology: "chord" was doing two jobs

You spotted this and you were right. Two buttons were fighting over one word:
`stack` built an actual chord out of notes, while `chord` wrote the harmony
label above the staff. The one called "chord" was the one that did not make a
chord.

The annotation button is **chord symbol** now, and both tooltips say plainly
which is which. `stack` stays — it is a verb for what it does, and the tooltip
says "so they sound together as a chord".

One correction to the framing in your question: a chord symbol is not a key
change. `Am → C` inside a song is a chord change; a key change is a
modulation, and the app does not model keys at all. The original brief asked
for "chord changes above the tabs", which is exactly what this is.

### A test that was passing for the wrong reason

The new chord-weight test failed on desktop and passed on mobile, which looked
like a rendering difference and was not. It read the root cell's computed
weight immediately after clicking Set — before the chord annotation had
travelled Dexie → liveQuery → render — so the first cell read came back at the
pre-chord weight and a cell read a moment later came back correct. Exactly the
shape of a broken root style.

It now waits for `data-chord-role` to appear before measuring. Mobile had only
ever passed on timing luck.

### Machine housekeeping

Mid-afternoon everything started failing with `fork: Resource temporarily
unavailable`. The machine had 602 MB free and its commit limit was exhausted.
155 node processes were running, and the biggest by far was **not this
project** — an AdonisJS `bin/test.ts functional` run holding over 20 GB, plus
Nuxt dev servers for vr-ui-system, vr-campaign and vr-roadmap and a Next
server for crimeball.

I killed only the five stablature processes (leaked `next dev` and `next start`
instances of my own) and left everything of yours alone. That recovered free
memory from 602 MB to 72 GB, so the leak was at least partly mine. The Adonis
process may still be worth a look.

Related: do not run `npm run build` or the e2e suite while a dev server is up
on the same checkout. They share `.next` and corrupt each other — it produced
a fake test failure for the other session and a spawn failure for me.

### Generalised grouping (spec 003)

Events gain an optional `groupKind` (absent = ratio-derived tuplet, `plain` = a bracketed run with no ratio). Plain groups let any run be bracketed and numbered without implying a tuplet; the triplet button is unchanged and refuses runs that already carry a ratio. The toolbar's grouping controls moved to row 2 (Deviation 1 in plan.md) so seven controls fit one line.

- [ ] Person-level pass (real browser, both themes, actual size): quickstart §6 and the Postgres-backed sync scenarios are still owed.

---

_Entries below are added as the day goes._

### Usability pass: re-pinned e2e (spec 007, FR-065)

Each assertion below pinned a size the usability pass changed on purpose. None was weakened to hide a regression; the new value is what the contract names.

- `grouping-band.spec.ts`: selection controls `≤ 36.5` → `≤ 44.5` (all controls are `--control`, 44px). The barline-tap band test was **re-read, not re-pinned**: the band is now `flex-col-reverse`, and six strings fit at 667, so it now runs at 375×553 where the band still overflows and the swipe moves it.
- `capture-surface.spec.ts` chord form open + tuplet: band overflow `≤ 0` → `≤ 8`. Rows are 44px; the band scrolls under the one overflow rule rather than clipping. Strings-clipped bound unchanged.
- `rhythm-capture-height.spec.ts`: header `37` → `45` (the merged title row).
- `techniques-layout.spec.ts`: strip `38.8` → `39`, chip `30.8` → `31` (rounding to the new tokens).
- `grouping-queued-row.spec.ts`: `all synced` no longer renders, so the two waits became "no `N unsynced` text"; the Postgres poll is still the real check.
- `click-running.spec.ts` and `click-every-ending.spec.ts`: each now calls `openCluster(page)` before reaching the click cluster's controls (the Capture link, the tempo and click buttons). The cluster is collapsed behind `panel-play-cluster` on a phone, so the control is not in the page until the button is pressed; the assertions on what the click does when running or ending are unchanged.

### Usability pass: floors and reach (spec 007, US2)

- **`* { min-width: 0 }` moved into `@layer base`.** Unlayered, it beat every `min-w-*` utility, so no minimum width in the app ever applied (the capture back button computed to 0px). Now a `min-w-*` utility wins and the reset still applies elsewhere. Checked by the full mobile e2e run.
- **Floor walker (`INV-006`) reads "44 wide or as wide as its label" as: a control with text may be as wide as its label but never under 24px; an icon-only control meets the width.** Sentence links are the named list in `usability-helpers.ts`; the list was corrected to the real link texts ("Create one", "what is stored", "the terms", "Sign in", "privacy").
- **`INV-008` counts neighbours in the same row only.** Toolbar rows are 46px around 44px controls, so a control in the next row is 2px away by design and is not a mis-tap neighbour.
- **Paste box on touch:** the status line moves above the box. On focus the status scrolls to the top and the panel gains `--kb-inset` bottom padding, so there is room to scroll it clear of the keyboard.
- **`INV-013` ignores controls inside a scroller** (the neck, the staff): the scroller's edge cuts them, and the scroller is inside the insets. `PageHeader`'s back link lost its `-ml-2`, which put it 1px into the landscape inset.
- **Accepted:** none. Every walker finding was fixed.

### Usability pass: reading the staff (spec 007, US3)

- **Chord symbols are never truncated; a column widens instead.** Width is `calc(<w>ch + var(--col-pad) + max(0px, <chars> * var(--chord-ch) + var(--chord-gap) - room))`, where `room` is what the symbol owns (`chordRooms` in `src/lib/reading/staff.ts`). Only the screen widens; `layoutPart` and the export are untouched (`INV-015`).
- **Numerals, rhythm marks and bar numbers are 12px.** The bracket hook is 0.2rem (was 0.3rem), so on the touch row (0.95rem) the 12px numeral ends exactly at the line's top. `--text-dim` replaces `--text-faint` for the bracket and numeral.
- **`barNumbers` is wired on the song page only so far**; the play view takes it with the wrapped staff (T080/T081). `wrap` is accepted but draws nothing different until T080.
- **Baseline:** only `markup:*` entries of `baseline.json` were re-recorded (`RECORD_MARKUP=1 npx vitest run .../frets-unchanged.test.ts`); layout, ASCII, description and songText entries did not move.
- **Specs moved:** `techniques-surfaces.spec.ts` INV-003 measured column padding as a literal `0.6rem`; it now reads `--col-pad`. No other old spec needed a size changed.
- **`INV-018` waits for transitions:** it polls, since a button's colour transition otherwise reads mid-fade.

### Usability pass: reaching the tab (spec 007, US4)

- **Panels:** `Panel` (song-tools, song-arrange) and the click cluster's own button (`panel-play-cluster`, in `ClickBar`) carry the test id on the button itself, which has `aria-expanded`. `openTools`/`openCluster`/`openArrange` in `usability-helpers.ts` click it only when collapsed, and wait up to 3s for it to exist.
- **Song page height:** `PageHeader` `mb-5` → `mb-3`, song `main` `pt-3`, the arrangement heading `mb-1` and the tools row `mb-2`, so the first staff is at y ≤ 520 at 375×667 with both panels shut (SC-010).
- **Part card shows `{bpm} bpm` for now** (`part-heading`); it becomes `partHeading` text with T062.
- **Old specs moved (T061):** `click-bar-at-size`, `click-bar-fit`, `click-layout` (a fine pointer reads the 32px toolbar floor, touch stays 44; the follow chip sits in the open cluster, so `openCluster` first; the fit check's "touches" test only compares controls on the same row), `tempo-sheet-and-tempo` (`openTools` before the BPM field), `reading-helpers`, `reading-layout`, `reading-view`, `reading-sync`, `capture` (`openTools`/`openCluster`/`openArrange` after navigation). `songWorld` opens the arrange panel first.
- **T061 finished:** `reading-helpers.columnTexts` and the in-page digit watchers in `reading-view` drop the bar-number label (a label above a column, not its content); `choose` opens the cluster on the play view; `reading-view`, `reading-sync` and `sync` call `openTools`/`openCluster` before reaching the control or BPM; `reading-view` uses `a[href$="/play"]:visible` (the header link is absent on touch); `reading-layout` INV-014 finds the carried chord by `.text-accent` (the row no longer truncates) and INV-036 ignores `data-column` ids and bar-number digits (they differ by pass). Product fix: the play view shows `ViewControl` only when the song has an arrangement (INV-007).
- **US7 (reader):** `parse.ts` gains `joinedByQuality` (one line in `readsAsProse`), the `chords-joined` code and `looksJoined`, mapped in `failed`. Spec 004's probes still fail only the 19 recorded; F75 "apart from a staff" is 39 of 202 (was 43). `spec004-holds.test.ts` is timing-sensitive, so it runs as `npm run test:spec004`, not in `npm test` (it flaked other tests under load and the pre-commit hook). `e2e/import-flow` calls `openTools` before the density buttons (they moved into the tools panel, T044). The INV-028 mutation (accept `A7-D7` in `joinedByQuality`) is caught by `spec004-holds`, not by `paste-joined-chords`: those lines stay refused through another path.

### Usability pass: amendments to earlier specs (spec 007, FR-064, FR-065)

Each earlier requirement below carries an `Amended by spec 007` note on its own line; `npm run check:usability-amendments` pins that.

| Spec | Requirement | Before | After |
|---|---|---|---|
| 003 | FR-020, SC-009, plan INV-013 | Six strings: at most one string out of view, swipe to reach | Four, five and six strings stay in view with a chord row and a bracket row; swipe is for seven strings or a shorter screen (FR-020 reworded exactly as 007 FR-064) |
| 001 | FR-026 | Rows listed as header, chips, staff, status, chord form, controls, latch strip, neck | Same rows, grouped; toolbars 10 to 19px closer to the neck; still no page scroll |
| 002 | SC-006 | "toolbar position unchanged" | Rows move up 10 to 19px and grow to the touch floor; chips still one line |
| 004 | contracts/reader.md, INV-010 | Ordinary-line cost 43 of 202 | 39 of 202; hyphen-joined chords are refused as `chords-joined` |
| 005 | FR-013 to FR-015, FR-026 | Marks 10.4px left of their notes; click bar always open | Marks 12px under their notes; bar is a cluster behind one 44px button |
| 006 | FR-001 | View control always visible | In the tools panel (song page) and the cluster (play view, only when the song has an arrangement) |

Deviations 1 to 19 of the plan that change an earlier decision are those above plus: light `--accent` `#b45309` → `#a74d08` (1); `PageHeader` one row everywhere (5); section name in the pass's head row (8); paste status above the box (10); `Tuning` in the tools panel (19); the hint `tap a column to insert after it` removed (15); a hidden scrollbar on a bar wider than a line (7).

Pinned tests that moved with these (none deleted, none weakened): `baseline.json` (markup entries only), `capture-surface.spec.ts`, `rhythm-capture-height.spec.ts`, `techniques-layout.spec.ts`, `grouping-band.spec.ts`, `grouping-layout.spec.ts`, `grouping-controls.spec.ts`, `grouping-queued-row.spec.ts`, `click-bar-at-size.spec.ts`, `click-bar-fit.spec.ts`, `click-layout.spec.ts`, `click-bar.test.tsx`, `reading-view.spec.ts`, `reading-layout.spec.ts`, `reading-sync.spec.ts`, `reading-helpers.ts`, `variant-marks.spec.ts`, `tempo-sheet-and-tempo.spec.ts`, `rhythm-marks.spec.ts`, `rhythm-unknown-values.spec.ts`, `capture.spec.ts`, `sync.spec.ts`, `techniques-surfaces.spec.ts`, `grouping-surfaces.spec.ts`, `TabStaff.test.tsx`. Where one has not needed an edit, it is named here because the plan expected it might.

Audit, before and after (375×667, production build): targets under 24px went from 7 on the song page to 0 and chord labels are no longer cut. Full figures: `specs/007-usability-pass/audit/before.txt`, `after.txt`, `outcomes.md`.

### Usability pass: guards that fail by design (Deviation 12)

`check:untouched`, `check:untouched-rhythm` and `check:untouched-reading` (guards for specs 004 to 006) report CHANGED on this branch because they name files this entry changes on purpose. None runs in CI. `check:untouched-usability` is the guard for this entry and is clean; its parse.ts check now treats a doc comment as belonging to the declaration it precedes.

## 007 T118 — neck baseline height gets a fine-pointer figure

`e2e/capture-surface.spec.ts` INV-011 failed on the desktop project by 23.98px. Cause: FR-023's fine-pointer frets (`--fret: 2rem`, 32px against 36px), six strings, 24px shorter. Not a layout defect. Before: one baseline, `NECK_HEIGHT_BASELINE_PX` = 238.390625. After: that figure stays for the coarse pointer (touch sizing unchanged); a fine pointer has `NECK_HEIGHT_BASELINE_FINE_PX` = 214.40625, picked by `(pointer: fine)`.

## 007 T119 — inspector parity spec opens the tools panel before Download

"inspector parity with the toolbar" (x6, desktop) timed out finding the Download button. The product is right: spec 007 moved export into the song page's tools panel. The spec's own `exportText` (a copy of the helper) did not call `openTools`. Added the call; all 42 runs pass on both projects. No product change.

## 007 T120 — wrapped play view: one product fix, two stale expectations

`e2e/reading-layout.spec.ts` INV-016 (play view frets, pass 1) and INV-017 failed on the play view, which wraps its staves (007).
- **Product fix:** the wrapped staff was `position: relative`, so its caption anchored to the staff and sat 12px over the last line. A new `.tab-wrapped-body` carries the positioning and the gutter; the caption now anchors to the card, as it does unwrapped.
- **Stale, amended:** INV-016's "gap between" and "row level" checks assumed one line. They now apply per line (a new line is a jump of more than 8px, or a part that starts below the last). INV-017's "card height holds across views" now covers the song page only: on a wrapped staff, notes and intervals cells are wider than frets and can need another line (play #0 at 375px: 248.7px in frets, 425.5px in notes). Holding height there would mean padding every column to the widest view, which costs the density FR-023 asks for.

## 007 T121 — a double tap on Set no longer reaches the screen behind the sheet

The second tap of a double tap on Set, 40 to 160ms after the first, landed after the sheet had closed and added a column. Fixed in `TempoControl.tsx`: when Set closes the sheet, presses are eaten at the window for 300ms (`shieldPresses`), except on the tempo control and inside a sheet, so reopening the sheet is never refused. The test is unchanged. The sheet component itself is untouched, so no other sheet gains the delay.

## 007 T183 — `--chord-ch` is 7px, not 0.6em

CI failed 14 e2e tests (chords touching, gap under 2px) on both projects. Before: `--chord-ch: 0.42rem` (6.72px). Linux Chrome at device scale 1 rounds glyph advances to whole pixels, so each of 32 characters was 7px: 224 against 32 × 6.72 + 4 = 219.04, a shortfall of 4.96px. Windows positions glyphs at subpixel precision, so it passed locally. After: `--chord-ch: 0.4375rem` (7px) in `src/app/globals.css`. The tests are unchanged.

## Usability-pass follow-ups (after the browser check)

Calls made without waiting, per the standing instruction. Worth your eye: the first two.

- **Capture title gets an 8ch floor (worth your eye).** With four parts at 375px the title gave way to `← …`, as surfaces.md allowed. Now the back button keeps `min-w-[8ch]`, about `← Smoke…`, and the part chips scroll sooner. The open chip is still scrolled into view, and every FR-001 row test is unchanged. Reverse by putting `min-w-(--control)` back in `CaptureScreen.tsx`.
- **The untimed plain beat says why (worth your eye).** When a part has no note lengths at its start, the follow switch is hidden, and the words were only `Click is a plain beat.` They now add `Nothing at the start has a note length to follow.` When the reader has switched following off, the words are unchanged, because they already know why. FR-053 itself is unchanged: there is still no highlight on a plain beat.
- **Not changed: the play view's control bar still sits under the last staff on a short song.** Tried pinning it to the foot of the screen. That broke INV-024 (`click-double-tap.spec.ts`, `click-bar-fit.spec.ts`). Starting the click adds a help line, so a bar anchored at the foot grows upward, and the second tap of a double tap lands on whatever moved under it. Anchored at its top, the bar grows downward and stop stays clear of where start was (research R17). Fixing both would need the bar's running height reserved at rest. Left as it was.
- **The shortcut overlay gets `p-4`**, as the tempo sheet has. `Sheet` is `p-0`, so its text sat on the edge.
- **Test races from main's CI, fixed as the review said:** FU27 (`variant-marks.spec.ts` waits for the variant line before reading it) and FU22 (`usability-bars-sections.spec.ts` waits for a column, not just the staff).
- **The help reopens on a quick second `?` (FU24).** `Sheet` closes its dialog in an effect, and the dialog's `close` event arrives a task later and calls `onClose`. A `?` in between reopened the help, then the late event closed it. `Sheet` now ignores the `close` event of a close it made itself. Adopted as `e2e/usability-help-reopen.spec.ts`, asserting every delay from 0 to 200ms: 6 of 6 failed without the fix, 45 of 45 passed with it (with `usability-keys.spec.ts`, x3). Not fixed: Escape and then `?` inside the same task still toggles the help shut, because React has not heard about the native close yet. No hand is that quick, and the test pauses 120ms there, as the probe did.
- **Still open: `durations.spec.ts:7` fails under full-suite load** (6 workers locally). Only one of the two expected marks is found. It passes 8 of 8 at 4 workers, with or without this branch's changes, and a waiting assertion did not fix it, so the cause is not a read-once race. Not chased further.

## 008 T056 — "unchanged" applies where two whole lines do not fit; two usability specs are re-pinned

A four-string line with a bracket is 116.8px, so two lines and the gap (245.6) fit the 257px band at 375×667, and FR-002 wraps it. That contradicts "unchanged at 375×667 for 4 and 5 strings" and trips `usability-height-budget.spec.ts` (it counts distinct `.tab-cell` tops, one per string) and `usability-staves.spec.ts` INV-016/017 (chord past the staff, measured on the wrapped capture).

**Decided: accept FR-002 and amend the two specs per line.** FR-003 and INV-001 now read "where two whole lines do not fit"; six strings with a chord and a bracket at 375×667 stays byte-identical (the deciding case, `polish-band-unchanged.spec.ts`). `usability-height-budget.spec.ts` counts the strings of the cursor's line and still requires all of them in view; `usability-staves.spec.ts` `measureSurface` takes each chord's edge from the run it sits in. Both left the "must pass unedited" list and `scripts/untouched-by-polish.sh`, and join the re-pinned table checked by `check:polish-amendments`.

**Rejected:** (b) a minimum band height below which capture never wraps. It is a hidden breakpoint, which FR-002 forbids (wrapping depends only on the height available). (c) Shrinking the touch rows or dropping a row so four strings still do not fit. It breaks FR-003 at 375 for the six-string case.

## 008 T027 — saving words: three e2e specs re-pinned (FR-028)

Signed-out users are no longer told `N unsynced`; the words are `Saved on this device` (top bar) and `saved · sign in` (capture header). Each edit below follows from that, none weakens a check.

- `grouping-queued-row.spec.ts`: the quiet state waits for no `N unsynced` AND no `Saved on this device` / `saved · sign in`, so it cannot pass on a page that merely lost the count. The Postgres poll is still the real check.
- `capture-matrix.spec.ts`: the many-pending cases pin the short form (`saved · sign in`, named `SAVED_HERE_NAME`) in place of `N unsynced`.
- `rhythm-capture-height.spec.ts`: INV-009 pins the short form in place of `N unsynced`; the header and control measurements are unchanged.

## 008 T036 — part card actions move into a menu: seven e2e specs reroute through `partAction`

The card face no longer carries Delete, `+ variant` or Edit (FR-012, FR-015); they live in an `OverflowMenu`. Each spec below pressed those controls directly, so each now calls `partAction(page, label, item)` from `e2e/part-card-helpers.ts`. Every assertion after the press is unchanged; no check is weakened.

- `e2e/capture-surface.spec.ts`: the deleting page uses `partAction(…, "Delete")`; "the part is gone" asserts the part's menu trigger is gone.
- `e2e/capture.spec.ts`, `e2e/grouping.spec.ts`, `e2e/sync-no-lost-rows.spec.ts`: `+ variant` through the menu.
- `e2e/reading-sync.spec.ts`: `+ variant`, Delete and the Nth part's Edit through the menu (the Nth part is labelled by its letter).
- `e2e/variant-marks.spec.ts`, `e2e/variant-marks-paint.spec.ts`: `+ variant`, Delete and Edit through the menu.
- `e2e/usability-toolbars.spec.ts`: the "part delete" gap is measured with the menu open (Delete against its nearest item, ≥8).

`e2e/usability-every-input.spec.ts` stays unedited.

## 008 T037 — `capture-surface.spec.ts` counts the cursor's line, not every wrapped line

On a fine pointer at 375×667 two whole lines fit, so FR-002 wraps the capture band (same cause as T056 above). Three measurements counted every `.tab-cell` in the staff, so a wrapped staff read as "strings clipped" (15 vs ≤2) and "rows outside the band": INV-012 "needs no scrolling", INV-012 "keeps its strings during a selection", and "chord form open". Each now reads the cursor's line (its caret's run when wrapped, the staff when not), as `usability-height-budget.spec.ts` does. Bounds are unchanged; the page-overflow and band-overflow checks are untouched.

## 008 T048/T049 — measured figures, the re-pinned tests, and what the plan decided

**Measured before (research R1, R6, R7, R10), six strings with a chord row and a bracket row, cursor at the end:**

| Size | Band content | One line | Two lines + gap | Blank at rest, before | Blank at rest, after |
|---|---|---|---|---|---|
| 375×667 touch | 186 | 184 | 380 | 2 | 2 (one line, unchanged) |
| 390×844 touch | 363 | 184 | 380 | 179 | 179 (Deviation 1: two lines need 380, the band has 363) |
| 412×915 touch | 434 | 184 | 380 | 250 | 54 by R1's sum, 434 − 380 |
| 1280×800 fine | 376 | 155.2 | 322.4 | 220.8 | 53.6 by R1's sum, 376 − 322.4 |

"After" at 412×915 and 1280×800 is pinned by `e2e/polish-band.spec.ts` INV-003, which asserts the blank above the first line in view is less than one line (13 of 13 passed on the production build). The research probe (`specs/008-usability-polish/research-probes/measure.probe.ts`) was re-run and now builds a multi-bar part so that capture wraps, and reports `runs` and `blank`; its blank figure at 1280×800 and 390×844 reads the band before it has settled and is not the pinned number, so the spec's is the one to trust. 375×667 and 390×844 stay one line, as designed.

- **R6, top bar:** inner width 343, 102.4px free beside `2 unsynced`; `Saved on this device` is 107.9, so 66.5px is left once the 72px count goes.
- **R7, capture header:** `saved · sign in` is 69.4px against the 73.9px `99 unsynced` budget (fallback `local · sign in`, 64.0).
- **R10, status row:** the tightest case has 5.6px spare; 1px rules and a 2px gap net −3px there. Semibold symbols cost 0px (JetBrains Mono is width-stable).

**Existing tests changed on purpose (named here for `check:polish-amendments`):** `e2e/usability-floors.spec.ts` (FR-036: the song-page walk also runs with a part menu open, floors unchanged); `e2e/grouping-queued-row.spec.ts`, `e2e/capture-matrix.spec.ts`, `e2e/rhythm-capture-height.spec.ts` (saving words, FR-028); `e2e/usability-status-row.spec.ts` (FR-033: `read` walks segments by test id, plus separation checks); `e2e/capture-surface.spec.ts`, `e2e/capture.spec.ts`, `e2e/grouping.spec.ts`, `e2e/reading-sync.spec.ts`, `e2e/sync-no-lost-rows.spec.ts`, `e2e/usability-toolbars.spec.ts`, `e2e/variant-marks.spec.ts`, `e2e/variant-marks-paint.spec.ts` (FR-018, through `partAction`); `e2e/usability-height-budget.spec.ts` and `e2e/usability-staves.spec.ts` (FR-003 as amended, per line). Detail is in the T027, T036, T037 and T056 entries above.

**Deviations 1–3 and decisions 4–11 (plan.md, all cheap to overturn):**

1. 390×844 with six strings, a chord and a bracket stays one line (380 needed, 363 there).
2. A part that fits whole shows every line, even with lines below the cursor's.
3. Beside a triplet refusal a ten-character symbol is cut (376.4px needed of 351), carried over from spec 007 Deviation 3.
4. "Shown as cut" is an ellipsis while there is room, else the segment and its rule clip to nothing.
5. More routes anchor the caret than FR-005 lists (space, barline, paste, delete, the contextual row, cut/delete of a selection, entering wrapped mode, resizes).
6. The part menu is modal; closing one and opening another is two taps.
7. The capture short form is `saved · sign in`.
8. The top bar's words are `Saved on this device`, in the sans face. (Plan Deviation 8, 4-string parts wrapping at 375×667, is the T056 entry above.)
9. A just-signed-in user may see the saved words for one sync cycle; fixing it would touch the fenced `src/lib/sync/`.
10. `--line-gap` moves to `:root`, value unchanged.
11. The status row's gap goes from 4px to 2px.

## Browser pass findings (T052)

Not yet done. It needs a person at a real browser (`quickstart.md` §6, four sizes, both themes), plus the three phone checks of §7 (T053–T055).

## 008 T050 — `check:untouched-reading` reports this branch's own files

`scripts/untouched-by-reading.sh` is spec 004's fence, diffed against `main`. It now lists `src/app/page.tsx` (the band list's song count, FR-021), `src/components/capture/StatusRow.tsx` and `useCaptureBand.ts` (US-1, FR-033). All are planned work for this spec, whose own fence is `check:untouched-polish` (passes). The script is left as it is: loosening an earlier spec's fence is a decision for a person, not for this pass. Also: `no-id-branch.test.tsx` now reads the status line from `StatusRow.tsx`, where it moved, with the same assertions.

## 008 T050 — `techniques-positions.spec.ts` presses `+ variant` through the menu

Found by the full e2e run: its "a variant carries the transition" test pressed the `+ variant` button on the card, which FR-012 moved into the menu. It now calls `partAction(page, "A", "+ variant")`; every assertion after is unchanged. `polish-saving.spec.ts:45` (signed-in) and `techniques-surfaces.spec.ts:86` failed once under full-suite load and passed on a rerun of the three files; not chased.

## 008 T060/T061 — `usability-status-row.spec.ts` checks FR-031's order: the tones give way before the duration (FR-036)

Review F2: at 375, 78 of the 465 states cut `cursor-duration` while `status-tones` still had width (for example `Am` with `whole note`), because both segments were `min-w-0 truncate` with equal shrink. `readSegments` in `e2e/usability-status-row.spec.ts` now fails a state where `cursor-duration` is cut (`scrollWidth > clientWidth`) while `status-tones` has width, and its matrix gains a whole-note duration with an `Am` chord. Seen failing on 6 states first. The fix is `shrink-[1000]` on the tones and `shrink` on the duration in `StatusRow.tsx`; each still ellipsizes while it has room. `contracts/status-row.md` sketch updated. The full review probe `INV-021-022-status-matrix` passes (15 tests, 0 problems).

## 008 T062/T063 — spec 007 FR-026's amendment note says what changed (FR-035)

`check:polish-amendments` now requires each FR-035 member's `Amended by spec 008` note to state its change, not only carry the marker. It failed on 007 FR-026, whose note omitted the order of giving way. Before: "…segments are separated by rules and the row gap is 2px; beside a triplet refusal a ten-character symbol is cut (Deviation 3)." After: the same, plus "the duration may give way after the tones (FR-031), so the tones are cut first and then the duration."

## 008 T064–T067 — round-1 review probes adopted as specs, one file per probe

The probes that held are now `e2e/polish-band-{rows-sizes,every-trigger,every-column,repeat-column,tap-latency,after-figures,caret-chord,same-result,followtail}.spec.ts`, `e2e/polish-part-card-menu.spec.ts` and `e2e/polish-saving-{surfaces,short-form,error-first}.spec.ts`, with the drivers in `e2e/polish-review-helpers.ts`. Separate files rather than appending to `polish-band-interactions.spec.ts`, `polish-part-card.spec.ts` and `polish-saving.spec.ts`: the probes share top-level names and are long-running, so one file each keeps them from colliding and lets them run alone. `polish-band-caret-chord` is test 2 of the caret probe only (test 1 waits on review.md FU1). One change to a probe: the every-trigger negative control now runs only where the part overflows; on the 1280×800 fine config its part is one line, so there is no line to swipe away from the cursor. `polish-band-every-column` failed once in a parallel run (the band was momentarily absent) and passed alone with one worker.

## 008 T068 — `polish-saving.spec.ts` INV-018 signed-in holds the push

The re-verify run found the signed-in case failing: with the push aborted the top bar shows "Failed to fetch", which outranks the count (INV-020), so the spec never saw "N unsynced". The spec now holds the push for that case, as the adopted `polish-saving-surfaces` does. A test-only change; the product behaves as INV-020 says.

## 009 — re-pinned tests

Each pin below changed because the rhythm row now draws stems, beams, flags and rests instead of letters. None was weakened; the new assertion reads attributes and sizes, never the text of a symbol.

- `tab-staff-rhythm.test.tsx`: the cells' marks were `8`, none, none, `q` as text; they are now each cell's `data-duration` (`"8"`, none, none, `"q"`). The no-duration case is unedited.
- `TabStaff.test.tsx`: "draws rhythm marks at 12px" becomes the FR-027 sizes (stem 1px, beam 2px, flag stroke 2px); the 12px numeral is still pinned.
- `e2e/rhythm-marks.spec.ts`: marks are read by `data-duration`; "fits" is every part inside its column's rect; "under its column" is the stem, rest or oval centre against the fret's centre. Contrast, opacity and distinctness assertions unchanged in spirit (six distinct durations, ≥ 4.5, opacity 1).
- `e2e/rhythm-members.spec.ts`: the offset probe measures the stem, rest or oval, not a text range (the old `textContent` guard would have skipped every column).
- `e2e/durations.spec.ts`: first cell `data-duration="8"`, second has none. The capture-staff "no `tab-rhythm`" assertion stays until Phase 5 (US3) makes capture draw the row; T029 flips it.
- `e2e/click-following.spec.ts`, `e2e/click-running.spec.ts`, `e2e/click-state.spec.ts`: the bar's marks are read from `data-duration`; "no mark" is no `data-duration`.
- `e2e/usability-neck.spec.ts`, `e2e/usability-contrast.spec.ts`: a drawn mark has no font size, so the 12px rule is kept for numerals and bar numbers only; marks are counted by `data-duration` and checked to stay inside their column (neck), and their sizes are pinned in `e2e/notation-alignment.spec.ts`.
- `e2e/usability-staves.spec.ts`, `e2e/usability-staff.spec.ts`: the "mark on the note" centring now measures the stem/rest/oval rect; the old `textContent` guard had become vacuous.
- `e2e/notation-flags-clear.spec.ts` (T063): adopted from review-probes INV-008; stroke-inclusive ink must lie in the stem band, end 1px above the bracket line, and leave the lowest fret label's pixels unchanged. New, not a re-pin.
- `scripts/check-line-endings.sh` (`npm run check:line-endings`, T065, review F1): new guard. Fails when a modified tracked file's working-tree ending differs from its index ending, when a new file under `src/`, `e2e/` or `scripts/` holds a CR, or when `git diff --stat` differs from `--ignore-cr-at-eol`. Phase 9 had turned this file CRLF; it is LF again.
- `e2e/usability-surfaces.spec.ts`: unchanged; its mark read still passes (the element exists), and font rules apply to text only.
- Glyph changes found by the 009 symbol probe: whole and half rests were near-identical at 20px; the whole rest now hangs from a line and the half sits on one, and the 8/16/32 rests carry larger hooks (rest stroke 1.6px). The probe measures the 2% difference against the pixels either mark inks.

- `e2e/polish-band-interactions.spec.ts` INV-004 "stills the implementation's spec does not cover": the "an inspector write" still clicks `sixteenth note`, and `longPart` seeds no duration, so that write was the part's first duration and added the capture rhythm row (every `.tab-bar-run` 184 to 188px; on `main` capture drew no rhythm row). The test now gives the part one duration on another column and settles before measuring, so the measured write is an ordinary one. Other stills and both lines unchanged; `polish-long-part.ts` untouched. Rejected: reserving the row on every capture staff, which spends height on parts with no rhythm. The same test also changed: `ungroup` selects the columns the preceding `group from a selection` grouped on that line (once the part holds a duration `pickColumn` lands elsewhere; when one line is all in view, top and bottom pick the same columns, so the bracket is put back unmeasured before the second ungroup), and the selection-toolbar clicks take `{ timeout: 5000 }` so a missing button fails at once.

### 009 capture draws the rhythm row (US3, T027–T029)

- Capture passes `showRhythm`; `tab-band` carries `data-rhythm` while any column has a duration, and `globals.css` drops the band's `pt-1` then (research R1: content 189.6, rows 188.0, band outer unchanged). `useCaptureBand`'s `measure` already reads the computed padding, so it needed no change.
- Measured by `e2e/notation-capture-height.spec.ts` at 375×667 (5 and 6 strings, with and without a chord row, cursor at the end / on a group / selecting): band content ≥ 189px, no page scroll, every cell, chord and rhythm cell inside the band. Figures were not kept: Playwright clears `test-results/` on each run.
- `PasteTab` passes `showRhythm` (FR-024).
- `e2e/rhythm-capture-height.spec.ts` changed on purpose (T029): its last assertion said capture draws no `tab-rhythm`; it now expects 8 rhythm cells, `data-rhythm` on the band, and the strings inside the band on one-line staves. Its header and staff-box comparisons are unchanged and still pass. The three height/wrap/band specs ran unedited and pass.

### 009 duration buttons are note symbols (US4, T031–T035)

- `ColumnSegment.symbol` (set by the duration property) makes `SegmentRow` draw `NoteSymbol` and a `title`; text content is empty. The commit path is unchanged.
- `e2e/rhythm-lit-and-nowhere-else.spec.ts`, `e2e/durations-layout.spec.ts`, `e2e/durations-row-every-column.spec.ts` changed on purpose: buttons are addressed and read by `data-duration`, and the layout specs assert empty text. `e2e/durations-row-tall-sheets.spec.ts` ran unedited.
- `src/components/capture/__tests__/duration-row.test.tsx` re-pinned the same way (lit read from `data-duration`).

## 009 T040 — capture height: before and after (FR-018, Deviation 1)

Before (`measure-before.json`, unedited build, 375×667 touch, six strings, chord row and bracket row): band outer 189.59px, content 185.59px (4px top padding), string height 24.8px, lowest string mask 16px with 4.41px free below, 12px numeral in a 9px line box.
After (`notation-capture-height.spec.ts`): band outer unchanged at 189.59px; the `pt-1` is dropped while `data-rhythm` is set, so content is 189.6px (≥189 required), no page scroll, every cell, chord and rhythm cell inside the band. The rhythm row is `--rhythm-row: 1.35rem` (1.4rem on the touch rule) with `--rhythm-lead` derived from string height and staff text; no adjustment to either was needed because T001's figures matched research R1/R2 within 0.5px.

**T064 — flag figures (review F1).** The staff flag was a 7×10 curve whose path started on the box's bottom edge (half the stroke below the stem) at a 6px step, so a thirty-second's stack needed 18.5px against an 11.6px stem band. Now `STAFF_FLAG` is a 7×4 straight stroke `M0.5 2.95 L6.5 2.15` (rise 0.8px, ink ends on the stem's end) and `--rhythm-flag-step` is 4.05px: vertical gap between strokes about 2.03px (INV-009 needs 2px), three-flag stack about 11.1px (limit 11.4px fine, 11.6px touch), flag 1 ends at least 1px above the bracket line (INV-008). A 4.1px step with a 1px rise left 5 differing label pixels at 32 on mobile; this is the tightest pair that gave 0.

## 009 T039 — full browser suite, pass 1 findings

Run in 8 shards. Re-pinned on purpose (capture now draws the rhythm row; numerals sit under the bracket line): `durations.spec.ts:27` (capture draws `data-duration="8"`), `rhythm-members.spec.ts` (duration buttons read by `data-duration`), `usability-neck.spec.ts` and `usability-contrast.spec.ts` (a numeral is crossed only if it rises into the line above it; was: falls below it). Flaky under load, green alone: `capture-surface.spec.ts:1089`, `notation-measure-before.spec.ts`.
Open: `polish-band-interactions.spec.ts:363` ("an inspector write", top line) moves the bar-run tops. Its `/dead|ghost|x/i` button match now also matches "sixteenth note", so the still writes a first duration and the rhythm row appears. Shards 6 to 8 were not yet run.

## 010 — suite before

Recorded on the unedited tree (spec 010 T002). `npm test`: 160 files, 6371 tests, all passed. `npm run test:e2e`: 1788 passed, 430 skipped, 0 failed, 0 flaky (9.8 minutes). No test was failing before this entry, so any failure from here on is this entry's.

## 010 — decisions

- **Phone bar baseline (T005).** Measured on the unedited build (`e2e/fixtures/narrow-before.json`, `bar`): the click bar is 57px idle and 93px running at 375, and the same at 412, 768, 1024, 1280 and 1440. The T053 re-pins are bounded by this: idle <= 58px, running <= 94px.
- **Fit figures (T017, T029, T068).** Play view, fit song, six cards, bar at rest, mouse, settled (every card has its columns, `--staff-line` written, fonts ready; bar found by `data-testid="click-bar"`): 1280×800 lowest card bottom 705.3, bar top 743, `scrollHeight` 800 = `innerHeight`; 1440×900 the same lowest card, bar top 843, `scrollHeight` 900. Touch is skipped (spec Decision 8). The test fails with the wide card chrome dropped (lowest 1379.5, `scrollHeight` 1445). Song page, panels closed: arrangement bottom 285, lowest card bottom 768 at both 1280×800 and 1440×900, no scroll.
- **Threshold 768.** The grid and the wrapped staff start at 768px wide, on width alone and not on pointer type. The CSS `@custom-variant wide` and the JS `WIDE_QUERY` are the same condition (`wide-threshold.test.ts`).
- **Fold rule.** Repeated passes of one entry are one card: `×N · passes a–b of N` and `bars x–y`. Entries that are separate stay separate cards, even for the same part. A last-pass substitute is its own card.
- **Row-major order.** Cards run left to right, then down, in document order, on equal-width tracks, so the reading order is the DOM order. No CSS `order` or explicit placement.
- **Tightened chrome.** Card padding, gaps and the page's side margins are smaller at `wide`, so four-bar cards stay on one line and the fit song fits.
- **Footer omission.** The play view leaves its footer out at `wide`, since it was the last of the height the fit song needed.
- **Bar held height.** The click bar keeps one height in every state (rest, running, stopped, cluster open or closed), 57px on fine pointers and 97px at 375×667 touch. T053 pins 44 <= idle <= 98 and idle equal to running within 0.5px. The planned bound was the unedited running height 93 plus 1; the held height measures 97, because the status slot is sized to the longest message, so the bound is 97 plus 1. Spec 007 SC-010 is amended to say so.

## 010 — re-pinned tests

Each test is re-pinned, never deleted or weakened. One entry's repeated passes are now one card, so a test that made a long page with `passes: n` now uses `entries: n`, and the held bar replaced the 60px cap.

- `e2e/rhythm-probe-helpers.ts`: `seed` gains `entries: n` (n separate part entries, through the "Add part" button). `passes` is unchanged. Addition only.
- `e2e/click-helpers.ts`: `seedPlayable` gains `entries: n` the same way. Addition only.
- `e2e/capture.spec.ts`: "builds the brief's arrangement and reads it back in order" now expects 2 staves, card 1 `×4 · passes 1–4 of 4` and `bars 1–4`, card 2 B. It was 5 staves and `pass 1 of 4` / `pass 4 of 4`. Deviation 2. No capture assertion changed.
- `e2e/usability-wrap.spec.ts`: INV-032 seeds `entries: 2`, same numbers (1–16, 17–32). INV-033 (a) seeds `entries: 2` and checks the heading is on the first card only; the `pass N of 2` words go, since two entries have none. INV-033 (b) seeds `passes: 2` and asserts one card, `×2 · passes 1–2 of 2`, `bars 1–32`, heading kept. The no-fraction check is kept on both.
- `e2e/usability-bars-sections.spec.ts`: the arrangement is `[{part a}, {part a}]` (was one entry with `repeat: 2`); same numbers. The folded twin is F11 in `e2e/wide-fold.spec.ts`.
- `e2e/variant-marks.spec.ts`: the UI test expects 2 staves, no marks on card 0, the line on card 1. INV-030 expects 5 cards `[A×3, A′, P, A, P]`, lines `[null, line, null, null, null]`, `staffReport(1)` equal to the song page's, zero counts on 0, 2, 3, 4. Was 4 and 7 staves.
- `e2e/click-bar-at-size.spec.ts` (40), `e2e/click-layout.spec.ts` (12), `e2e/click-state.spec.ts` (40), `e2e/click-timing.spec.ts` (8, same `8 * 501` count) and `e2e/reading-highlight-on-screen.spec.ts` (3): `passes: n` becomes `entries: n`, same assertions, so the page is still as long as it was.
- `e2e/usability-cluster-states.spec.ts` and `e2e/usability-reach.spec.ts`: the idle height cap of 60 becomes >= 44, equal to the running height within 0.5px, and <= 98 (see "Bar held height" above). The rest of each test is unedited.
- `e2e/wide-narrow-unchanged.spec.ts`, "click bar height unchanged below 768" (C2): the idle bar was pinned to main's 57px; it is now the held bar, so idle must be >= 44, equal the running height within 0.5px, and the running height is pinned exactly to the held figure (97 at 375 and 412; main drew 93 running). Still exact, never loosened.
- `e2e/wide-narrow-unchanged.spec.ts` "narrow layout equals main" (and `e2e/wide-narrow-record.ts`): not a pin move. The first song card was 21.6px taller because `bars()` in `wide-helpers.ts` gained quarter-note durations after `narrow-before.json` was recorded, so the seed drew a rhythm row the recording never had. Both files now seed `plainBars` (same notes, no durations). The fixture is untouched. The same test then exposed a product defect, fixed in `PlayView.tsx`: `main`'s bottom padding below 768 had become `calc(var(--click-bar-h) + 0.5rem)`; it is `pb-6` again below 768 and the calc is `wide:` only (plan.md Layout authority).
- `e2e/usability-staves.spec.ts` (INV-016/017/038): its `widthShare` pinned one card's staff at >= 90% of the window at 1280 on the play page. Cards now sit two across, so each staff is 46%. It is re-pinned to the widest ROW of staves, same 0.9 floor, so two cards side by side count together and one card to a row is the old check. Not weakened: a squeezed staff still fails. Firefox's other two failures (`:169`, `:242`) did not reproduce on the rebuilt tree.
- `e2e/usability-insets.spec.ts` (landscape, mobile): not a pin move, a product defect. The song page's `main` took `wide:px-2` at 768+ and dropped the safe-area inset, so controls sat under the notch at 844x390. `SongView.tsx` now uses `wide:pl-[max(0.5rem,var(--safe-left))]` and the right twin, as the play view does. The test is unedited.
- Second full run (T063): 1919 passed, 10 failed. Nine were one defect of mine, not pins: restoring `pb-6` on the play view's `main` (T059) left the fixed bar covering the last card (`click-bar-at-size`, `click-layout`, `wide-click-bar` 375/412). Fixed in `globals.css` with a `body:has([data-testid="click-bar"]) main` rule, so the markup stays main's. The tenth, `durations.spec.ts:7`, is the known load flake and passed alone. All ten pass on the rebuilt tree.

## 011 — suite before

Recorded on the unedited tree (spec 011 T001). `npm test`: 164 files, 6395 tests (including the new `engine-golden.test.ts`), all passed. `npx playwright test e2e/click-*.spec.ts e2e/wide-click-*.spec.ts e2e/reading-*.spec.ts e2e/wide-narrow-unchanged.spec.ts`: 348 passed, 61 skipped, 0 failed (3.7 minutes). `src/lib/rhythm/__tests__/engine-golden.json` records the engine's `schedule()` and `due()` calls for plain, following and following-then-plain streams at 40, 120 and 240 bpm (INV-001's oracle).

## 011 — decisions

- **Part playback goes through the play view.** One cluster, highlight, keys and held-height bar; a second transport would cost the wide fit target. Price: one more tap.
- **Capture gets no play control.** Its header row is full at 375 wide; the card's Play is two taps away.
- **An unset length takes the last set length in its pass, or one beat.** Reset at each pass so a part sounds the same wherever it is played.
- **A bend plays at its fretted pitch.** No target is stored, and a guessed one teaches the wrong note.
- **`tap` is ignored.** It sounds as a picked note.
- **Notes start off in the play view, and on in part playback.** Keeps every click test true.
- **Speed runs from 50% to 100% in 5% steps.** Faster than written is a later tool.
- **Speed is held per song for as long as the app is open.** Reopening restores the written tempo.
- **The count-in always sounds**, even with Click off.
- **One voice, built from the browser's own audio building blocks, with no worklet.** No static file, so the service worker is untouched.
- **Natural harmonics are 12, 7, 19, 5, 24, 4, 9 and 16.** Fret 3's harmonic (about 3.2) cannot be stored.

Plan deviations from the spec:

- **A transition that starts a part connects across the loop seam, so round 1 can differ from later rounds.** Deviation 1, worth the owner's eye.
- **"Loop is read at the run's end" means "when the end is queued"**, up to `LOOKAHEAD_S` (0.75 s then; 1.5 s since "Click lookahead" below) before it sounds.
- **With Click off, the beat box still pulses.** Off clicks are not sounded but stay on the display.
- **The release at the end, and at Stop, is a 5 ms-time-constant fade.**

## 011 — re-pinned tests

- `e2e/polish-part-card-menu.spec.ts`: the part card menu gains **Play** as its first item, so the expected item count is `card.variantOf ? 3 : 4` (was `2 : 3`). Only the line assigning `want` changed; the check still fails on a missing or extra item.

## 011 T060 — earlier entries' untouched guards report this branch's own files

`check:untouched-reading`, `-polish`, `-wide`, `-notation` and `-usability` diff against `main` and name paths this entry changes on purpose: `src/lib/rhythm/audio.ts`, `scheduler.ts`, `notation.ts`, the new `engine-golden` test and fixture, `src/lib/arrangement/passes.ts`, `src/components/app/PlayView.tsx` and `SongView.tsx`, `src/components/rhythm/*`, the new `play/[partId]/page.tsx` and `click-bar.notes.test.tsx`. Every reported path is planned playback work. This entry's own fence, `check:untouched-playback`, and the amendment, line-ending, `untouched`, `untouched-rhythm` and `backbone` guards pass. The same was accepted for specs 004 to 006 (see 008 T050); none of these runs in CI.

## 012 — suite before

The baselines were recorded on the unedited tree before any product change: each part card's bounding box at 375×667, 412×915 and 1280×800 in both themes (`e2e/fixtures/memo-card-before.json`, T001), and the database diff and outbox entry of deleting a memo-less part (`e2e/fixtures/part-delete-before.json`, T002). Pass counts for the existing suites were not captured at the time; the regression net is the unedited existing suite, run in T102 and T103.

## 012 — decisions

From "Where the brief and the code differ":

- **Recording or playing a memo stops nothing in the play view.** There is no shared engine to stop through; each play view makes its own, and memos are not in the play view. Leaving the play view already stops it.
- **The memo carries who recorded it.** Devices hold no member list and a signed-out device has no user, so the server stamps the recorder's account and name from the signed-in account when the memo is first pushed.
- **Record lives in the part card's overflow menu, not on its face.** The header row is full on a phone and a button there would add a line and cost the wide-reading fit.
- **Delete erases audio, unlike every other delete.** The memo row is tombstoned like any row; its audio is erased on the server when the tombstone arrives and on each device when it pulls it. The privacy page says so.
- **Deleting a part that has memos asks first**, naming how many memos go with it. Deleting a part with no memos is still one tap with no confirmation (spec 008 FR-014, amended).

From "Decisions this spec makes":

- **Server audio is kept in Postgres**, in its own `bytea` table keyed by the memo id, outside the synced tables and outside pull.
- **Longest clip is 3 minutes**; recording stops itself at 3:00.
- **Largest clip is 8 MiB**; recording stops itself before it gets there.
- **Formats accepted are `audio/mp4`, `audio/webm` and `audio/ogg`**, with or without an AAC or Opus `codecs` parameter. Nothing else.
- **Per-band total is 500 MB** of live memo audio; an upload past it is refused with a readable message and the audio stays on the recording device.
- **The server drops bytes when the tombstone arrives in a push**, in the same transaction.
- **Other devices drop bytes when they pull the tombstone.**
- **No memos on the capture screen**, so capture's height budget is untouched.
- **No memos in the play view.**

Plan deviations from the spec's wording:

- **"Two new routes" are one route file with two handlers**, `PUT` and `GET` on `/api/memos/{id}/audio`, each with its own authority (editor, member).
- **Deleting a part erases its memos' audio even when the memo rows were not tombstoned.** Covers a bandmate deleting a part that had no memos on their device; an upload for such a memo is refused with `410 part_deleted`. Worth the owner's eye.
- **The read-only words are the push's own**, "You have read-only access to that band."
- **The recorder's name is frozen at the first push.** A later rename does not change old memos; deleting the account nulls `recordedById` and keeps the stamped name.
- **A final chunk that would pass 8 MiB is not kept.** The saved clip is the longest run of whole chunks within the cap, so no row ever fails the wire schema and stalls a push.
- **An upload cut off mid-transfer answers `400 incomplete` and is retried, not refused.**

Left out on purpose, as an idea for later: **slowing down or looping memo playback.** A memo plays at the speed it was recorded, once through.

## 012 — re-pinned tests

- `e2e/polish-part-card-menu.spec.ts`: the part card menu gains **Record memo**, so the expected item count rises by one. Only the line assigning `want` changed; the check still fails on a missing or extra item.
- `e2e/reading-helpers.ts`: helper-only, no assertion moves. `dumpDatabase` skips empty `memo*` stores so an app without memos dumps as before; `seedSong` falls back where `crypto.randomUUID` is absent (the plain-http `insecure` project). Added to plan.md's table; `check:untouched-memos` exempts it.

## 012 — owed on real phones

Not run here: there is no phone. Each row is pending a person (quickstart §6, SC-010).

| # | Device | Do | Should show | Outcome |
|---|---|---|---|---|
| P1 | iPhone, Safari (also from the home screen) | record 20 s on a part over https | timer and level; memo plays; format `audio/mp4` | pending |
| P2 | Android, Chrome | record 20 s | memo plays; format recorded | pending |
| P3 | both | each plays the other's clip | both play, or the memo says why and offers Download | pending |
| P4 | iPhone, airplane mode | record, then turn airplane mode off | "Will upload when online", then uploads with no action; the bandmate gets it | pending |
| P5 | iPhone, silent switch on | play a memo | audible | pending |
| P6 | either | take a call during recording | the clip up to the call is kept, with the cut-short notice; the microphone indicator goes off | pending |

## 012 — browser check

Pending, owed to a person at a real browser (T104): quickstart §5 at 100% zoom, both themes, 375×667 and 1280×800.

## 012 T103 — earlier entries' untouched guards report this branch's own files

`check:untouched-notation` and `-wide` diff against `main` and name paths this entry changes on purpose: `src/db`, `drizzle`, `src/lib/server`, `src/lib/sync`, `src/app/api`, `src/lib/model.ts`, `src/lib/local`, and (notation only) `src/components/app/SongView.tsx`. Every one is planned memo work (the synced memo table, the audio routes, the memo pull, the part card's Record and delete-confirm). This entry's own guards, `check:untouched-memos`, `check:memo-fence`, `check:memo-amendments`, and `check:line-endings`, pass. The same was accepted for entry 011 (see "011 T060"); none of these runs in CI.

Fixes made while running the final guards: `e2e/memo-*` helper `useFakeMicrophone` renamed `withFakeMicrophone` (the lint rule read `use…` as a React hook); the part-delete confirmation sheet now renders only for a part with memos, so a part without any draws the markup `wide-narrow-unchanged.spec.ts` recorded from `main` (the empty `<dialog>` it had added changed that markup); `playwright.config.ts` and `SyncProvider.tsx` had been left with CRLF and are LF again. `spec004-holds.test.ts` failed once under full-suite load and passed alone.

## 013 — suite before

Recorded on the untouched `013-cards-per-row` branch (nothing but spec files and the new helper/scripts added).

- `npm test`: 186 files, 6264 tests, all passed.
- Research probes (`probe.config.ts`, desktop project): 4 of 4 ran to completion and passed. They record figures, they do not assert the new behaviour.
- `npm run test:e2e`: **not recorded.** The full Playwright suite outlasted the 10-minute command limit of this headless pass twice, so no pass/fail count exists. T001 stays open for a pass or a person who can let it run to the end.

## 013 — decisions

From "Decisions made for this spec":

1. **A card that fits its row on one line is never wrapped to share a row.** Wrapping is kept only for a card wider than the whole row.
2. **Greedy placement in order.** The next card goes on the current row if it fits at its own width, or else starts a new row. Tests compute the same rows from measured rulers (`greedyRows` in `e2e/cards-helpers.ts`).
3. **The last row is not stretched.** Every other row fills the list's width; the last row's cards keep their own widths.
4. **The phone floor (343px) stays only for cards that hold memo rows or the recorder.** Every other card's minimum is set by its head row's first line.
5. **Route:** the list is a flex row-wrap at 768+ (a grid below, unchanged). Each `li` takes `--card-own` from `--own-head` and `--own-staff`, which `useCardTrack` writes from each card's measured ruler and one-line head row. No `order`, `grid-row` or `dense`.
6. **The pass-words fix applies at every width.** The slot is at the end of the play view's head row.

From "Deviations from the spec's wording" (plan.md):

1. **Card minimum is per card:** `max(9rem, min(head row one line + chrome, 343px))`; 343px for memo cards.
2. **The ruler is fixed.** In Chromium the hidden ruler read 0 past 48 columns; `rulerWidth` now regroups its `calc()` (`sumTerms`). No drawn column's width string changed.
3. **SC-002 and US1 AS2's song-page "no vertical scroll" are not met.** The song page is held to one-line head rows and `scrollHeight` ≤ 1030 (measured 1010 on Windows, against 1221 today). The play view meets SC-002 in full. A compact song-page arrangement or head row is a follow-up finding.
4. **The pass words move to the end of the head row** (amends spec 010 contracts/reading-cards.md §5's item order).
5. **In print, the "printed line" is the card's content width.** Paper follows the screen rule (FR-019): no half-row cap; `useCardTrack` measures, on screen and in the same batch as `--own-head`, the head row on one line with its `.no-print` descendants hidden, and writes it as `--own-head-print`; `@media print` (no width condition, so spec 010's wide-threshold test stays green) builds `--card-least` from that. A real print fires only `beforeprint`/`afterprint` under screen styles and runs no observer, so paper takes no measurement under print media (T043, review round 2 F1; replaces the T037 re-measure listeners and the T020a stopgap).
6. **Spec 010's `--staff-line` stays on the list** as the "measured" signal; four unedited spec 010 suites wait on it.

Figures (cluster closed, mouse; cards per row · scrollHeight/innerHeight):

| Song | Page | 1280×800 | 1440×900 | 1920×1080 |
|---|---|---|---|---|
| fit | play | 2,2,2 · 800/800 (last card 705, bar 743) | 2,2,2 · 900/900 | 2,2,2 · 1080/1080 |
| fit | song | 2,2 · 800/800 | 2,2 · 900/900 | 2,2 · 1080/1080 |
| short | play | 8,4 · 800/800 | 9,3 · 900/900 | 10,2 · 1080/1080 |
| short | song | 4,4,4 · **1010**/800 | 4,4,4 · 1010/900 | 5,5,2 · 1080/1080 |
| long | play | 1 (A), 2 · 800/800 | 1, 2 | 1, 2 |
| long | song | 1, 2 · 952/800 | 1, 2 · 900/900 | 1, 2 · 1080/1080 |

Today the short play view is 3,3,3,3 at 1280 and scrolls 962/800. At 768 the fit song's 4-bar cards are one a row at 752px (the re-pin of spec 010 SC-003).

## 013 — re-pinned tests

Each edited assertion carries `// re-pinned by spec 013: <reason>`.

- `e2e/wide-order.spec.ts` "cards read left to right … at {768,1024,1280}": the width floor is `min(cardMinimum(li), list) − 0.5`, not `min(343, list)`.
- Same test: every row but the last ends at the list's right; the last row's cards are within +0.5 of their own widths.
- Same test: "some row holds ≥ 2 cards" becomes drawn rows equal to `greedyRows(measureCards)` (one a row at 768, two at 1024 and 1280).
- "767 is one column; 768 is two columns": at 768 the list's `display` is `flex` and some card is narrower than the list; at 767 it stays `grid` with 6 tops.
- "a 20px default font size …": the column count becomes the list's computed `display` (`grid` below 768, `flex` at 768+); the wrap checks are unchanged.
- "order, floor, rows and widths: {fit, short, long, names, empty}": floor is the measured card minimum; full-row rule applies to every row but the last; `perRow ≥ 2` is replaced by the greedy-rows equality.
- `e2e/wide-print.spec.ts` "print {fit, F5}" (T037): at 1047 `tops < count` becomes drawn rows equal `greedyRows` of the cards' own widths measured under print.
- `e2e/fixtures/memo-card-before.json`: the two `1280x800` entries re-recorded on the finished build; the 375 and 412 entries are byte-equal.
- `e2e/memo-card-height.spec.ts`: the fixture path only. On Linux it reads `e2e/fixtures/memo-card-before.linux.json`, measured in the Linux replica, where part A is 151.0625px wide at 1280×800 (149.0625 on Windows). The assertions and 1px tolerance are unchanged (T031, by the supervisor).

## 013 — earlier entries' untouched guards

`check:untouched-playback` and `check:untouched-memos` diff against `main` and name paths this entry changes on purpose: `src/components/reading/useCardTrack.ts`, `src/components/tab/TabStaff.tsx` (inside `rulerWidth`/`sumTerms` only), `e2e/wide-order.spec.ts`, `e2e/wide-print.spec.ts`, `e2e/fixtures/memo-card-before.json`, `e2e/memo-card-height.spec.ts` (its fixture path, T031), and (memos) `src/components/app/PlayView.tsx` (the `card-passes` block only). Every one is planned cards work, fenced by `check:untouched-cards`. `check:untouched-wide` and `check:wide-amendments` pass. None of these runs in CI.

## 013 T031 — Linux replica (Docker, Playwright v1.64.1-noble)

Ran `INV-016-linux-chrome.sh` over `cards-*`, `wide-order`, and the quickstart §4 list (desktop, mobile): 379 passed, 6 failed, 60 skipped. The replica copies the tree at `setup`, so re-run `setup` after any edit.

- **Superseded by T040:** `cards-rows.spec.ts` INV-007 "long" no longer skips 1920. It asserts B and C share a row whenever the measured greedy rows leave A alone, and that A is alone at 1920 on Windows. This is a product fact, not test-only: on Linux Chrome at 1920 FR-007 puts B beside A (play view, mouse: A 1306 + 8 + B 186 <= 1520), so SC-003 / US2 AS1 does not hold there. Recorded in plan.md Deviations 7. The play view's notes and intervals views join the INV-004 test.
- **Fixed (fixture twin):** `memo-card-height.spec.ts` at 1280×800 dark and light (mobile). Since spec 013 a short card's width follows its head row, and Linux rounds glyph advances, so part A is 151.0625px wide there against 149.0625 on Windows. `e2e/fixtures/memo-card-before.linux.json` holds the replica's measure and the spec reads it on Linux, as `narrow-before.linux.json` does. Replica after: 203 passed over the cards, wide and memo-card specs.
- **Fixed (test-only), was 4 failures:** `wide-order.spec.ts` "cards read left to right" read geometry before the card track had written `--own-head`/`--own-staff` (slower on Linux), so cards looked narrower than their floor. The test now waits for fonts and every `--own-head`; the file passes on the replica (20 passed). No source change.
- Firefox project not run on the replica.
- **T051 (fixed by the supervisor; see tasks.md T051), `usability-keys` + `click-timing`, replica desktop, `--repeat-each=6 --retries=0`, 1 worker, both files in one run:** `main` 138/138. Branch 134/138 (all 4 failures `usability-keys:20` "the play keys act on the page", `click-stop` never appears after Space), and a second branch run failed `click-timing:192` (INV-022) once and `usability-keys:20` once. `usability-keys:20` alone on the branch (`-g`, 12 repeats) passed 12/12, so it fails only after `click-timing` has run in the same worker. The branch looks worse than `main` on `usability-keys:20`; not yet diagnosed or fixed. Next: run the pair on the branch with `-g` isolating the order, and check whether a card-track measure on the play page can stall the click's 0.75s lookahead.
- **T051 fix:** `usability-keys:20` was a Space press landing in the gap between Start painting enabled and `useScreenKeys` taking the new render's actions (a passive effect). `src/components/keys/useScreenKeys.ts` now updates its ref in `useLayoutEffect`. This file is outside the plan's file list and outside every fence; the race exists on `main`, and this branch made it visible. Replica after: `usability-keys:20` 12/12 after `click-timing`. `click-timing:192` stays the pre-existing flake (FU7).

## 013 T035 — print chord rules (review F1)

The firefox failure of `usability-staves.spec.ts` "a chord longer than a line" that T023 recorded as a load-flake was a real regression: the print column rule `min-width: min(max-content, 100cqi) !important` is unparseable, so the declaration was dropped and the column kept its inline min-width. Now the column has `min-width: 0 !important` (as on `main`) and the symbol is capped at `100cqi` of `.tab-staff-wrapped .tab-lines` (the line the bar runs sit in) rather than of `.reading-card`, which is wider by the gutter. Verified in desktop, mobile and firefox on Windows: `cards-print` (adopted 80-character test, `Em7` on one line), `wide-print`, and the unedited `usability-staves` cases. The Linux replica run is still owed (do it with T040's replica pass).

## 013 — merged after CI remediation without a fifth review

Review round 4 was clean. PR #24's CI then failed on Linux desktop. The supervisor fixed T049 (name editor rule moved into `globals.css`), T050 (the variant line counts in `--own-head`) and T051 (`useScreenKeys` ref race), each verified in the Linux replica and on Windows (see tasks.md Phase 10). These changes went to CI without another review round; CI on the PR is their gate.

## Click lookahead: 0.75 s to 1.5 s (2026-12-10)

`e2e/click-timing.spec.ts` "INV-022 500 rows landing mid-run" was flaky in CI and on `main`. Profiled in the Linux replica, the
4008 columns that land mid-run lay out in one task of 610–930 ms, and the click, queueing only 0.75 s ahead, found a beat already
past and stopped with "could not keep time" (2 of 12 runs; `main` before spec 013 passed 13 of 24). Jamie chose to lengthen the
lookahead rather than accept the stop in the test or make the redraw cheaper. At 1.5 s the click rides out such a stall.

The cost: anything decided at queue time lands up to 1.5 s later instead of 0.75 s. That covers a tempo or speed change mid-run (the
already-queued clicks and notes keep their times), an edit arriving mid-run, and Loop, which is read when the end is queued. Stop is
unchanged and immediate: it closes the clock, and with it everything queued.

Checked in the Linux replica after the change: the 500-row test passed 24 of 24 (one worker, no retries; 10 of 12 before), and every
`click-*`, `play-*`, `rhythm-*` and `tempo-*` spec passed on desktop and mobile (413). `engine-golden.json` was re-recorded: every old
call kept its time and `due()` was unchanged; only clicks queued in the window's last 0.75 s were added.
