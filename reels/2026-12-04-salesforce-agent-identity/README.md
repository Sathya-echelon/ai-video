# AI Reel - 4 Dec 2026 - Salesforce Agent Identity

Built from the 4 Dec 2026 script *"Salesforce Agent Identity - why an AI agent that logs in as you
cannot be governed, scoped, or audited"* with the `ai4rl-motion-reel` house style (paper collage,
pink/blue, Allenoire/Morven/Regarn). Cut to the script's own timecodes.

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/5YLo7XR9UipwZwSHDY61Tx |
| Master | `AI_Agent_Identity_04Dec2026_1080x1920.mp4` - H.264 High L4.1, 1080x1920, 30 fps, yuv420p, AAC-LC 48 kHz stereo 192k, 66.4 s, ~3.9 Mbps, faststart |
| SFX stem | `Agent_Identity_SFX_stem.mp3` - 256 kbps, 48 kHz, -22.3 LUFS, peak -1.0 dBFS |
| Voice-over | none (video + SFX only, as requested) |
| Script source | `Sathya-echelon/ai-content-researcher-writer`, branch `claude/wonderful-turing-2ohqgb`, `scripts/2026-12-04-agent-identity-audit-attribution.md` |

## Scenes

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0:00 | 5.0 | The audit trail is already open at frame 0; the 02:14 row is marked and the actor column carries a person's name |
| 2 | login | 0:05 | 10.0 | One sign-in box; an employee and an agent wire into the same credential field; two access badges land and both read YOU |
| 3 | split | 0:15 | 5.0 | A pink cut parts the two badges, the second takes its own id, and the calendar lands on Dec 8 |
| 4 | doors | 0:20 | 8.0 | Two labelled doors; the camera pushes through IMPERSONATION and cuts to two bodies under one shadow |
| 5 | breaks | 0:28 | 12.0 | Three numbered cards land in turn - no smaller scope, one name in every row, one kill switch - then NO SECOND IDENTITY |
| 6 | deleg | 0:40 | 8.0 | Through the DELEGATION door; two scope circles draw and only their overlap floods pink |
| 7 | ceiling | 0:48 | 6.0 | A filing cabinet of stale rights swells the human circle, and the overlap swells with it: BLAST RADIUS |
| 8 | vendor | 0:54 | 3.0 | Fast pull-back from one governed vault to the unlabelled systems still queueing at a shared login |
| 9 | close | 0:57 | 7.0 | Back on the opening row: the actor resolves to an agent id, then A PERSON WITH EXTRA HANDS |
| 10 | brand | 1:04 | 2.4 | AI for Real Life end card |

Total 66.4 s.

## Checks run

- **Runtime:** every scene reports `state:"final"` from the Motion type's own offline runner - no scene
  falls back to its name card, and the runner logged no errors over the whole film.
- **Safe zone:** audited across the whole film at 0.1 s steps (664 samples, 5,240 text boxes), measuring
  text *ink* rects rather than the stretched flex containers. No box outside x 44-1029 / y 234-1675, and
  no break of the bottom-right notch rule, held for 0.4 s or longer. The only violations left are
  single-sample (<= 0.1 s) and all fall inside the camera whips at scene edges.
- **Poster frame:** t=0 checked box by box - all nine text boxes inside the safe zone, and the frame reads
  as a thumbnail (THE LOG / SAYS YOU over the audit trail).
- **Contact sheet:** one frame per scene rendered and reviewed before export; three composition faults
  found and fixed that way (the login wires ended underneath the sign-in box, the shared shadow was
  invisible inside a dark vignette, and the agent badge overflowed its card).
- **Glyphs:** Western European only. The whole film uses just `’` and `·` above ASCII.
- **Score:** `scoretest.js` passes - 314 events, every one inside 0..66.4 s.
- **Encode:** decoded end to end with no errors; 1992 video frames at 30 fps, moov atom at the head.

## Rebuilding

`film/modules/` is the exact film source and `film/assets/` the exact files it loads (house fonts, the
brand paper and logo, and the stickers reused from `SathyamoorthyKGit/ai4reallife-video`). With
`film/cut.js` they drive the Motion type's offline renderer directly.

`mix_agent_identity.py` rebuilds the SFX stem; it mirrors `modules/score.js` beat for beat, so the stem
and the in-film score sit on the same frames:

```
pip install numpy scipy
SFX_WAV=<ai4reallife-video>/library/sfx/ python3 mix_agent_identity.py sfx_stem.wav
```

## Note on the facts

The script's verification notes flagged that Agent Identity's 8 December GA covers agents acting on
behalf of *individual employees*. The film carries that qualifier on screen ("For employee-facing
agents") rather than the script's broader line. Salesforce is named only as the vendor shipping the fix,
set in our own type on a designed object - no logo, per house rules. The names, times and ids in the
audit trail are invented.
