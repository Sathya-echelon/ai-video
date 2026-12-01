# AI Reel - 01 Dec 2026 - The Model That Never Answers

Built from the script *"AI Reel Script - 01 Dec 2026 - NVIDIA's Nemotron 3.5 Decision"*
(`scripts/2026-12-01-model-routing-savings-ceiling.md` on `claude/wonderful-turing-2ohqgb`
in `Sathya-echelon/ai-content-researcher-writer`) with the `ai4rl-motion-reel` house style
(paper collage, pink/blue, Allenoire/Morven/Regarn).

**The idea:** routing turns a single price into a weighted average, so the savings are capped
by the share of your traffic that is genuinely easy - a property of the workload, not of the
vendor. The model that never answers cannot find that share for you.

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/Fegv5W7CMrXc4byZCMGk3d |
| Master | `AI_Model_Routing_01Dec2026_1080x1920.mp4` - H.264 High L4.1, 1080x1920, 30 fps, yuv420p, 1932 frames, AAC-LC 48 kHz stereo 192 kbps, 64.4 s, ~3.53 Mbps, 28.4 MB, faststart |
| SFX stem | `Routing_Ceiling_SFX_stem.mp3` - 256 kbps, 48 kHz, -21.2 LUFS, peak -0.9 dBFS |
| Voice-over | none (video + SFX only, as requested) |
| Mix script | `mix_routing.py` - rebuilds the stem from `library/sfx/` in the ai4reallife-video repo |

## Scenes

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0.0 | 5.0 | An open model card, the parameter count already at 8 B; ON PURPOSE slams over it |
| 2 | flat | 5.0 | 9.0 | Five jobs, easy and hard alike, each stamped with the same flat rate; then the quality gauge drops |
| 3 | sorts | 14.0 | 5.0 | A request goes into a small ink decision box and a drawn pink arrow comes out, not an answer; the reply bubble is crossed off |
| 4 | lanes | 19.0 | 7.0 | One inbox fans out along three pink wires: a small model, a frontier model, a person |
| 5 | bill | 26.0 | 9.0 | The stack lands, then the cost formula builds a term at a time; THE MIX DECIDES |
| 6 | ratio | 35.0 | 7.0 | 3.66x counts up and is ringed in pink, with 95% of GPT-4 quality and the table cited |
| 7 | mix | 42.0 | 4.0 | A blue disc lands whole, then a small pink HARD wedge carves out of it |
| 8 | wrong | 46.0 | 8.5 | EASY and HARD are struck out, CODE/MATH/OTHER take their place, then two misroutes run the wrong way |
| 9 | audit | 54.5 | 7.5 | Four sampled requests get tagged, then a bar climbs and stops dead under a dashed pink ceiling |
| 10 | brand | 62.0 | 2.4 | AI for Real Life end card |

## Checks run

- **Runtime**: all 10 scenes `init()` + `render(t)` clean in the type's offline renderer - no scene
  falls back to its name card, and the runner reported no errors over the whole film.
- **Safe zone**: audited over the whole film at 0.1 s steps (645 samples, 4943 text boxes measured
  from inside the film's iframe, in 1080x1920 stage space). No text box outside x 44-1029 / y 234-1675,
  and nothing breaks the bottom-right notch rule (right edge <= 900 when bottom > 1172). The house
  `zones.py` report is empty. Every box that does leave the zone does so for <= 0.2 s, inside a
  scene-edge camera whip or a slam's landing overshoot.
- **Poster frame**: t=0 verified inside the safe zone and legible. It reads **8 B**: the parameter
  counter finishes before frame 0 on purpose, so the thumbnail and the MP4's first frame can never
  show a half-counted figure.
- **Contact sheets**: one frame per scene rendered and inspected at each build pass, and again from
  the finished MP4 after encoding.
- **Glyphs**: Western European only. The single non-ASCII character in the whole film source is the
  middle dot `·`.
- **Score**: validated with the house `scoretest.js` against the scene clock - 356 events, no unknown
  effect or drum names.
- **Sound sync**: the stem's transients were measured against the picture events. 11 of 12 reference
  hits land within 20 ms; the twelfth is a deliberately soft sticker landing that sits below the
  detector's peak threshold. Loudness arc: opening -50.8 dBFS short-term, mid-film hits -18 to -16,
  the end-card sting -11.3 dBFS, i.e. clearly the loudest moment.
- **Encode**: decoded end to end with no errors; 1932 video frames = 30 fps x 64.4 s; faststart
  confirmed (`moov` at byte 36, before `mdat`).

## Notes

- **No voice-over.** The film carries sound design only, no music, per the standing rule.
- **No company logos.** Every product name on screen is set in our own type on a designed object -
  the open model card, the ink decision box, the lane cards.
- **Facts on camera** follow the script's verification note: the 3.66x cost-saving ratio is the
  paper's Table 6 figure (arXiv 2406.18665), not the repository's "up to 85%" headline, and the
  routing-failure beat names no vendor - it cites the audit (arXiv 2504.07113) only. A tag on the
  ratio scene reads "Benchmark traffic, not yours" so the number is not read as an expected outcome.

## Source

`film/modules/` is the exact film source as pushed to the Motion artifact's store (verified byte for
byte against the store after pushing), and `film/assets/` holds the 21 files it loads, so the film can
be rebuilt from this directory alone. Each asset is byte-identical to its original in
`SathyamoorthyKGit/ai4reallife-video`:

- `library/fonts/` - Allenoire-400, Morven-400, Regarn 100/400/700/900
- `library/brand/` - `paper2.webp`, `logo.webp`
- `library/stickers/` - `computer.webp`
- `reels/07-clone-yourself-with-ai/film/assets/` - `typist.webp`, `rulebook.webp`
- `reels/08-pick-the-right-claude-model/film/assets/` - `drill.webp`, `crane.webp`, `books.webp`, `gauge.webp`, `hammer.webp`
- `reels/09-adobe-max-3-changes/film/assets/` - `handmouse.webp`, `ticker.webp`, `jukebox.webp`, `pen.webp`, `clipboard.webp`
