import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "SOR7ED — your links, tools and member hub.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/static/sor7ed-logo-white.png"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#080808", color: "white", padding: "64px 72px", fontFamily: "sans-serif" }}>
      <img src={`data:image/png;base64,${logo.toString("base64")}`} alt="SOR7ED" width={300} height={70} />
      <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
        <span>Keep what helps.</span>
        <span style={{ color: "#ffba2e", marginTop: 12 }}>Come back to it.</span>
      </div>
      <div style={{ display: "flex", fontSize: 25, color: "#bdbdbd" }}>Links · Tools and guidebooks · Your account · sor7ed.com</div>
    </div>,
    size,
  );
}
