// Derives recoloured, transparent logo variants and icons from the uploaded file in public/logo.
import sharp from "sharp";
import { readdirSync } from "node:fs";

const dir = "public/logo";
const src = readdirSync(dir).find((f) => /^logo\.(webp|png|jpe?g|svg|avif)$/i.test(f));
if (!src) throw new Error("No logo found in public/logo");
const input = `${dir}/${src}`;

const { data, info } = await sharp(input).greyscale().raw().toBuffer({ resolveWithObject: true });

async function tinted(hex, out) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const px = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    px[i * 4] = r;
    px[i * 4 + 1] = g;
    px[i * 4 + 2] = b;
    px[i * 4 + 3] = data[i * info.channels];
  }
  await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 10 })
    .png()
    .toFile(out);
}

await tinted("#111111", `${dir}/mark-ink.png`);
await tinted("#FFFCF7", `${dir}/mark-light.png`);
await sharp(input).resize(512, 512).png().toFile("app/icon.png");
await sharp(input).resize(180, 180).png().toFile("app/apple-icon.png");
console.log("logo assets written from", input);
