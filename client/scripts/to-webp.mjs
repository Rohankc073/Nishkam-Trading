import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = path.join(ROOT, "public");
const BACKUP = path.join(ROOT, "_originals");
const SCAN = [path.join(ROOT, "src"), path.join(ROOT, "index.html")];

const MAX_W = 2000; // wide enough for a full-screen hero
const QUALITY = 80; // visually lossless for photos
const IMG = /\.(png|jpe?g)$/i;
const SKIP = /^(favicon|apple-touch|android-chrome|og-)/i; // keep these as-is

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

const files = (await walk(PUBLIC)).filter(
  (f) => IMG.test(f) && !SKIP.test(path.basename(f)),
);

const map = [];
const used = new Set();
let before = 0;
let after = 0;

for (const file of files) {
  const rel = path.relative(PUBLIC, file);
  const dir = path.dirname(rel);
  const base = path.basename(rel, path.extname(rel));

  // award-5.JPG and award-5.jpeg would both become award-5.webp — keep them apart
  let name = `${base}.webp`;
  if (used.has(path.join(dir, name).toLowerCase())) {
    name = `${base}-${path.extname(rel).slice(1).toLowerCase()}.webp`;
  }
  used.add(path.join(dir, name).toLowerCase());

  const outFile = path.join(PUBLIC, dir, name);
  const { size: oldSize } = await fs.stat(file);

  await sharp(file)
    .rotate() // respect phone-camera orientation
    .resize({ width: MAX_W, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(outFile);

  const { size: newSize } = await fs.stat(outFile);
  before += oldSize;
  after += newSize;

  // move the original out of public/ so it isn't shipped in the build
  const backupFile = path.join(BACKUP, rel);
  await fs.mkdir(path.dirname(backupFile), { recursive: true });
  await fs.rename(file, backupFile);

  const toUrl = (p) => "/" + p.split(path.sep).join("/");
  map.push([toUrl(rel), toUrl(path.join(dir, name))]);
  console.log(
    `${rel.padEnd(34)} ${kb(oldSize).padStart(9)} → ${kb(newSize).padStart(8)}`,
  );
}

// rewrite every reference in src/ and index.html
map.sort((a, b) => b[0].length - a[0].length);
const codeFiles = [];
for (const p of SCAN) {
  const st = await fs.stat(p).catch(() => null);
  if (!st) continue;
  if (st.isDirectory()) codeFiles.push(...(await walk(p)));
  else codeFiles.push(p);
}

let edited = 0;
for (const f of codeFiles.filter((f) => /\.(jsx?|tsx?|css|html)$/.test(f))) {
  const src = await fs.readFile(f, "utf8");
  let out = src;
  for (const [from, to] of map) out = out.split(from).join(to);
  if (out !== src) {
    await fs.writeFile(f, out);
    edited++;
    console.log(`updated  ${path.relative(ROOT, f)}`);
  }
}

console.log(`\n${map.length} images: ${kb(before)} → ${kb(after)}`);
console.log(
  `${edited} code files updated. Originals are in client/_originals/`,
);
