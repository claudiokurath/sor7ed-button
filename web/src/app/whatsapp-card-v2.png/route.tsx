import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const runtime = 'nodejs';
export const dynamic = 'force-static';

/** Public brand artwork only; never renders saved URLs or account data. */
export async function GET() {
  const mark = await readFile(join(process.cwd(), 'public/static/sor7ed-logo-white.png'));
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#000000' }}>
      <img src={`data:image/png;base64,${mark.toString('base64')}`} alt="" width={920} height={216} />
    </div>,
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400' } },
  );
}
