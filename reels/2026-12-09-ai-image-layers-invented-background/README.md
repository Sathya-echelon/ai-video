# AI Reel - 9 Dec 2026 - AI image layers: the wall was never there

Built from the script *"AI Reel Script - 09 Dec 2026 - AI Image 'Layers' Are Invented, Not
Recovered"* (taken from `ai-content-researcher-writer`, branch `claude/wonderful-turing-2ohqgb`,
`scripts/2026-12-09-ai-image-layers-invented-background.md` - Route B, the Drive connector was
not available in this session) with the `ai4rl-motion-reel` house style (paper collage,
pink/blue, Allenoire/Morven/Regarn).

**Topic.** Nano Banana 3 (released 8 Dec 2026) splits one flat image into background / object /
text layers. A flat image stores one value per pixel, so whatever sat behind an object was never
recorded: the background layer (layer 0) is inpainted - predicted, not recovered - and developer
guides warn it can differ from the source. Fine for a poster; a problem where the photo is a
record (a property listing, an insurance claim). One request returns 3 to 6 layers, so busy
scenes get grouped. The rule: hide every foreground layer, check the background, treat it as a
draft.

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/DwTJgFFRpW46PGnXiMCsDF |
| Master | `AI_Image_Layers_09Dec2026_1080x1920.mp4` - H.264 High L4.1, 1080x1920, 30 fps, yuv420p, AAC-LC 48 kHz stereo 192 kbps, 62.4 s (1872 frames) |
| SFX stem | `AI_Image_Layers_SFX_stem.mp3` - 256 kbps, 48 kHz, -21.1 LUFS, peak -1.0 dBFS |
| Voice-over | none (video + SFX only, as requested) |

## Scenes

Scene starts land on the script's timecodes (0:00, 0:05, 0:11, 0:19, 0:24, 0:36, 0:46, 0:53);
the 0:24 and 0:36 beats are each cut into two scenes.

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0:00 | 5.0 | Frame 0 mid-action: a bottle is already lifting off its photo print under THIS WALL ISN'T REAL; it flies off, leaving a seamless wall outlined in pink - INVENTED |
| 2 | split | 0:05 | 6.0 | Release ticket (Nano Banana 3, shipped 8 Dec 2026, set in our type); the flat photo splits in perspective into TEXT / OBJECTS / BACKGROUND sheets |
| 3 | stored | 0:11 | 8.0 | "Layers" sounds like PHOTOSHOP: a generic layers panel, the top retouch layer's eye switches off, the camera photo stays - STORED DATA |
| 4 | grid | 0:19 | 5.0 | The photo as a pixel grid; the bottle's cells lift away and leave black empty cells - NO DATA, NEVER RECORDED |
| 5 | madeup | 0:24 | 6.0 | A pen paints the hole shut cell by cell in plausible wall colours - MAKE IT UP, guessed not recovered |
| 6 | layer0 | 0:30 | 6.0 | LAYER 0 = PREDICTED: source vs layer 0, a shelf line hidden behind the bottle comes back at the wrong height - CAN DIFFER, developer guides warn |
| 7 | poster | 0:36 | 5.0 | A sale poster swings on its pins, pink tick, FINE - for a poster |
| 8 | records | 0:41 | 5.0 | Property listing (blueprint) and insurance claim (clipboard) with pink warnings - A RECORD, where what was behind matters |
| 9 | cap | 0:46 | 7.0 | MAX 6 LAYERS: a busy street peels into six layer sheets, the sixth holds three people lassoed - 3 PEOPLE · 1 LAYER, grouped not separated |
| 10 | close | 0:53 | 7.0 | HIDE. (text and product layers vanish) CHECK. (loupe) a stamp hand marks the background DRAFT - THEN SHIP. That wall was never photographed |
| 11 | brand | 1:00 | 2.4 | AI for Real Life end card |

## Checks run

Everything below was run against this exact film source, offline, through the film's own
renderer (the Motion type's `#tools` driver + Playwright).

- **Syntax**: every module parsed with `new Function('kit','UI', src)`.
- **Runtime**: all 11 scenes run `init()`/`render(t)` in the real player and report
  `state: "final"`; no scene falls back to its name card, and the runner logged no
  `runner error:` lines over the full 1872-frame render or the zone pass.
- **No `window.W`**: no module touches it (the house `shared.js` defines only `window.UI`;
  this reel's drawn pieces - bottle, photo print, pixel grid - were added as `UI.bottle`,
  `UI.print`, `UI.grid`). Per-scene helpers are local consts.
- **Safe zone**: audited over the whole film at 0.2 s steps (313 samples, about 1100 text
  boxes, read from the live stage inside the player's iframe) against x 44-1029 / y 234-1675
  plus the bottom-right notch rule. After fixes, nothing outside the zone is held 0.4 s or
  longer. The only residual hits are single samples on the first frame of a slam (tapes,
  nodes and stamps land from scale 1.4-1.8) and the scene-edge camera whips, which the house
  rules exclude.
- **Poster frame** (t=0, the MP4's first frame and the thumbnail): THIS WALL / ISN'T REAL
  headline (inside x 85-952, y 278-586) over the photo print with the bottle already lifting.
  Verified visually.
- **Contact sheet**: one frame per scene rendered and looked at before export; a second sheet
  pulled from the encoded MP4 after export. Fixed from the first look: the release ticket's
  title overflowing, the split sheets clipping the left edge, the NO DATA stamp vanishing on
  black (now solid), the CAN DIFFER stamp running off the right edge.
- **Glyphs**: Western European only. Non-ASCII characters on screen are `’` and `·`.
- **Score**: `scoretest.js` passes - 338 events, 0 unknown effect names, SFX only, no music.
  `mix_layers.py` mirrors `score.js` scene by scene.
- **Flashes**: nothing alternates faster than 3 per second; no scene under 1 s.
- **Encode**: the master decodes end to end with no errors (`ffmpeg -v error -f null`).
- **No logos**: Google, Nano Banana 3 and Photoshop are set in our own type only; the layers
  panel is a generic drawing, not any product's UI.

## Facts to know

- "3 to 6 layers per request" comes from developer guides that cite the Gemini API docs; the
  script's author could not open Google's docs directly. On screen it is labelled
  "Developer guides · 3 to 6 per request". If the official figure differs, the cap scene's
  headline and tag need a change.
- "It can differ from the source" is attributed on screen to developer guides, not to Google.

## Rebuilding

- `film/modules/` is the exact film source pushed to the Motion artifact store; `film/assets/`
  holds the fonts, paper, logo and stickers it uses.
- `mix_layers.py` rebuilds the SFX stem from `library/sfx/` in the `ai4reallife-video` repo:
  `SFX_WAV=<repo>/library/sfx/ python3 mix_layers.py sfx_stem.wav` (needs numpy, scipy).
- Stickers are existing house cut-outs: pen and crackloupe (animated 6-frame sprites), eye,
  magnifier, point, blueprint, clipboard, city, stamp (stills). No new sticker sheets were
  made.
