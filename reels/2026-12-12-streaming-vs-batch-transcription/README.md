# AI Reel - 12 Dec 2026 - Why Live Transcripts Are Drafts

Built from the script *"AI Reel Script - 12 Dec 2026 - Why Live Transcripts Are Drafts"*
(taken from `Sathya-echelon/ai-content-researcher-writer`, branch `claude/wonderful-turing-2ohqgb`,
`scripts/2026-12-12-streaming-vs-batch-transcription.md`, because the Drive connector was not available in this session)
with the `ai4rl-motion-reel` house style (paper collage, pink/blue, Allenoire/Morven/Regarn).

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/TU9wjFVMKrmBkRjbDNxW1S |
| Master | `AI_Live_Transcripts_Drafts_12Dec2026_1080x1920.mp4` - H.264 High 4.1, 1080x1920, 30 fps (1917 frames), yuv420p, AAC 48 kHz stereo 192 kbps, 63.9 s, ~3.6 Mbps |
| SFX stem | `Live_Transcripts_Drafts_SFX_stem.mp3` - 256 kbps, 48 kHz, -22.5 LUFS, peak -0.9 dBFS |
| Voice-over | none (video + SFX only, as requested) |

Scene boundaries sit on the script's timecodes (0:00, 0:05, 0:15, 0:22, 0:32, 0:42, 0:51); the 0:05, 0:22 and 0:51
beats are split in two at 0:10, 0:27 and 0:57.5, so a VO recorded to the script will line up.

## Scenes

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0.0 | 5.0 | Frame 0 mid-action: one sentence transcribed twice; the LIVE panel is still streaming in with two words marked pink (contact, Perera), RECORDING is clean; SAME COMPANY. SAME DAY.; LIVE: MORE MISTAKES |
| 2 | release | 5.0 | 5.0 | Lower third Google · 10 Dec 2026, two speech-to-text models; cards Transcribe Live 1 (streaming) / Transcribe 1 (recorded); handset + document stack |
| 3 | rates | 10.0 | 5.0 | Google reports words wrong: 2.6% live, 2.2% recorded (count up); tags "Google-reported · Artificial Analysis" and "Different models, different tests" |
| 4 | guess | 15.0 | 7.0 | Cursor walks a waveform, words pop as it passes, the last is two guesses (contract? contact?); TRANSCRIPTION IS GUESSING; better with what comes next |
| 5 | lookahead | 22.0 | 5.0 | Live model: a thin blue lookahead window is the only future audio it sees; HAS TO COMMIT WITHIN A FRACTION OF A SECOND; stopwatch |
| 6 | whole | 27.0 | 5.0 | Batch model: the whole waveform lights blue, arrows before/after; READS THE ENTIRE RECORDING, BOTH WAYS |
| 7 | context | 32.0 | 10.0 | their / there hover until "by the door." locks THERE; tilt to Call Mrs ___: Perera / Pereira until the spelling locks Pereira; THE NEXT FEW SECONDS DECIDE IT |
| 8 | rewrite | 42.0 | 9.0 | A live caption rewrites contact > contract and Perera > Pereira; a save flashes once mid-rewrite and pins a copy that is still wrong; SAVED: THE DRAFT?; kept the draft, not the correction |
| 9 | rule | 51.0 | 6.5 | NEEDS A REPLY NOW > LIVE (voice agents, live captions); BECOMES A RECORD > RE-RUN THE RECORDING (minutes, compliance calls, contracts) |
| 10 | loop | 57.5 | 4.0 | Back to the opening split screen, the recording's two words now marked blue; ACCURACY NEEDS THE FUTURE; RECORD? RE-RUN IT. |
| 11 | brand | 61.5 | 2.4 | AI for Real Life end card |

Stickers are reused from earlier reels (mic, typist, floppy disk from reel 07; stopwatch from reel 08; handset, magnifier
from reel 01; document stack from reel 04; loupe, red pen from reel 05). No logos: Google and the model names are set in
our type. The sentence, Mrs Pereira and the boxes example are made up. Figure framing follows the script's verification
note: "Google reports", "Google-reported · Artificial Analysis" and "different models, different tests" stay on screen,
because the 2.6% (streaming benchmark) and 2.2% (non-streaming index) are not one test.

## Checks run

- Syntax check of every module; all 11 scenes init + render clean in the Motion player's own offline renderer
  (no runner errors, no scene falls back to its name card).
- `score.js` validated with `scoretest.js` (293 events, all names valid, all inside the film).
- IG Reels safe zone audited over the whole film at 0.2 s steps (320 samples, DOM read from the film's iframe after
  `seek`): no text held >= 0.4 s outside x 44-1029 / y 234-1675 or against the bottom-right notch rule. Remaining
  flags are all under 0.4 s (slam overshoots, the save snapshot flying in, camera whips). Ghost outline words are
  decorative and excluded.
- Poster frame (t=0) inside the safe zone and legible (SAME COMPANY. / the two transcripts, one with a pink error).
- Contact sheets of every scene inspected before export; spot frames of the encoded MP4 inspected after.
- Western-European glyphs only (outside ASCII only `’` and `·`).
- Master decoded end to end with no errors; 1917 frames = 30 fps x 63.9 s.

`film/modules/` is the exact film source; `mix_live.py` rebuilds the SFX stem
from `library/sfx/` in the ai4reallife-video repo (`SFX_WAV=library/sfx/ python3 mix_live.py stem.wav`).
