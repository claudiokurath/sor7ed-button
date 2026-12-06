// Exact raster exports of the owner's supplied SVG; no fonts or paths are redrawn.
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const source = await readFile(new URL('brand/sor7ed-master.svg', root));
const rendered = await sharp(source).resize(1920).png().toBuffer();
// Bounds measured on the supplied 1920 x 1080 artwork, including a small black margin.
const wordmark = await sharp(rendered).extract({ left: 234, top: 371, width: 1453, height: 335 })
  .resize(1832, 430, { fit: 'contain', background: '#000' }).png({ compressionLevel: 9 }).toBuffer();
const iconSource = await readFile(new URL('brand/sor7ed-icon-master.svg', root));
const icon = await sharp(iconSource).resize(1024).png({ compressionLevel: 9 }).toBuffer();

async function save(path, data) {
  const url = new URL(path, root);
  await mkdir(new URL('.', url), { recursive: true });
  await writeFile(url, data);
}
for (const path of ['brand/sor7ed-wordmark.png', 'web/public/static/sor7ed-logo-white.png',
  'planet/public/images/sor7ed-logo-white.png', 'mobile/assets/images/sor7ed-logo-white.png']) {
  await save(path, wordmark);
}
// Only the inner O is displaced. The full wordmark and outer yellow disc stay fixed.
const animatedWordmark = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1832" height="430" viewBox="0 0 1832 430"><style>@media(prefers-reduced-motion:reduce){.scribble-motion{display:none}}</style><defs><image id="wordmark" width="1832" height="430" xlink:href="data:image/png;base64,${wordmark.toString('base64')}"/><clipPath id="inner-o"><ellipse cx="481" cy="215" rx="184" ry="186"/></clipPath><filter id="turbulence" x="270" y="0" width="430" height="430" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="7" result="noise"><animate attributeName="baseFrequency" values=".018;.024;.018" dur="7s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter></defs><use xlink:href="#wordmark"/><g class="scribble-motion" clip-path="url(#inner-o)"><use xlink:href="#wordmark" filter="url(#turbulence)"/></g></svg>`;
await save('web/public/static/sor7ed-logo-animated.svg', animatedWordmark);
await save('planet/public/images/sor7ed-logo-animated.svg', animatedWordmark);
await save('brand/sor7ed-icon.png', icon);
await save('mobile/assets/images/icon.png', icon);
await save('web/src/app/icon.png', await sharp(icon).resize(512).png().toBuffer());
await save('web/src/app/apple-icon.png', await sharp(icon).resize(180).png().toBuffer());
await save('planet/app/icon.png', await sharp(icon).resize(512).png().toBuffer());
await save('planet/app/apple-icon.png', await sharp(icon).resize(180).png().toBuffer());
for (const size of [180, 192, 512]) {
  const inset = Math.round(size * .8);
  const badge = await sharp(icon).resize(inset).png().toBuffer();
  await save(`planet/public/app-icons/sor7ed-${size}.png`, await sharp({ create: { width: size, height: size, channels: 3, background: '#000' } })
    .composite([{ input: badge, gravity: 'center' }]).png().toBuffer());
}
// ICO container with a PNG entry, supported by modern browsers.
const favicon = await sharp(icon).resize(32).png().toBuffer();
const ico = Buffer.alloc(22);
ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4);
ico[6] = ico[7] = 32; ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12);
ico.writeUInt32LE(favicon.length, 14); ico.writeUInt32LE(22, 18);
await save('planet/app/favicon.ico', Buffer.concat([ico, favicon]));
await save('web/src/app/favicon.ico', Buffer.concat([ico, favicon]));
for (const size of [16, 32, 48, 128]) {
  await save(`extension/icons/scribble-${size}.png`, await sharp(icon).resize(size).png().toBuffer());
}
// Keep the WhatsApp fallback self-contained for serverless file tracing.
const card = await sharp(source).resize(1200, 630, { fit: 'contain', background: '#000' }).png().toBuffer();
await save('web/public/static/sor7ed-card-fallback.png', card);
await save('planet/public/images/sor7ed-icon.png', icon);
const cardSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><image href="data:image/png;base64,${card.toString('base64')}" width="1200" height="630"/></svg>`;
await save('core/src/whatsapp/brand-mark.ts', `// Generated from brand/sor7ed-master.svg by scripts/build-brand-assets.mjs.\nexport const CARD_BRAND_MARK = ${JSON.stringify(cardSvg)};\n`);
// Monochrome tangle masks retain the widget's configurable colours and accepted-state animation.
const { data, info } = await sharp(icon).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const rgba = Buffer.alloc(info.width * info.height * 4);
for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
  const i = (y * info.width + x), s = i * 3, d = i * 4;
  const radius = Math.hypot((x - info.width / 2) / info.width, (y - info.height / 2) / info.height);
  rgba[d] = rgba[d + 1] = rgba[d + 2] = 255;
  rgba[d + 3] = radius < .39 ? 255 - Math.max(data[s], data[s + 1], data[s + 2]) : 0;
}
const mask = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
await save('web/public/static/tangle.png', mask);
await save('web/public/static/tangle-white.png', mask);
await save('planet/public/images/tangle-white.png', mask);
await save('planet/public/images/sorted-button/tangle.png', mask);
await save('web/public/static/sor7ed-icon.png', icon);
console.log('Exported the supplied wordmark and O icon for web, Planet, mobile, extensions and WhatsApp cards.');
