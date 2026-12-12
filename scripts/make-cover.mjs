#!/usr/bin/env node
// Cover-Pipeline „Der kultivierte Mann" (Bauhaus / ital. Futurismus).
// Usage: node scripts/make-cover.mjs <slug> <symbol> "<LABEL>"
// Output: public/images/covers/<slug>.svg (Bearbeitung) + <slug>.png (1600x900, via sharp, für FeaturedImage/CMS)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [slug, symbol, label] = process.argv.slice(2);

if (!slug || !symbol) {
	console.error("Usage: node scripts/make-cover.mjs <slug> <symbol> \"<LABEL>\"");
	console.error("Symbols: see scripts/covers/symbols.json");
	process.exit(1);
}

const symbols = JSON.parse(readFileSync(join(root, "scripts/covers/symbols.json"), "utf8"));
if (!symbols[symbol]) {
	console.error(`Unknown symbol "${symbol}". Available: ${Object.keys(symbols).join(", ")}`);
	process.exit(1);
}

const tpl = readFileSync(join(root, "public/images/cover-template.svg"), "utf8");
const svg = tpl
	.replace("{{SYMBOL}}", symbols[symbol])
	.replace("{{LABEL}}", (label ?? slug).toUpperCase());

const outDir = join(root, "public/images/covers");
mkdirSync(outDir, { recursive: true });
const svgPath = join(outDir, `${slug}.svg`);
writeFileSync(svgPath, svg);

const pngPath = join(outDir, `${slug}.png`);
try {
	const sharp = (await import("sharp")).default;
	await sharp(Buffer.from(svg), { density: 144 }).resize(1600, 900).png().toFile(pngPath);
	console.log("OK  " + svgPath);
	console.log("OK  " + pngPath);
} catch (e) {
	console.log("OK (svg only, sharp failed: " + e.message + ")  " + svgPath);
}
console.log("FeaturedImage: https://raw.githubusercontent.com/harad94/mein-blog/main/public/images/covers/" + slug + ".png");
