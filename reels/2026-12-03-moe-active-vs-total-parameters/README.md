# AI Reel - 3 Dec 2026 - Active vs Total Parameters

Built from the upstream script *"AI Reel Script - 3 December 2026 - Amazon Ergo (1.1T open-weight MoE):
why active parameters and total parameters bill you separately"* with the `ai4rl-motion-reel` house style
(paper collage, pink `#FB3779` / blue `#3C46FD`, Allenoire / Morven / Regarn).

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/FTEta3GL2cEJ3WpQPuEAsn |
| Master | `AI_Active_vs_Total_Params_03Dec2026_1080x1920.mp4` - H.264 High 4.1, 1080x1920, 30 fps, yuv420p, AAC 48 kHz stereo, 66.4 s |
| SFX stem | `MoE_Params_SFX_stem.mp3` - 256 kbps, 48 kHz, -22.6 LUFS, peak -0.9 dBFS |
| Voice-over | none (video + SFX only, as requested) |
| Script source | `Sathya-echelon/ai-content-researcher-writer`, branch `claude/wonderful-turing-2ohqgb`, `scripts/2026-12-03-moe-active-vs-total-parameters.md` |

## Scenes

Scene starts sit on the script's own timecodes.

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0:00 | 5.0 | 1,100,000,000,000 on the wall; 55,000,000,000 drops in beneath it; 5% OF IT RUNS |
| 2 | spec | 0:05 | 10.0 | A spec sheet scrolls past its headline number, then: ALMOST NOTHING |
| 3 | experts | 0:15 | 5.0 | 256 cells draw in; one token fires 8 of them, plus 1 shared |
| 4 | split | 0:20 | 8.0 | Compute bill 55B (9 lit) against memory bill 1.1T (all 256) |
| 5 | router | 0:28 | 8.0 | The token hops at random while every cell stays warm; ALL 256 STAY LOADED |
| 6 | math | 0:36 | 9.0 | An adding machine prints 1.1T x 4 bits; HALF A TERABYTE |
| 7 | gpus | 0:45 | 7.0 | Eight cards, a 640 GB bar that fills to 550, then the KV cache pushes back |
| 8 | bill | 0:52 | 4.0 | Invoice: active buys SPEED, total buys GPUS |
| 9 | card | 0:56 | 4.5 | Model card with both numbers ringed; $1 per 1M input tokens hosted |
| 10 | close | 1:00.5 | 3.5 | FREE WEIGHTS / BILLED BY THE GIGABYTE |
| 11 | brand | 1:04 | 2.4 | AI for Real Life end card |

Total 66.4 s = 1,992 frames at 30 fps.

## On-screen honesty

The script's verification notes are carried onto the screen rather than dropped:

- `math` shows the tag **"Our arithmetic, not a spec size"** - 550 GB is 1.1T x 4 bits, not a published download size.
- `gpus` shows the tag **"A yardstick, not a deployment"** - eight 80 GB cards illustrate the memory floor; it is
  not the vendor's reference architecture.
- No benchmark claim appears anywhere in the film.
- No company logo anywhere: the product name is set in our own Regarn type on a model-card row, per house rules.

## Checks run

- **Syntax**: every module parses (`new Function('kit','UI', src)`).
- **Runtime, stubbed**: all 11 scenes run `init()` plus every frame of `render(t)` - and out-of-range scrubs
  at `-0.2 s` and `dur + 0.5 s` - against a jsdom + kit stub. All clean; no scene falls back to its name card.
  The stub also asserts `shared.js` defines `window.UI` and never `window.W`.
- **Offline render**: the film loads in the Motion type's own headless renderer with zero `runner error:` lines,
  and all 11 scenes report `state: final`.
- **Safe zone**: audited over the whole film at 0.2 s steps (332 samples, 2,784 text boxes) against
  x 44-1029, y 234-1675 and the bottom-right notch rule (bottom > 1172 implies right <= 900).
  No violation is held for 0.4 s or longer. Everything that remains is a single 0.0 s sample inside one of the
  camera whips or tilts at a scene edge.
- **Poster frame**: t=0 checked by eye - kicker, 1,100,000,000,000 and the TOTAL PARAMETERS tape, all inside
  the safe zone, with the pink rule for brand colour.
- **Contact sheet**: one frame per scene rendered and looked at before export.
- **Glyphs**: every module is pure ASCII - no arrows, ellipses or en dashes.
- **Score**: `scoretest.js` validates 272 events, every effect and drum name known, every time inside 0-66.4 s.
- **Encode**: the master decodes end to end with no errors; stream and container specs verified with ffprobe.

## Rebuilding

```
# SFX stem (needs numpy + scipy; library WAVs from SathyamoorthyKGit/ai4reallife-video)
SFX_WAV=<ai4reallife-video>/library/sfx/ python3 mix_moe.py MoE_SFX_stem.wav
ffmpeg -y -i MoE_SFX_stem.wav -c:a libmp3lame -b:a 256k -ar 48000 MoE_Params_SFX_stem.mp3
```

`film/modules/` is the exact source of the film at the URL above; `mix_moe.py` mirrors `film/modules/score.js`
event for event, so the stem stays in sync with the picture.
