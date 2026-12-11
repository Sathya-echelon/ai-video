# AI Reel - 11 Dec 2026 - The Cleaner That Deletes the Author

Built from the script *"AI Reel Script - 11 Dec 2026 - The Cleaner That Deletes the Author"*
(taken from `Sathya-echelon/ai-content-researcher-writer`, branch `claude/wonderful-turing-2ohqgb`,
`scripts/2026-12-11-text-extraction-strips-attribution.md`, because the Drive connector was not available in this session)
with the `ai4rl-motion-reel` house style (paper collage, pink/blue, Allenoire/Morven/Regarn).

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/82imWpzcGHbViNHpownTct |
| Master | `AI_Cleaner_Deletes_Author_11Dec2026_1080x1920.mp4` - H.264 High 4.1, 1080x1920, 30 fps (1902 frames), yuv420p, AAC 48 kHz stereo 192 kbps, 63.4 s, ~4.0 Mbps |
| SFX stem | `Cleaner_Deletes_Author_SFX_stem.mp3` - 256 kbps, 48 kHz, -22.1 LUFS, peak -1.0 dBFS |
| Voice-over | none (video + SFX only, as requested) |

Scene boundaries sit on the script's timecodes (0:00, 0:04, 0:14, 0:19, 0:31, 0:35, 0:46, 0:53), so a VO recorded to the script will line up.

## Scenes

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0.0 | 4.0 | Frame 0 mid-action: a news article's byline and copyright footer dissolve letter by letter; the body slides into a TRAINING DATA drawer; AUTHOR: DELETED stamp |
| 2 | court | 4.0 | 10.0 | US appeals court, 2nd Cir., 4 Dec 2026, 2-1; Raw Story + AlterNet v. OpenAI tapes; LAWSUIT REVIVED; tilt to "the publishers allege" BYLINES STRIPPED + copyright notices; ALLEGED - NOT DECIDED; nothing is proven yet |
| 3 | cleaner | 14.0 | 5.0 | A hand clicks CLEAN HTML, the page is fed into a shredder; WHO DECIDES WHAT'S CONTENT? |
| 4 | score | 19.0 | 12.0 | Page split into blocks with score bars (plain text vs links + markup); keep line; byline, nav links and footer struck and slid away; LONG PARAGRAPHS STAY / BYLINES + COPYRIGHT GET CUT; SCORED AS NOISE |
| 5 | nobody | 31.0 | 4.0 | A man dozing at an automatic button while the shredder eats a byline and a notice on its own; NO ONE CHOSE THIS - the scoring does it |
| 6 | law | 35.0 | 11.0 | Copier makes a second copy under a gavel: copy made in extraction is HARM ENOUGH for the case to proceed; tilt to $2,500-$25,000 per violation (17 U.S.C. § 1203), knowingly; INTENT: UNDECIDED |
| 7 | yours | 46.0 | 7.0 | Your intranet files hop through the same shredder into a vector DB: SAME CLEANERS; your assistant can quote it, CAN'T CREDIT IT (stored page, empty slots, Source: ?) |
| 8 | check | 53.0 | 8.0 | One stored chunk as JSON: text filled, author/source/licence null and ringed; loop line: it kept the article, THREW AWAY THE AUTHOR; NAME: GONE |
| 9 | brand | 61.0 | 2.4 | AI for Real Life end card |

Stickers are reused from earlier reels (courthouse, shredder, mouse hand, dozing man at the button, coins,
server, magnifier; animated filing cabinet, gavel, gauge, copier, letters). No company logos: Raw Story, AlterNet
and OpenAI are set in our type on tapes. The article, its byline (Dana Reyes) and paper (The Harbor Ledger) are
fictional. Legal framing follows the script's verification note: "allege", "not decided", "intent: undecided";
the dollar figures are the statutory range, not a sum claimed or awarded.

## Checks run

- Syntax check of every module; all 9 scenes init + render clean in the Motion player's own offline renderer
  (no runner errors, no scene falls back to its name card).
- `score.js` validated with `scoretest.js` (320 events, all names valid, all inside the film).
- IG Reels safe zone audited over the whole film at 0.2 s steps (318 samples, DOM read from the film's iframe
  after `seek`): no text held >= 0.4 s outside x 44-1029 / y 234-1675 or against the bottom-right notch rule.
  The only remaining flags are the article card inside the shredder in scene 3, which is hidden by its clip-path
  (verified visually).
- Poster frame (t=0) inside the safe zone and legible (THIS SCRAPER KEPT THE ARTICLE / AUTHOR: DELETED).
- Contact sheets of every scene inspected before export; spot frames of the encoded MP4 inspected after.
- Western-European glyphs only (outside ASCII only `’`, `·`, `©`, `§`).
- Master decoded end to end with no errors.

`film/modules/` is the exact film source; `mix_cleaner.py` rebuilds the SFX stem
from `library/sfx/` in the ai4reallife-video repo (`SFX_WAV=library/sfx/ python3 mix_cleaner.py stem.wav`).
