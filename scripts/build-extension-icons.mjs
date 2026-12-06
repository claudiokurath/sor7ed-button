// Resize the exact O exported from brand/sor7ed-master.svg.
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
const mark = await readFile(new URL('../brand/sor7ed-icon.png', import.meta.url));
const directory = new URL('../extension/icons/', import.meta.url);
await mkdir(directory, { recursive: true });
for (const size of [16, 32, 48, 128]) {
  await writeFile(new URL(`scribble-${size}.png`, directory), await sharp(mark).resize(size).png().toBuffer());
}
console.log('Exported the supplied O at 16, 32, 48 and 128px.');
