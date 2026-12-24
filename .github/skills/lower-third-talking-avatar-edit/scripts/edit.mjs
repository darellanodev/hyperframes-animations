import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const textArgIndex = args.indexOf("--text");
const inlineTextArg = args.find((arg) => arg.startsWith("--text="));

let text;
if (inlineTextArg) {
  text = inlineTextArg.slice("--text=".length);
} else if (textArgIndex >= 0) {
  text = args.slice(textArgIndex + 1).join(" ");
}

if (!text) {
  console.error('Usage: node scripts/edit.mjs --text "Text with *highlighted* spans"');
  process.exit(1);
}

const compositionPath = path.resolve(
  "animations/lower_third_slide_talking_avatar/index.html"
);
const html = readFileSync(compositionPath, "utf8");

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

let output = "";
let normal = "";
let isHighlight = false;
let highlightCount = 0;

const flushNormal = () => {
  if (normal) {
    output += escapeHtml(normal);
    normal = "";
  }
};

for (let i = 0; i < text.length; i += 1) {
  if (text[i] === "*") {
    isHighlight = !isHighlight;
    if (isHighlight) flushNormal();
    continue;
  }

  if (isHighlight) {
    const closeIndex = text.indexOf("*", i);
    if (closeIndex === -1) throw new Error("Unmatched highlight marker.");
    const content = text.slice(i, closeIndex);
    highlightCount += 1;
    output += `<em data-hf-id="hf-highlight-${highlightCount}">${escapeHtml(content)}</em>`;
    i = closeIndex;
    isHighlight = false;
  } else {
    normal += text[i];
  }
}
flushNormal();

if (isHighlight) {
  throw new Error("Unmatched highlight marker.");
}

const textPattern =
  /(<p\s+[^>]*\bid="text"[^>]*>)[\s\S]*?(<\/p>)/;
if (!textPattern.test(html)) {
  throw new Error('Could not find <p id="text"> in the composition.');
}

let updated = html.replace(
  textPattern,
  (_match, opening, closing) => `${opening}${output}${closing}`
);

const durationMatch = updated.match(
  /data-composition-id="[^"]+"[^>]*data-duration="([\d.]+)"/
);
if (!durationMatch) {
  throw new Error("Could not find the root composition duration.");
}
const compositionDuration = Number(durationMatch[1]);

const audioPattern =
  /(?:    <audio id="woodpecker-\d+"[^>]*><\/audio>\n)+/;
if (!audioPattern.test(updated)) {
  throw new Error("Could not find woodpecker audio clips.");
}

const sourceDuration = 1.669;
const firstStart = 0.7;
const clips = [];
for (let index = 0, start = firstStart; start < compositionDuration; index += 1, start = firstStart + index * sourceDuration) {
  const duration = Math.min(sourceDuration, compositionDuration - start);
  if (duration <= 0) break;
  const clipNumber = index + 1;
  clips.push(
    `    <audio id="woodpecker-${clipNumber}" class="clip" src="assets/woodpecker.mp3" data-start="${Number(start.toFixed(3))}" data-duration="${Number(duration.toFixed(3))}" data-track-index="${10 + index}" data-volume="1"></audio>`
  );
}

updated = updated.replace(audioPattern, `${clips.join("\n")}\n`);
writeFileSync(compositionPath, updated);

const characterCount = text
  .replaceAll("*", "")
  .replace(/\s+/g, " ")
  .length;
const step = Math.min(0.055, 5.5 / characterCount);
const typeEnd = 0.7 + characterCount * step;

console.log(`Updated ${compositionPath}`);
console.log(`Characters: ${characterCount}`);
console.log(`Step: ${step}`);
console.log(`Calculated typeEnd: ${typeEnd.toFixed(3)}s`);
