import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const publicDir = path.join(root, "public");

const sourceSvgPath = path.join(publicDir, "brand-icon.svg");
const sourceSvg = await fs.readFile(sourceSvgPath);

function out(p) {
  return path.join(publicDir, p);
}

async function writePngFromSvg({ size, file, fit = "contain", padding = 0, background }) {
  let pipeline = sharp(sourceSvg, { density: 288 });

  if (padding > 0) {
    const inner = Math.round(size * (1 - padding * 2));
    pipeline = pipeline.resize(inner, inner, { fit: "contain" });
    const padPx = Math.round(size * padding);
    pipeline = pipeline.extend({
      top: padPx,
      bottom: padPx,
      left: padPx,
      right: padPx,
      background,
    });
  } else {
    pipeline = pipeline.resize(size, size, { fit });
  }

  await pipeline.png({ compressionLevel: 9 }).toFile(out(file));
}

// Standard icons (any)
await writePngFromSvg({ size: 192, file: "icon-192.png", fit: "cover" });
await writePngFromSvg({ size: 512, file: "icon-512.png", fit: "cover" });

// Maskable icons need safe padding
await writePngFromSvg({
  size: 192,
  file: "icon-192-maskable.png",
  padding: 0.18,
  background: { r: 11, g: 18, b: 32, alpha: 1 }, // #0B1220
});
await writePngFromSvg({
  size: 512,
  file: "icon-512-maskable.png",
  padding: 0.18,
  background: { r: 11, g: 18, b: 32, alpha: 1 }, // #0B1220
});

// Apple touch icon (recommended 180x180)
await writePngFromSvg({ size: 180, file: "apple-touch-icon.png", fit: "cover" });

console.log("Generated PWA icons into /public");

