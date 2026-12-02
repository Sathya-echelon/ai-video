# AI Reel - 2 Dec 2026 - the EU AI Act marking your pipeline deletes

Built from the dated script *"AI Reel Script - 02 Dec 2026 - The EU AI Act's machine-readable
marking deadline (Article 50)"* in the `ai4rl-motion-reel` house style (paper collage,
pink/blue, Allenoire/Morven/Regarn, B&W halftone stickers).

| | |
|---|---|
| Film (Claude Motion) | https://claude.ai/artifact/RCMidxmZwTGN5niCWbjN1N |
| Master | `AIAct_Marking_02Dec2026_1080x1920.mp4` - H.264 High 4.1, 1080x1920, 30 fps, yuv420p, AAC 48 kHz stereo, 63.4 s |
| SFX stem | `AIAct_Marking_SFX_stem.mp3` - 256 kbps, 48 kHz, -21.7 LUFS, true peak -1.0 dBFS |
| Voice-over | none (video + SFX only, as requested) |
| Mix script | `mix_aiact.py` - rebuilds the stem from `library/sfx/` in the ai4reallife-video repo |

The idea the film carries: **where a mark lives decides what can destroy it.** A C2PA manifest
rides *beside* the pixels in the file container, so any re-encode rebuilds the container and the
mark is simply gone - the signature proves the record was not altered, never that it is still
there. A watermark is *inside* the pixel values, so it survives the screenshot but says far less.
Neither layer is enough alone.

## Scenes

| # | id | start | dur | beat |
|---|---|---|---|---|
| 1 | hook | 0.0 | 5.0 | An upload bar finishes under a full credentials panel; the rows wipe to "No credentials found" and a stamp lands - Pipeline deleted it |
| 2 | today | 5.0 | 5.0 | 2 Dec 2026, an Article 50 (2) tape, a calendar and a rulebook; mark the output, machine-readable, already on the EU market |
| 3 | vendor | 10.0 | 5.0 | Marking and detection fly into a filing-cabinet drawer - Filed |
| 4 | split | 15.0 | 5.0 | A tuning fork and a drawn pink line split the frame: metadata, detachable / pixels, durable |
| 5 | tag | 20.0 | 9.0 | The file container as a box of pixels, the signed manifest hanging off the outside on a string; the camera tilts to the cross-section - Not inside |
| 6 | strip | 29.0 | 9.0 | A copier rebuilds the file and the tag falls away; the signature's two claims, one ticked, one crossed - Only one |
| 7 | mark | 38.0 | 9.0 | A pattern wakes inside a pixel grid under the loupe, then three copies keep pulsing - The mark is the image |
| 8 | both | 47.0 | 5.0 | Tag (blue) and Pattern (pink) stack over one asset; the Code of Practice points at both |
| 9 | fine | 52.0 | 5.0 | For text the exemption is earned - substantive human review, a named person; the ceiling counts up to 15M |
| 10 | close | 57.0 | 4.0 | Back on the empty panel; the cursor reaches Verify |
| 11 | brand | 61.0 | 2.4 | AI for Real Life end card |

## Checks run

- **Syntax**: every module parses as a function body (`new Function('kit','UI', src)`).
- **Runtime**: the film loads in the type's own headless renderer with all 11 scenes reporting
  `state: "final"` and no `runner error:` lines - no scene falls back to its name card.
- **IG Reels safe zone**, audited over the whole film at 0.2 s steps through the film's own DOM
  (effective opacity taken into account, so letters still at opacity 0 are not counted):
  **no text box outside x 44-1029 / y 234-1675 for 0.4 s or longer**, and nothing breaks the
  bottom-right notch rule. The only flagged boxes are single 0.2 s samples inside the ~0.7 s
  camera whips at scene edges.
- **Poster frame** (t = 0, the thumbnail and the MP4's first frame): clean, every box inside the
  safe zone, and legible - the credentials panel mid-upload.
- **Contact sheet**: one frame per scene rendered and looked at before export.
- **Glyphs**: every module source is pure ASCII - no arrows, ellipses or en dashes.
- **Score**: `scoretest.js` validates 362 events against the scene clock, all names and times legal.
- **Encode**: the master decodes end to end with no errors; duration, frame count and stream
  parameters verified with ffprobe.

## Source

`film/modules/` is the exact film source as pushed to the Motion store (asset files in
`film/assets/`). Stickers are reused from the earlier reels in
`SathyamoorthyKGit/ai4reallife-video` - no new sticker sheets were generated:
crackloupe, cabinet, copier, rulebook (animated 6-frame sprites), calendar, fork, pricetag,
docstack, redpen, scale, point (stills).
