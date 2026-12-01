// Fails the build when a colour outside the Berry Cream palette appears in source CSS/Astro files,
// or when a visible [PLACEHOLDER] leaks into a page while launchMode is "live".
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const ALLOWED = new Set([
  "#fcf1d0", "#ffc6c6", "#4e342e", "#2a1c18", "#9c4f55", "#6d4c41", // core
  "#fff9ea", "#f3e2b8", "#ffe3e3",                                   // tints
]);
const EXT = new Set([".astro", ".css", ".svg"]);

function walk(dir, exts = EXT, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, exts, out);
    else if (exts.has(extname(p))) out.push(p);
  }
  return out;
}

const problems = [];
for (const file of [...walk("src"), ...walk("public")]) {
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)) {
    let hex = m[0].toLowerCase();
    if (hex.length === 4) hex = "#" + [...hex.slice(1)].map((c) => c + c).join("");
    if (!ALLOWED.has(hex)) problems.push(`${file}: off-palette colour ${m[0]}`);
  }
}

const site = JSON.parse(readFileSync("src/content/site.json", "utf8"));
if (site.launchMode === "live") {
  try {
    for (const file of walk("dist", new Set([".html"]))) {
      if (readFileSync(file, "utf8").includes("[PLACEHOLDER")) problems.push(`${file}: [PLACEHOLDER] visible in live mode`);
    }
  } catch { /* no dist yet */ }
}

if (problems.length) {
  console.error("✖ Brand check failed:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log("✔ Brand check passed (palette only).");
