// The editorial photos are stored as lossless Base64 copies of the final WebPs.
// Keep them out of client bundles and serve standard static files from public/.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const source = "scripts/threads-images";
const files = readdirSync(source, { recursive: true }).filter(p => p.endsWith(".webp.b64"));
if (files.length !== 53) throw new Error("Incomplete Threads image set");
for (const file of files) {
  const image = Buffer.from(readFileSync(join(source, file), "ascii"), "base64");
  if (image.toString("ascii", 0, 4) !== "RIFF" || image.toString("ascii", 8, 12) !== "WEBP" ||
      image.readUInt32LE(4) + 8 !== image.length) {
    throw new Error("Invalid WebP image " + file);
  }
  // Keep earlier links working while giving the new photos fresh cache keys.
  const parts = file.slice(0, -4).split(/[\\/]/);
  const legacy = join("public", ...parts);
  parts.splice(parts[0] === "_img" ? 1 : 0, 0, "editorial");
  for (const dest of [legacy, join("public", ...parts)]) {
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, image);
  }
}
