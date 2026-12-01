# Sonicium Entropy — Bengali Banking & Financial Security Promo

A premium corporate explainer for banks, financial institutions and fintechs: CTOs, CIOs, CISOs and information-security decision makers. It is built on the supplied Bengali voice-over, which is the master timeline.

| Item | Value |
|---|---|
| Video | `output/Sonicium_Entropy_Banking_Bengali_Promo.mp4` |
| Duration | 4:07.8 (247.8 s). The voice-over is 247.72 s; the brief expected 247 s, so the video follows the actual audio |
| Format | 1920×1080, 30 fps, H.264 Main@4.0, Rec.709, AAC 48 kHz stereo, faststart |
| Subtitles (separate, not burned in) | `output/Sonicium_Entropy_Banking_Bengali.srt` |
| Scene timeline | `scene_timeline.json` (scene and sentence times measured from the audio) |

## Audio sync

- `tools/timing.mjs --voice` found the speech blocks with ffmpeg `silencedetect` and aligned them, in order, to all 33 sentences of the script.
- Every scene change falls between sentences, and every highlight appears on the sentence that names it.
- The voice-over is unchanged: no cuts, no time-stretch, no gain or EQ.
- A calm ambient music bed sits 24 dB below the speech and ducks further under the voice. Soft transition sounds and a quiet logo chime are added.
- The video ends with the final word, followed by a short fade to black.

## Scenes (one module each in `src/scenes/`)

| # | Module | Time | Content |
|---|---|---|---|
| 1 | `s01.js` | 0:00–0:29 | Sonicium Quantum Lab Ltd. presents Sonicium Entropy, then a bank skyline, transaction network, cryptography and random numbers |
| 2 | `s02.js` | 0:29–0:45 | How reliable is your randomness source? A random stream feeds a cryptographic key; software RNG plus quantum-sourced randomness |
| 3 | `s03.js` | 0:45–1:09 | Sonicium Entropy, QRNG and Entropy API platform; a quantum processor labelled *conceptual visualization*; quantum source → API → bank |
| 4 | `s04.js` | 1:09–2:12 | Use cases light up on their sentences: HSM/KMS, PKI, internet and mobile banking, payment gateway, VPN/TLS, database encryption. All go through the bank's integration layer |
| 5 | `s05.js` | 2:12–3:11 | Animated architecture (details below) |
| 6 | `s06.js` | 3:11–3:46 | A new entropy source inside the existing architecture, and what real security still depends on |
| 7 | `s07.js` | 3:46–4:07 | SONICIUM ENTROPY, tagline, QRNG API, website, "A Product of" Sonicium Quantum Lab Ltd. |

**Scene 5, the API architecture:**
- The bank's secure backend sends an HTTPS request with the API key; the response comes back as a separate flow.
- The response goes through bank-side validation, then the approved crypto library / DRBG / KMS / HSM, then the existing infrastructure.
- The API key is kept on the backend only, never in a browser, mobile app or public frontend.

## Assets and content rules

- **Logo:** the final SQLL logo supplied by the user (`assets/logo/sqll-logo.png`). No Sonicium Entropy product logo was supplied, so the product name is set as typography and no logo was invented.
- **Footage:** no stock or AI footage was available in the build environment. Every scene is custom SVG/HTML motion graphics in the brand palette (deep navy, royal blue, cyan, white).
- **API key:** no real API key is shown anywhere. The request shows `Authorization: Bearer ‹API Key›`, and the endpoint `GET /v1/random` matches the Sonicium Entropy API.
- **Claims:**
  - No guaranteed, 100%, zero-risk or absolute security claims, and no bank logos, approvals or certifications.
  - Bank keys, HSM and KMS are always drawn inside the bank's own boundary, never under Sonicium Entropy.
  - `tools/check.mjs` enforces these rules on all on-screen text.

## Build

```bash
node tools/timing.mjs --voice assets/audio/voiceover_bn.mp3
node tools/make_srt.mjs && node tools/check.mjs
ffmpeg -y -i assets/audio/voiceover_bn.mp3 -ar 48000 -ac 1 output/voiceover_48k.wav
python3 tools/make_audio.py --voice output/voiceover_48k.wav
node tools/render.mjs                 # or --stills 10,60,150 for review frames
```
