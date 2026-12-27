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

await tinted("#FFFCF7", `${dir}/mark-light.png`);
await tinted("#141414", `${dir}/mark-dark.png`);
await sharp(input).resize(512, 512).png().toFile("app/icon.png");
await sharp(input).resize(180, 180).png().toFile("app/apple-icon.png");
console.log("logo assets written from", input);

// Open Graph card: the dark mark on warm white with the name and tagline, and a vermilion foot.
const mark = await sharp(`${dir}/mark-dark.png`).resize({ height: 280 }).toBuffer();
const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#FAF8F4"/>
  <rect x="60" y="60" width="1080" height="470" rx="44" fill="#FFFFFF"/>
  <path d="M120 528h70l-70 56z" fill="#FFFFFF"/>
  <rect x="0" y="600" width="1200" height="30" fill="#FF5A36"/>
  <text x="470" y="280" font-family="Helvetica, Arial, sans-serif" font-size="70" font-weight="700" letter-spacing="-2" fill="#141414">Second Algorithm</text>
  <text x="472" y="345" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#57534C">Design you&#8217;ll notice. Systems you won&#8217;t.</text>
</svg>`);
await sharp(card).composite([{ input: mark, left: 125, top: 155 }]).png().toFile("public/og.png");
console.log("og image written");
