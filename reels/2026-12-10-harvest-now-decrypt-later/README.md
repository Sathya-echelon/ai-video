# AI Reel - 10 Dec 2026 - Encryption Fails Backward: Harvest Now, Decrypt Later

Built from the script *"AI Reel Script - 10 Dec 2026 - Encryption Fails Backward: Harvest Now, Decrypt Later"*
(taken from `Sathya-echelon/ai-content-researcher-writer`, branch `claude/wonderful-turing-2ohqgb`,
`scripts/2026-12-10-harvest-now-decrypt-later.md`, because the Drive connector was not available in this session)
with the `ai4rl-motion-reel` house style (paper collage, pink/blue, Allenoire/Morven/Regarn).

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/CAQkY2YCQt9YuX99Nwv7X7 |
| Master | `AI_Harvest_Now_Decrypt_Later_10Dec2026_1080x1920.mp4` - H.264 High, 1080x1920, 30 fps (1902 frames), yuv420p, AAC 48 kHz stereo 192 kbps, 63.4 s, ~4.0 Mbps |
| SFX stem | `Harvest_Now_SFX_stem.mp3` - 256 kbps, 48 kHz, -21.6 LUFS, peak -1.0 dBFS |
| Voice-over | none (video + SFX only, as requested) |

Scene boundaries sit on the script's timecodes, so a VO recorded to the script will line up.

## Scenes

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0.0 | 5.0 | Padlocked laptop, REC dot blinking, RECORDED TODAY; timeline slides to 2030?; OPENED LATER? |
| 2 | statement | 5.0 | 9.0 | Joint statement, 5 Dec 2026, Anthropic + OpenAI name tapes; WEAK SPOTS in some internet crypto; ALGORITHMS NOT DISCLOSED; no immediate threat, they say |
| 3 | backward | 14.0 | 5.0 | Calendar with PATCH DAY circled, clock; IT FAILS BACKWARD, arrow turns back over recorded traffic |
| 4 | exchange | 19.0 | 6.0 | Two laptops swap numbers in the open (public math); both get ONE SECRET KEY |
| 5 | tap | 25.0 | 3.0 | Handshake + traffic on the wire; eavesdropper and copier copy it into the vault |
| 6 | hndl | 28.0 | 10.0 | Years tick to 20XX, the math cracks, the key opens every recording; HARVEST NOW, DECRYPT LATER (the NSA's term) |
| 7 | forward | 38.0 | 6.0 | Forward-secrecy shield stops a stolen server key, broken math gets through; WON'T SAVE YOU |
| 8 | lifetime | 44.0 | 3.0 | YOUR DEADLINE = DATA LIFETIME; example bars M&A 3 yrs, contracts 7 yrs, health 20+ yrs |
| 9 | hybrid | 47.0 | 7.0 | Classic + ML-KEM locks, hammer fails on each; MUST BREAK BOTH; ML-KEM NIST standard, 2024 |
| 10 | check | 54.0 | 7.0 | Generic dev-tools Security panel types X25519MLKEM768, MLKEM ringed; REC dot: NO MLKEM? COULD BE OPENED LATER |
| 11 | brand | 61.0 | 2.4 | AI for Real Life end card |

Stickers are reused from earlier reels (laptop, padlock, key, brokenlock, vault, noir, calendar, statement,
point; animated clock, copier, stopwatch, hammer). No company logos: Anthropic and OpenAI are set in our type on
tapes; the dev-tools panel is a generic mock, not any browser's real UI.

## Checks run

- All 11 scenes init + render clean in the Motion player's own offline renderer (no runner errors, no scene falls back to its name card).
- `score.js` validated with `scoretest.js` (358 events, all names valid, all inside the film).
- IG Reels safe zone audited over the whole film at 0.2 s steps (318 samples): no text held outside
  x 44-1029 / y 234-1675 and nothing breaks the bottom-right notch rule (only one-sample hits on moving
  packets and the camera tilt, under 0.4 s).
- Poster frame (t=0) verified inside the safe zone and legible (RECORDED TODAY).
- Contact sheets of every scene inspected before export; spot frames of the encoded MP4 inspected after.
- Western-European glyphs only (only `’` and `·` outside ASCII).
- Master decoded end to end with no errors; 1902 video frames, 63.4 s.

`film/modules/` is the exact film source; `mix_harvest.py` rebuilds the SFX stem
from `library/sfx/` in the ai4reallife-video repo (`SFX_WAV=library/sfx/ python3 mix_harvest.py stem.wav`).
