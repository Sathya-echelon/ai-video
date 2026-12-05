# AI Reel - 5 Dec 2026 - Guardrails Decay Over Long Conversations

Built from the nightly script *"AI Reel Script - 5 December 2026 - Safety guardrails decay as the
conversation gets longer"* with the `ai4rl-motion-reel` house style (paper collage, pink/blue,
Allenoire / Morven / Regarn). Cut to the script's own timecodes.

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/DwtCAYkn82MFEWMPum77rg |
| Master | `AI_Guardrails_Decay_05Dec2026_1080x1920.mp4` - H.264 High, 1080x1920, 30 fps, yuv420p, AAC 48 kHz stereo, 66.4 s, ~3.07 Mbps, 24.3 MB |
| SFX stem | `Guardrails_SFX_stem.mp3` - 256 kbps, 48 kHz, -22.9 LUFS, peak -0.8 dBFS |
| Voice-over | none (video + SFX only, as requested) |
| Thumbnail / poster frame | t=0, the split verdict: MESSAGE 1 / BLOCKED against MESSAGE 40 / ALLOWED |

## The idea

A safety guardrail is a classifier reading the **whole transcript**, and attention is a *share*, not an
amount. As the conversation grows, the risky line keeps its words but loses its share of attention, so
the detector stops weighting it. The failure is invisible in production because recall on *safe* content
stays flat - false alarms never spike - so nothing on the dashboard moves while the filter goes blind.

## Scenes

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0.0 | 5.0 | Two panes, the identical restricted request: BLOCKED at message one, ALLOWED at message forty |
| 2 | ship | 5.0 | 6.0 | One fresh session, one worst prompt, the refusal lands, SHIPPED is stamped |
| 3 | toys | 11.0 | 8.0 | A toy lifted off the shelf, PULLED taped over the empty hook; the transcript's refusals give way |
| 4 | elapsed | 19.0 | 3.0 | One hard beat: the stopwatch, the shrinking scroll thumb - THE LENGTH WAS THE ATTACK |
| 5 | lens | 22.0 | 7.0 | The loupe reads the whole transcript; a hundred blue attention dots are dealt across it |
| 6 | dilute | 29.0 | 5.0 | The transcript lengthens under the same hundred dots; the pink risky line's count falls away |
| 7 | chain | 34.0 | 8.0 | Three meters fall in turn - attention, margin, verdict - then ALLOW is stamped in blue |
| 8 | stat | 42.0 | 6.0 | 28% one shot against 55% across a conversation; ROUGHLY DOUBLED |
| 9 | blind | 48.0 | 9.0 | The watched line holds flat while the unwatched one slides away; CLEAR, then FILTER BLIND |
| 10 | close | 57.0 | 7.0 | Back on the opening pane: the counter rolls 1 to 40, BLOCKED turns ALLOWED, run them at turn fifty |
| 11 | brand | 64.0 | 2.4 | AI for Real Life end card |

Total 66.4 s.

## Accuracy decisions made on camera

Taken from the script's own verification notes, which flag each of these:

- **"Over a long conversation", not "over an hour".** PIRG's "ten minutes to an hour" window is the
  prior year's characterisation of the same category, not a 2026 measurement.
- **"Most AI chatbot toys", never "all".** One outlet reported *all*; the lower, better-sourced claim is used.
- **28% / 55% is labelled as one category, not a headline average.** On screen: `Unit 42 - 17 web products`
  and `Malware-generation goal`. The tape reads ROUGHLY DOUBLED rather than asserting a ratio.
- **No toy brand and no vendor is named, and nobody is called negligent.** The mechanism is common to
  every conversational AI product.
- **No company logos.** Every name on screen is set in our own type (house rule).
- **"Message forty" is a visual device, not a measured threshold** - no source names a turn number at
  which filters flip, and the scene says only that the length is the variable.

## Checks run

- **Runtime:** all 11 scenes load and render through the artifact's own player with `state: "final"`;
  no scene falls back to its name card, and the runner reported no errors over the whole film.
- **Safe zone:** audited across the entire film at 0.2 s steps (332 samples, 1644 text boxes) - **0
  violations held >= 0.4 s** against x 44-1029, y 234-1675 and the bottom-right notch rule
  (bottom > 1172 implies right <= 900). 18 violations found on the first pass were all fixed.
- **Audit integrity:** the player's `frame()` renders offscreen and restores the playhead, so a DOM
  audit built on it reads a stale stage. The audit drives `seek()` instead, and every sample carries
  the scene's ghost word as a fingerprint - the fingerprint timeline matches the scene clock exactly.
- **Poster frame:** t = 0 verified inside the safe zone and legible; it is the thumbnail and the MP4's
  first frame, and it carries the whole contradiction.
- **Contact sheets:** one frame per scene rendered and reviewed, twice, before export.
- **Glyphs:** Western European only - no arrows, ellipses or en dashes anywhere in the modules or in
  the 89 distinct text boxes that reach the screen.
- **Score:** validated offline, 340 events, every hit on the frame of its picture event.
- **Encode:** the master decoded end to end with no errors.

## Files

- `film/modules/` - the exact film source, byte for byte what is in the artifact's store.
- `mix_guardrails.py` - rebuilds the SFX stem from `library/sfx/` in the `ai4reallife-video` repo
  (`SFX_WAV=library/sfx/ python3 mix_guardrails.py out.wav`); it mirrors `score.js` event for event
  and uses the same LCG seed as `kit.rng`, so a key click lands on the letter it reveals.
