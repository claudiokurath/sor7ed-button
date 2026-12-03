import Shell from "../../_consumer/Shell";
import { ButtonMaker } from "../../_button/ButtonMaker";

export const metadata = {
  title: "Make your own Button | SOR7ED",
  description: "Pick a style, your colours and your words. The scribble still turns into a tick.",
};

export default function MakeButtonPage() {
  return (
    <Shell>
      <section style={{ maxWidth: 1120, margin: "48px auto 96px", padding: "0 24px" }}>
        <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#B07A00", margin: 0 }}>
          The Button · make it yours
        </p>
        <h1 style={{ fontFamily: "SOR7EDAnton, Anton, Impact, sans-serif", fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(44px, 7vw, 88px)", lineHeight: 0.95, margin: "12px 0 16px" }}>
          What would your readers tap<span style={{ color: "#363636" }}>?</span>
        </h1>
        <p style={{ fontSize: 19, lineHeight: 1.5, color: "#555", maxWidth: 640, margin: "0 0 40px" }}>
          Pick a style, your colours and your words. Whatever you choose, the scribble still winds itself into a tick when the save lands.
        </p>
        <ButtonMaker />
      </section>
    </Shell>
  );
}
