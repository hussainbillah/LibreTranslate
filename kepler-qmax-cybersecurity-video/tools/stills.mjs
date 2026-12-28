// node tools/stills.mjs 11,104,297 [outdir]  -> PNG frames for review
import { createRequire } from "node:module"; import { execSync } from "node:child_process"; import { mkdirSync } from "node:fs"; import { join } from "node:path";
const require = createRequire(import.meta.url); let pw; try { pw = require("playwright"); } catch { pw = require(join(execSync("npm root -g").toString().trim(), "playwright")); }
const ROOT = new URL("..", import.meta.url).pathname, out = process.argv[3] || join(ROOT, "output/stills"); mkdirSync(out, { recursive: true });
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
await p.goto("file://" + join(ROOT, "src/index.html")); await p.evaluate(() => window.ready);
for (const t of process.argv[2].split(",").map(Number)) { await p.evaluate((x) => window.renderAt(x), t); const f = join(out, `t${t.toFixed(1).padStart(6, "0")}.png`); await p.screenshot({ path: f }); console.log(f); }
if (errs.length) console.log("ERRORS:", errs); await b.close();
