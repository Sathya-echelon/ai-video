# AI Reel - 8 Dec 2026 - Git config hooks defeat the agent sandbox

Built from the script *"AI Reel Script - 8 Dec 2026 - Git config hooks defeat agent
sandbox hardening"* with the `ai4rl-motion-reel` house style (paper collage, pink/blue,
Allenoire/Morven/Regarn).

**Topic.** `mcp-server-git` hardened itself against Git hooks by pointing `core.hooksPath`
at `/dev/null`. Git 2.54 added the same power at a new address - `hook.<name>.command` and
`hook.<name>.event`, readable from a repository's own `.git/config` - so a cloned hostile
repo gets a program to run on `post-index-change`, which `git status` fires when it writes
the index. The transferable idea: blocking a **location** is not revoking a **capability**.

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/SodaxiXJVQsP5tfQtceoLP |
| Master | `Git_Config_Hooks_08Dec2026_1080x1920.mp4` - H.264 High L4.1, 1080x1920, 30 fps, yuv420p, AAC-LC 48 kHz stereo 192 kbps, 63.4 s |
| SFX stem | `Git_Config_Hooks_SFX_stem.mp3` - 256 kbps, 48 kHz, -21.3 LUFS, peak -1.0 dBFS |
| Voice-over | none (video + SFX only, as requested) |

## Scenes

Scene starts land exactly on the script's timecodes.

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0:00 | 5.0 | `git status` sits typed in a terminal, ENTER lands, a process monitor slams in and a pink row shows an unexpected child process spawning |
| 2 | block | 0:05 | 10.0 | `core.hooksPath /dev/null` types out, a padlock pops; the camera tilts down and all five scripts in `.git/hooks/` grey out and are struck through - ALL DEAD |
| 3 | moved | 0:15 | 5.0 | The camera pulls back off the dead folder: `.git/config` sits beside it, untouched and bright, its `[hook "x"]` block lighting pink - INTO CONFIG |
| 4 | keys | 0:20 | 10.0 | `hook.x.command` and `hook.x.event`, a pointing hand swinging from one to the other; a copier - a cloned repo brings ITS OWN CONFIG |
| 5 | past | 0:30 | 6.0 | Hostile repo above two cards: the padlocked hooks folder, the open config keys. A pink wire draws down, deflects off the padlock and lands in the config - IT NEVER TOUCHED THE KEYS |
| 6 | chain | 0:36 | 9.0 | Four step cards fire down the frame on pink arrows: git status -> index refreshed and written -> post-index-change -> your program runs, with your server's privileges |
| 7 | read | 0:45 | 5.0 | READ holds huge on the wall, tears sideways once and comes back as WROTE in pink - reading wrote the index |
| 8 | advisory | 0:50 | 5.0 | Three advisory IDs stack, the newest landing hard on top in pink - the third key past the same override, patched in 2026.12.5 |
| 9 | close | 0:55 | 6.0 | A terminal types `git hook list --show-scope` and returns three rows, the repository-scope one pink under a magnifier - RUN IT FIRST |
| 10 | brand | 1:01 | 2.4 | AI for Real Life end card |

## Checks run

Everything below was run against this exact film source, offline, through the film's own
renderer (the Motion type's `#tools` driver + Playwright).

- **Syntax**: every module parsed with `new Function('kit','UI', src)`.
- **Runtime**: all 10 scenes report `state: "final"` after `load()`; no scene falls back to
  its name card, and the runner reported no `runner error:` lines over the whole film.
- **No `window.W`**: no scene touches it (the house `shared.js` defines only `window.UI`).
  Helpers used: build, view, punch, slam, pop, card, letters, reveal, type, draw, arrowHead,
  anim, frame, img, ghost. Per-scene helpers are local consts.
- **Safe zone**: audited over the whole film at 0.2 s steps (318 samples, 2688 text boxes)
  against x 44-1029 / y 234-1675 plus the bottom-right notch rule. `zones.py` reports no
  span of 0.4 s or longer outside the zone. The only residual hit is a single sample on
  frame 1 of a 0.22 s stamp slam (it lands from scale 1.5); everything else sits inside the
  scene-edge camera whips, which the house rules exclude.
- **Poster frame** (t=0, the MP4's first frame and the thumbnail): kicker, terminal with
  `$ git status` and a live caret, and the typist sticker already hammering. All three boxes
  inside the safe zone, verified visually.
- **Contact sheet**: one frame per scene rendered and looked at before export.
- **Fonts**: all six house faces confirmed loaded in the renderer (`document.fonts.check`),
  not fallbacks.
- **Glyphs**: Western European only. The single non-ASCII character on screen is `’`.
  (The inherited house `shared.js` carries a U+2212 inside `UI.num`, which this film never
  calls, so it never reaches a font.)
- **Score**: `scoretest.js` passes - 301 events, 0 unknown effect names, 0 melodic notes
  (SFX only, no music). The film's own `scoreReport()` agrees: 229 fx, 72 drums.
- **Flashes**: nothing alternates faster than the 1 Hz terminal caret; the READ/WROTE change
  is a single swap, not a strobe.
- **Encode**: the master decodes end to end with no errors.

## Rebuilding

- `film/modules/` is the exact film source pushed to the Motion artifact store.
- `mix_githooks.py` rebuilds the SFX stem from `library/sfx/` in the `ai4reallife-video`
  repo: `SFX_WAV=<repo>/library/sfx/ python3 mix_githooks.py sfx_stem.wav`. Its event list
  mirrors `film/modules/score.js` time for time.
- Stickers are existing house cut-outs: typist, cabinet, rulebook, copier (animated 6-frame
  sprites) and padlock, point, chain, redpen, stamp, magnifier, computer (stills). No new
  sticker sheets were made, and no company logo appears anywhere - every product and key
  name is set in our own type.
