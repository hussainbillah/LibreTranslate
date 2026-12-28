# Kepler Q-Max — Network Intrusion Detection (Bengali corporate explainer)

Customer-facing explainer for **Kepler Q-Max**, the flagship quantum-classical hybrid
platform of Sonicium Quantum Lab Ltd. (SQLL). 1920×1080, 30 fps, H.264 (Main@4.0),
AAC 48 kHz, 5:00.3, synced to the supplied ElevenLabs Bengali narration.

## Inputs (unchanged)
| File | Use |
| --- | --- |
| `assets/audio/voiceover_bn.mp3` | narration, master timeline (not edited, not re-voiced) |
| `assets/subtitles/Kepler_QMax_Bengali.srt` | authoritative cue times; delivered as a separate caption file |
| `assets/logo/sqll-logo-official.jpg` | official SQLL logo, shown unmodified on its native white card |
| `assets/img/*.webp` | the seven supplied visuals (bank lobby, intrusion, Kepler Q-Max key art, quantum network, log classification, analyst, industries) |
| `brief/skill.md`, `brief/asset-pack.md` | style guide and asset pack (also saved as project skill `.claude/skills/bangla-quantum-explainer-doc/`) |

## Build
```
node tools/srt2js.mjs                                   # SRT -> src/cues.js, src/timing.js (scene bounds)
node tools/stills.mjs 11,107,297                        # review frames
python3 tools/make_audio.py --voice assets/audio/voiceover_bn.mp3   # voice untouched, music 24 dB below, soft transitions
node tools/render.mjs --format 16x9                     # -> output/Kepler_QMax_Network_Intrusion_Detection_Bengali.mp4
```
`src/index.html?play` previews live; `?t=104` shows one frame. The engine (`src/engine.js`)
is deterministic: `renderAt(t)` draws the frame for narration time `t`.

Remotion was named in the brief; this project uses the same frame-exact HTML → Chromium →
ffmpeg pipeline as the earlier SQLL videos, with identical output specs.

## Scene timeline (bounds snapped to sentence starts in the SRT)
| # | Time | Scene | Visuals |
| --- | --- | --- | --- |
| 01 | 00:00–00:27 | Banking Network | bank-lobby image + cyan traces; bank systems map; "Who Is on Your Network?" |
| 02 | 00:27–00:56 | Cyber Threats | intrusion image + risks; scanning radar, password attempts, traffic surge |
| 03 | 00:56–01:11 | Hidden Threats | 1,500-node field with red nodes, camera push; Kepler Q-Max key art reveal |
| 04 | 01:11–01:51 | Hybrid Architecture | SQLL logo; 145-qubit gauge + circuit; 6-step quantum→classical flow |
| 05 | 01:51–02:19 | Detection Workflow | classification image; Logs → API → Trained Model → Classification |
| 06 | 02:19–02:47 | Allow / Review / Block | three panels; illustrative connection → Review → blocking consideration |
| 07 | 02:47–03:19 | Banking Security | analyst image with tracked alert highlight; early-signal message |
| 08 | 03:19–03:32 | Industries | five-panel image with moving spotlight |
| 09 | 03:32–03:55 | API Integration | infrastructure → API → security team; illustrative request (`YOUR_API_KEY`) |
| 10 | 03:55–04:15 | $10 API Credit | gold coin, offer, keplerqmax.com, three steps |
| 11 | 04:15–04:33 | Flagship | quantum training panel → model token → classical deployment panel |
| 12 | 04:33–05:00 | Brand Ending | key art; SQLL logo, $10 offer, both websites, final line |

## Accuracy rules applied
- The quantum processor is shown only for model **training**; customer API requests are served by the classically deployed model.
- No performance numbers, detection rates, customer names, bank logos or certifications.
- Log lines use documentation-reserved IP ranges and are labelled *Illustrative*; the API request uses the placeholder `YOUR_API_KEY`.
- On-screen company name is spelled **Sonicium** (the narration audio is left as recorded).
- No burnt-in captions; the original SRT ships alongside the MP4.
- Final mix normalised to −14 LUFS integrated, −1.1 dBTP (skill spec); music bed 24 dB below speech.
