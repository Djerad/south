import sharp from "sharp";
import { readdirSync, writeFileSync } from "fs";
import path from "path";

const dirs = ["cars", "parts", "cosmetics", "banners"];
const root = path.join(process.cwd(), "public", "images");
const out = {};

for (const dir of dirs) {
  const full = path.join(root, dir);
  let files = [];
  try {
    files = readdirSync(full);
  } catch {
    continue;
  }
  for (const file of files) {
    const filePath = path.join(full, file);
    const buf = await sharp(filePath).resize(16).jpeg({ quality: 40 }).toBuffer();
    const key = `/images/${dir}/${file}`;
    out[key] = `data:image/jpeg;base64,${buf.toString("base64")}`;
    console.log("done", key);
  }
}

writeFileSync(
  path.join(process.cwd(), "src", "data", "blur-placeholders.json"),
  JSON.stringify(out, null, 0)
);
console.log("wrote", Object.keys(out).length, "placeholders");
