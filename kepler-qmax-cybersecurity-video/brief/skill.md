---
name: bangla-quantum-explainer-doc
description: Use when given a voiceover and SRT to build a Bengali quantum computing, deep-tech, post-quantum security, or physics explainer documentary combining clean editorial documentary motion graphics with Veritasium-inspired visual storytelling upgrades.
---

# Bangla Quantum Computing Documentary Style — v3 (`bangla-quantum-explainer-doc`)

## 1. Style Summary & 6 Signature Traits

A crisp, authoritative, faceless science & deep-tech documentary built on a **disciplined editorial backbone** (clean corporate-blue flat vectors, cream archival paper grids, jet-black hardware comparison grids, yellow-highlighted paper proofs) enhanced with **5 retention-focused physics-explainer upgrades** (high-stakes cold open, live edge metric gauge, deep-navy thought-experiment canvas, color-coded acronym pops, and minimal expert lower-thirds).

**6 Traits That Make It Recognisable**
1. **Four-Mode Visual Grammar**: Alternates real lab/hardware B-roll (55–65% of runtime) with: (a) flat corporate-blue vector cards (`#0078D4`→`#004A99`), (b) warm cream paper grid (`#F3F0E8`) for history/pioneers, (c) jet-black subtle grid (`#060606`) for hardware cutouts & scaling, and (d) deep-navy thought-experiment canvas (`#0A0E24`) for wave/path/phase intuition diagrams.
2. **Immediate High-Stakes or Misconception Cold Open**: Drops straight into the sharpest real-world threat (e.g., *Store Now, Decrypt Later*) or common physics misconception inside `0–5s`. Uses either **no intro bumper** or an **ultra-short 1.2–1.5s geometric sting** to protect retention.
3. **Condensed Headline + Boxed Keyword Highlight**: Clean white condensed sans-serif headers centered at top (`y: 12%`) with the single key word inverted inside a crisp solid white rectangle with blue text (`Qubits`, `Broken?`, `Cooling`).
4. **Live Right-Edge Metric Gauge**: Minimal vertical translucent bar pinned to `x: 89%–96%` ticking down temperature (`373 K → 4 K → 15 mK`) or scaling up qubits/years smoothly over live B-roll.
5. **Color-Coded Acronym Pops & Minimal Expert Lower-Thirds**: Clean white uppercase text over dark footage where only the acronym initials illuminate (`S`tore `N`ow `D`ecrypt `L`ater) and sleek hairline bottom-left expert labels (`Name / Role, Institution`) with zero bulky boxes.
6. **Highlighted Research Evidence**: arXiv preprints, *Nature*, *Physical Review Letters*, and NIST/NSA documents appear inside a crisp black-bezel tablet frame or clean pure-white PDF canvas with a smooth yellow highlighter sweep (`#F2E83A`).

---

## 2. Inputs Required

Before building any video in Remotion, confirm all 5 inputs are provided:
1. **Voiceover audio** (`voiceover.mp3` or `.wav`, 48kHz stereo, normalized around `-14 LUFS`).
2. **Timestamped SRT** (`subtitles.srt`, exact sentence sync to the voiceover).
3. **This skill file** (`SKILL.md`).
4. **Reference screenshots** (3–5+ frames covering: blue vector card, cream paper grid, black grid cutout, deep-navy physics diagram, tablet/PDF yellow highlight, and live gauge).
5. **Generated/curated assets** (from `asset-pack.md` — transparent PNG cutouts, flat vector icons/character, optional world map, lab B-roll, and custom brand mark).

---

## 3. Output Spec & Audio Mix Levels

| Parameter | Spec |
| :--- | :--- |
| Resolution | `1920 × 1080` (16:9 Full HD) |
| Frame Rate | `30 fps` (smooth motion graphics; subtle Ken Burns on photos) |
| Codec | H.264 (`.mp4`), High Profile, `yuv420p`, `8–12 Mbps` video bitrate |
| Audio | AAC stereo, `48 kHz`, `192 kbps` |
| Typical Duration | `10:00 – 14:30` (600–870s; ~1,300–1,750 Bangla spoken words) |
| Target Loudness | `-14 LUFS` integrated, `-1.0 dBTP` true peak |

**Audio Mix Levels (relative to Voiceover = `0 dB`)**
- **Voiceover (Narration)**: `-1 dB` to `-3 dB` peak (warm authoritative EQ, 3:1 gentle compression).
- **Background Music (Instrumental Bed)**: `-20 dB` to `-24 dB` under speech; brief swell to `-12 dB` on chapter turn or end credits.
- **SFX (UI Pops, Telemetry Ticks, Highlighter, Marker, Subtle Magnetic Whoosh)**: `-14 dB` to `-18 dB`.

---

## 4. Design Tokens (TypeScript Theme Object)

```ts
export const THEME = {
  colors: {
    // Mode 1: Corporate Blue Vector Boards (Concepts / Impact / Lists)
    blueBgTop: '#0078D4',
    blueBgBottom: '#004A99',
    blueBgDeep: '#003B7A',
    blueAccent: '#00A3E0',
    blueCyanSoft: '#5CC8FF',
    blueIconPrimary: '#0056B3',
    blueIconDark: '#003B8E',

    // Mode 2: Cream Archival Paper (History / Pioneers / Equations)
    paperBg: '#F3F0E8',
    paperGridLine: '#E2DDD0',
    paperInk: '#1A1A1A',
    paperSubInk: '#4A4A4A',

    // Mode 3: Jet-Black Hardware Grid (Cutouts / Benchmarks / Cooling)
    darkBg: '#060606',
    darkGridLine: '#1A1F24',
    darkPillBg: '#0088CC',
    quantumGold: '#D9A726',

    // Mode 4: Deep-Navy Thought-Experiment Canvas (Paths / Waves / Phase Dials)
    navyBgTop: '#080C1F',
    navyBgBottom: '#0F1736',
    pathWhite: '#F5F7FF',
    pathGreen: '#4ADE80',
    pathGold: '#FACC15',
    pathRed: '#F87171',
    pathCyan: '#38BDF8',

    // Map Palette (Real Geographic Data via d3-geo)
    mapLandBase: '#9FA3A6',
    mapWater: '#D2D6DA',
    mapBorder: '#5C6166',
    mapHighlightAmber: '#D9A726',
    mapHighlightRed: '#D94312',
    mapHighlightBlue: '#0078D4',

    // Shared UI & Evidence
    white: '#FFFFFF',
    black: '#000000',
    highlightYellow: '#F2E83A',
    alertRed: '#C8232C',
    safeGreen: '#1E8E3E',
    mutedSlate: '#6B7280',
    cardShadow: 'rgba(0, 20, 60, 0.22)',
  },

  typography: {
    displayLatin: "'Oswald', 'Barlow Condensed', sans-serif",
    displayBangla: "'Noto Sans Bengali', 'Hind Siliguri', sans-serif",
    bodyLatin: "'Inter', 'Roboto', sans-serif",
    mathMono: "'JetBrains Mono', 'IBM Plex Mono', monospace",
    typewriter: "'Courier Prime', 'IBM Plex Mono', monospace",
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },

  radii: {
    card: 16,
    pill: 6,
    tabletFrame: 24,
    chapterPill: 4,
    gauge: 12,
  },

  spacing: {
    safeX: 96,       // 5% of 1920
    safeY: 54,       // 5% of 1080
    cardGap: 48,     // ~2.5% of 1920
  },

  motion: {
    fps: 30,
    easeOutExpo: [0.16, 1, 0.3, 1] as const,
    easeInOutCubic: [0.65, 0, 0.35, 1] as const,
    springCard: { damping: 18, stiffness: 160, mass: 0.9 },
    springPop: { damping: 14, stiffness: 220, mass: 0.7 },
  },
} as const;
```

---

## 5. Layout & Layer Rules (% Coordinates)

**Safe Zones**
- Horizontal safe margin: `5%` left and right (`x: 5%–95%`).
- Vertical safe margin: `5%` top and bottom (`y: 5%–95%`).
- Watermark (subtle original brand mark): Top-right `x: 82%–96%`, `y: 3%–9%`, opacity `0.70–0.80` (hide when T15 Live Gauge occupies right edge).

**Layer Order (Bottom to Top)**
1. **Layer 0 — Background**: Lab B-roll, Blue Gradient, Cream Paper Grid, Jet-Black Grid, or Deep-Navy Canvas.
2. **Layer 1 — Dimmer / Scrim**: Only over live footage behind text (`rgba(0,0,0,0.45)`).
3. **Layer 2 — Ground Structure**: Grid lines, circuit wires, trajectory rails, world maps, divider lines.
4. **Layer 3 — Hero Visuals**: White rounded cards, studio cutouts, tablet/PDF evidence, researcher vector character, phase dials.
5. **Layer 4 — Text & Callouts**: Headlines, boxed keywords, color-coded acronyms, math labels (`|0⟩`, `|1⟩`), yellow highlighter sweeps.
6. **Layer 5 — Persistent HUD**: Top-left chapter pill, bottom-left minimal expert lower-third, right-edge live gauge (when active).
7. **Layer 6 — Short Bumper / Disclaimer / Credits**: Designated beats only.

---

## 6. Scene Templates (17 Templates — Complete v3 Library)

### T1 — Full-Bleed High-Stakes B-Roll Hook
- **Use**: Opening `0–50s` urgent hook and connective narration (data centers, banking ATMs, cryostats, silicon labs, news headlines).
- **Layout**: `100% × 100%` clean footage.
- **Timing**: Cut every `2.0–4.0s` in hook, `3.5–5.0s` in body.
- **Camera**: Static or gentle `100% → 106%` slow push (`linear`).

### T2 — Blue Gradient Headline + Researcher Character + Single Card
- **Use**: Asking a focused question (`y: 12%` headline, character `x: 18%–36%`, white data card `x: 46%–86%`).
- **Timing**: Headline `0.0–0.4s`, character `0.2–0.6s`, card `0.4–0.8s`, inner graph `0.8–1.5s`.

### T3 — Blue Gradient 2-Card or 3-Card Row
- **Use**: Comparing 2–3 architectures or impacts (`Superconducting` / `Trapped Ion` / `Photonic`, or `Finance` / `Medicine` / `Logistics`).
- **Layout**: 2 cards (`30%` width each) or 3 cards (`24%` width each, `x: 10%`, `38%`, `66%`, `y: 27%–76%`).
- **Timing**: Stagger `+0.25s` per card, `springCard`.

### T4 — Blue Gradient 4-Pill Horizontal Stack Timeline
- **Use**: Quantum maturity ladder (`Physical Qubits` → `Gates` → `Error Correction` → `Fault-Tolerant`) + horizontal trend line (`y: 48%–58%`).

### T5 — Minimal Brand Sting (Optional Short Mode)
- **Use**: Either **1.2–1.5s ultra-fast transition sting** (Veritasium-friendly high retention) OR skip directly into Chapter 1. Never exceed `2.5s` on science deep-dives unless branding demands it.

### T6 — Typewriter Source / Methodology Note (Optional Short)
- **Use**: Pure `#FFFFFF` card (`2.5–3.0s` max) clarifying simulation vs. real hardware benchmarks (`Courier Prime`, `32px`).

### T7 — Chapter Menu Overlay & Top-Left Pill
- **Use**: Brief `1.8s` vertical chapter list at top-left (`x: 4%`, `y: 6%`) highlighting the active chapter in `#0078D4`, collapsing to a clean single pill.

### T8 — Dark Grid Hardware Cutout & Scaling Comparison
- **Use**: Comparing dilution refrigerators, QPU wafers, GPU racks, or runtime (`300 Years` vs `10 Seconds`).
- **Layout**: `#060606` with `#1A1F24` grid (`60px` cells), PNG cutouts side by side with bold white condensed metrics above each.

### T9 — Tablet-Framed OR Full-White Official PDF Evidence + Yellow Highlighter
- **Use**: Citing *arXiv*, *Nature*, *NIST PQC*, or *NSA FAQ*.
- **Layout**: Either inside a sleek black-bezel tablet frame (`x: 24%–76%`, `y: 12%–88%`) OR clean full-white official document page zoom.
- **Timing**: Smooth zoom `100% → 128%` (`1.2s easeOutExpo`), yellow highlighter `#F2E83A` (`multiply`, `0.78` opacity) sweeps left-to-right over `0.65–0.9s`.

### T10 — Cream Paper Grid Archival Pioneer Board
- **Use**: Physics history (`1981` Feynman, `1935` EPR, `1964` John Bell, `1994` Shor).
- **Layout**: `#F3F0E8` grid, bold black year top-center, B&W portrait left, key discovery/equation right.

### T11 — Vector & Satellite Global Quantum Race Map
- **Use**: US vs. China vs. EU vs. Asia funding, labs, subsea QKD links, Bangladesh preparedness (`d3-geo` + `world-atlas`).
- **Camera**: Smooth zoom-pan `1.00 → 1.48` over `2.5s` (`easeInOutCubic`).

### T12 — Clean White End-Credit & CTA Split Screen
- **Use**: Final `15–20s` split white screen (`x: 49%` vertical hairline): logo + comment prompt left, scrolling peer-reviewed citations & sources right.

### T13 — Quantum State & Classical Bit Split Board
- **Use**: `Classical Bit (0 or 1)` vs. `Qubit (α|0⟩ + β|1⟩)` or `Entanglement`.
- **Layout**: Vertical dashed divider at `x: 50%`; toggle switch icon left, Bloch sphere PNG + `JetBrains Mono` equation right.

### T14 — Cryostat Temperature Ladder Board
- **Use**: Explaining multi-stage cooling (`300 K` → `50 K` → `4 K` → `0.8 K` → `10–15 mK`).
- **Layout**: Realistic dilution refrigerator PNG cutout left (`x: 12%–44%`), vertical leader-line stage labels right (`x: 50%–90%`), dot shifting `#D9A726 → #5CC8FF`.

### T15 — Live Edge Metric Gauge Overlay (NEW — Veritasium-Inspired)
- **Use**: Pinned live alongside real lab B-roll or hardware footage to make invisible physical scales visceral (e.g., cooling from `373 K → 4 K → 15 mK`, or scaling `50 → 105 → 1,000,000 Qubits`).
- **Layout**: Right edge vertical translucent bar (`x: 89%–96%`, `y: 14%–78%`), crisp glowing fill gradient (`#F87171 → #38BDF8` for temperature, `#0078D4 → #D9A726` for scale), clean white numeric readout pill sliding vertically beside current value with Celsius/Fahrenheit or percentage subtitle.
- **Timing**: Smooth continuous interpolation matching exact spoken milestone.
- **Sound**: Soft precision telemetry tick (`-18 dB`) only at major thresholds.

### T16 — Deep-Navy Thought-Experiment Physics Canvas (NEW — Veritasium-Inspired)
- **Use**: Visualizing abstract quantum intuition cleanly without cluttered 3D sci-fi hype — path integrals, constructive vs. destructive interference, rotating phase-clock arrows, `Point A → Point B` trajectory comparisons, or shortest-time analogies.
- **Layout**:
  - Background: subtle vertical gradient `#080C1F` → `#0F1736` (zero grain).
  - Clean `2–3px` stroke trajectories (`#F5F7FF`, `#4ADE80`, `#F87171`, `#FACC15`).
  - Optional row of 3 minimalist circular **phase-clock dials** (`y: 62%–86%`) with rotating vector hands beneath the path.
  - Labels in crisp white `Inter` or `JetBrains Mono` (`v_run`, `v_swim`, `A`, `B`, ` constructive`, `destructive`).
- **Timing**: Paths draw cleanly via `stroke-dashoffset` (`0.8–1.6s easeInOutCubic`), phase hands rotate simultaneously to show alignment vs. cancellation.
- **Sound**: Soft subtle airy whoosh (`-18 dB`) + faint tonal ping on constructive peak.

### T17 — Color-Coded Acronym Pop & Minimal Expert Lower-Third (NEW — Veritasium-Inspired)
- **Use**:
  - **Acronym Pop**: Introducing critical terms over dark/scrimmed footage — centered or lower-third white uppercase `Inter`/`Oswald` letters where ONLY the initials illuminate in `#C8232C` (risk) or `#38BDF8` (tech), e.g., **`S`TORE `N`OW `D`ECRYPT `L`ATER** → smoothly collapses to **`SNDL`**.
  - **Expert Lower-Third**: Thin white light-weight text (`x: 5%`, `y: 78%–88%`), no opaque background box: Line 1 Name (`34px` semi-bold), Line 2 Role & Institution (`22px` light, `0.85` opacity), subtle soft drop shadow only.

---

## 7. Camera Presets

| Preset | Start → End Scale | Position Move | Duration | Easing | Use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `STATIC_HOLD` | `1.00 → 1.00` | None | Variable | — | Cards, deep-navy diagrams, credits |
| `KEN_BURNS_SLOW` | `1.00 → 1.06` | `0 → ±1.5%` | `4.0–6.0s` | `linear` | Lab B-roll stills, portraits |
| `EVIDENCE_ZOOM` | `1.00 → 1.28` | Toward cited line | `1.2s` | `easeOutExpo` | PDF / Tablet highlights |
| `MAP_PUSH_IN` | `1.00 → 1.48` | Regional → country | `2.5s` | `easeInOutCubic` | Global quantum race maps |
| `IMPACT_PUNCH` | `1.00 → 1.12` | None | `0.35s` | `easeOutExpo` | Shocking scaling stat |

---

## 8. Animation Presets

- **Card Rise & Fade**: `opacity: 0 → 1`, `translateY: 28px → 0`, `springCard` (`0.45s`), stagger `+0.22s`.
- **Keyword Box Wipe**: White rectangle scales X `0 → 1` (`transformOrigin: left`), text flips `#FFFFFF → #0056B3` (`0.35s`).
- **Acronym Initial Highlight**: Letters appear white (`0.3s`), initials tint `#C8232C` / `#38BDF8` (`0.35s`), non-initial letters fade out cleanly (`0.4s`) leaving tight acronym.
- **Live Gauge Slide**: Smooth `interpolate()` driven by exact spoken SRT timestamp; numeric readout updates cleanly in `tabular-nums`.
- **Highlighter Sweep**: Yellow bar (`#F2E83A`, `mixBlendMode: multiply`, `opacity: 0.78`) wipes left-to-right (`0.65–0.9s`).
- **Trajectory Path Draw**: `stroke-dashoffset` smooth reveal (`0.8–1.6s`, `easeInOutCubic`).
- **Character Idle**: Smooth entrance slide + gentle `±4px` bob (`2.5s` sine loop).

---

## 9. Transition Presets

| Transition | Duration | Frequency | Sound |
| :--- | :--- | :--- | :--- |
| Hard Cut (B-roll / Hook) | `0 frames` | ~70% of cuts | None |
| Quick Blue/Navy Wash | `0.3–0.45s` | Entering vector or physics canvas | Soft whoosh (`-18 dB`) |
| Smooth Cross-Fade | `0.4–0.6s` | Lab clip ↔ archival portrait | None |
| Ink-Splash / Clean Reveal | `0.6s` | Rare pioneer portrait intro | Subtle whoosh (`-16 dB`) |

---

## 10. Caption Rules

- **No burnt-in word-by-word captions** over documentary narration.
- On-screen text reserved strictly for headlines, boxed keywords, color-coded acronyms, live gauge numbers, minimal expert lower-thirds, math equations, chapter pills, and highlighted paper excerpts.
- Keep SRT separate for YouTube closed captions.

---

## 11. Sound Map & Music Rules

| Event | SFX Type | Level vs Voice |
| :--- | :--- | :--- |
| Card / Pill entrance | Soft clean UI pop | `-16 dB` |
| Acronym initial highlight | Crisp subtle digital blip | `-17 dB` |
| Live gauge threshold cross | Precision telemetry tick | `-18 dB` |
| Qubit state / phase alignment | Soft warm harmonic ping | `-16 dB` |
| PDF / Tablet highlighter sweep | Soft marker/paper brush | `-16 dB` |
| Map push-in / Navy transition | Low airy cinematic whoosh | `-18 dB` |
| End credits | Music swell → fade-out | `-12 dB` |

**Music Mood & BPM**
- **Mystery / Hook / Security Threat**: Minimal dark pulsing synth drone (`74–86 BPM`).
- **Conceptual / Discovery / Physics Canvas**: Clean ambient electronic arpeggio (`90–104 BPM`), curious and intellectual.
- **Silences**: `0.3–0.6s` breathing silence right before the central paradox question or major reveal.

---

## 12. Pacing & Full Video Skeleton

- **Cold-Open Hook (`00:00 – 00:50`)**: Urgent threat or personal misconception (`2.0–4.0s` avg shot length) + official proof snippet (T9/T17) → central mystery question.
- **Micro-Sting (`0–1.5s`, optional)** → straight into Chapter 1 (no sluggish 8-second intro delay).
- **Chapter 1 — The Paradox & Intuition (`00:55 – 04:00`)**: Everyday analogy on Deep-Navy Canvas (T16), Bit vs. Qubit (T13), pioneer history on Cream Grid (T10).
- **Chapter 2 — Real Hardware & Verified Science (`04:00 – 08:30`)**: Lab B-roll + Live Gauge (T15), Cryostat Ladder (T14), Hardware Cutouts (T8), Paper Proofs (T9), Error Correction reality.
- **Chapter 3 — Stakes, Global Race & Outlook (`08:30 – 12:00`)**: Global Race Map (T11), PQC security impact, realistic timeline vs. hype, sharp closing question.
- **End Credits & CTA (`Final 15–20s`)**: Split white screen (T12) with peer-reviewed citations + comment prompt.

---

## 13. Character Bible & Map Bible

### Character Bible (Flat Vector Quantum Researcher)
- Clean `1:6` corporate-editorial flat proportion, warm South Asian skin (`#C68642`–`#E0A370`), minimal dot eyes + thin brows + sleek rectangular eyeglasses, crisp white shirt or lab coat over navy (`#003B8E`) / royal blue (`#0056B3`), zero black outlines, max 1 subtle darker shadow tone, smooth slide/bob movement.

### Map Bible
- Real geographic data (`d3-geo` + `world-atlas` / Natural Earth). Flat vector (`#D2D6DA` water, `#9FA3A6` land, `#D9A726`/`#0078D4` highlighted countries) or desaturated satellite relief (`#D94312`/`#00A3E0` links with animated `stroke-dasharray`).

---

## 14. NEVER List

1. **NO burnt-in TikTok/Shorts word-by-word captions.**
2. **NO sluggish 5+ second logo intros** before delivering hook value.
3. **NO film grain, CRT scanlines, or heavy vignette** on graphic boards.
4. **NO neon pink/purple cyberpunk matrix code backgrounds.**
5. **NO opaque bulky lower-third banners** over experts or footage.
6. **NO emoji clutter** inside headlines or bullet cards.
7. **NO thick black comic outlines** around flat vector characters/icons.
8. **NO progress bar / scrub bar** across the bottom edge.
9. **NO raw unframed full-screen arXiv/PDF dumps** without framing/zoom/highlight.
10. **NO hand-drawn SVG map borders** — always use real geographic data.
11. **NO loud sci-fi laser/boom SFX** competing over voiceover.
12. **NO hype-driven misleading qubit comparisons** (always distinguish physical vs. logical qubits).

---

## 15. Claude Workflow (Exact Mandatory Rules)

a) Priority: reference frames > this file > any other skill, template or default habit. Do not add grain, gradients, badges, cards or effects that the reference does not have.
b) If reference frames or assets are missing, ask for them before building.
c) Never draw characters or detailed illustrations with SVG, CSS or shapes. Use the image assets and only animate them.
d) For maps use real geographic data (d3-geo with world-atlas / Natural Earth, or a supplied map image). Never draw borders by hand.
e) Make a scene plan from the SRT: time | line | template | assets | camera | transition | sound.
f) STYLE TEST FIRST: render 3 still frames, place each beside the closest reference frame, list every difference (character, color, layout, type, spacing), fix, repeat. Show me the comparison and wait for my approval before rendering the full video.
g) Render, inspect frames from every scene, fix, re-render. Check sync against the SRT.

---

## 16. Final Checklist & Match Score Rubric

Score each category `1–10`. Fix or honestly report anything below `8`:

- [ ] **Hook & Retention (`_/10`)**: High-stakes/paradox opening inside `0–5s`, micro-sting or direct cut.
- [ ] **Visual Mode Discipline (`_/10`)**: Clean separation of Blue Vector, Cream Paper, Jet-Black Grid, and Deep-Navy Canvas — zero neon clutter.
- [ ] **Character & Icon Consistency (`_/10`)**: 1:6 flat vector researcher, zero outlines, clean background keying.
- [ ] **Physics Diagrams & Live Gauge (`_/10`)**: Crisp trajectory paths, phase dials, and smooth live edge gauge synced to spoken values.
- [ ] **Evidence & Typography (`_/10`)**: Highlighted PDF/tablet proofs, minimal hairline lower-thirds, color-coded acronyms, `JetBrains Mono` math.
- [ ] **Scientific Accuracy (`_/10`)**: Physical vs. logical qubits, error rates, and timelines faithfully represented.
- [ ] **Sound & Sync (`_/10`)**: Voice `-1 to -3 dB`, music `-20 to -24 dB`, subtle SFX `-14 to -18 dB`, frame-accurate SRT alignment.
- [ ] **Originality Check**: 100% original brand, logo, script, narrator, characters, and verified primary sources.
