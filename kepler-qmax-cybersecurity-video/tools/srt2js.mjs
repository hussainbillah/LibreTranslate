// Converts the supplied ElevenLabs SRT (the master timeline) into src/cues.js
// and src/timing.js. The SRT is never edited.
import { readFileSync, writeFileSync } from "node:fs";
const ROOT = new URL("..", import.meta.url).pathname;
const srt = readFileSync(ROOT + "assets/subtitles/Kepler_QMax_Bengali.srt", "utf8").replace(/\r/g, "");
const ts = (s) => { const [h, m, r] = s.split(":"); const [sec, ms] = r.split(","); return +h * 3600 + +m * 60 + +sec + +ms / 1000; };
const cues = srt.trim().split(/\n\n+/).map((b) => { const l = b.split("\n"); const [a, z] = l[1].split(" --> "); return { s: ts(a), e: ts(z), text: l.slice(2).join(" ") }; });
const AUDIO = 300.2775; // ffprobe of assets/audio/voiceover_bn.mp3
const SCENES = [[0, 27.0], [27.0, 56.2], [56.2, 71.0], [71.0, 111.4], [111.4, 139.4], [139.4, 167.2], [167.2, 199.2], [199.2, 212.2], [212.2, 235.0], [235.0, 255.6], [255.6, 273.2], [273.2, AUDIO]];
writeFileSync(ROOT + "src/cues.js", "window.CUES = " + JSON.stringify(cues) + ";\n");
writeFileSync(ROOT + "src/timing.js", "window.TIMING = " + JSON.stringify({ source: "voice", duration: AUDIO, scenes: SCENES }) + ";\n");
console.log(cues.length, "cues; last ends", cues.at(-1).e, "; audio", AUDIO);
