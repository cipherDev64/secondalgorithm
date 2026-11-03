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
    // Clamp near-black noise to fully transparent and near-white to opaque.
    const v = data[i * info.channels];
    px[i * 4 + 3] = v < 48 ? 0 : v > 208 ? 255 : Math.round(((v - 48) / 160) * 255);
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

// Open Graph card: the logo on the warm white base with the name and tagline.
const mark = await sharp(`${dir}/mark-ink.png`).resize({ height: 300 }).toBuffer();
const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#FFFCF7"/>
  <rect x="0" y="590" width="1200" height="40" fill="#FF5A36"/>
  <text x="470" y="270" font-family="Georgia, serif" font-size="68" fill="#111111">Second Algorithm</text>
  <text x="470" y="345" font-family="Georgia, serif" font-style="italic" font-size="38" fill="#111111">Taste on the surface. Logic underneath.</text>
  <text x="470" y="410" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="4" fill="#46413b">CREATIVE TECHNOLOGY STUDIO · BENGALURU</text>
</svg>`);
await sharp(card).composite([{ input: mark, left: 110, top: 150 }]).png().toFile("public/og.png");
console.log("og image written");
