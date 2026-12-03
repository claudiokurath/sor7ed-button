"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import s from "./button-maker.module.css";

// Lets a publisher build their own version of the Button and copy the embed.
// The preview is the real /widget.js running in demo mode inside an iframe,
// so what they see here is exactly what lands on their site. Every option
// maps 1:1 to a data-* attribute documented in docs/button-styles.md.

const WEB_BASE = process.env.NEXT_PUBLIC_WEB_BASE_URL ?? "https://sor7ed.com";

type Style = "pill" | "outline" | "mark";
type Size = "sm" | "md" | "lg";
type Shape = "round" | "square";

type Look = {
  style: Style; size: Size; shape: Shape;
  label: string; sub: string;
  bg: string; text: string; color: string; tick: string;
  page: string;
};

// Widget defaults: attributes equal to these are left out of the snippet.
const DEFAULTS = { style: "pill", size: "md", shape: "round", label: "Keep in WhatsApp", color: "#FFBA2E", bg: "#0A0A0A", text: "#FFFFFF", tick: "#0A0A0A" };

const PRESETS: { name: string; look: Partial<Look> }[] = [
  { name: "Black", look: { style: "pill", bg: "#0A0A0A", text: "#FFFFFF", color: "#FFBA2E", tick: "#0A0A0A", page: "#F4F1EA" } },
  { name: "Yellow", look: { style: "pill", bg: "#FFBA2E", text: "#0A0A0A", color: "#0A0A0A", tick: "#FFBA2E", page: "#FFFFFF" } },
  { name: "White", look: { style: "pill", bg: "#FFFFFF", text: "#0A0A0A", color: "#FFBA2E", tick: "#0A0A0A", page: "#E9E6DF" } },
  { name: "Dark site", look: { style: "outline", text: "#FFFFFF", color: "#FFBA2E", tick: "#0A0A0A", page: "#0A0A0A" } },
  { name: "Quiet", look: { style: "mark", color: "#FFBA2E", page: "#FFFFFF" } },
];

const START: Look = { style: "pill", size: "md", shape: "round", label: "Save it", sub: "to WhatsApp", bg: "#0A0A0A", text: "#FFFFFF", color: "#FFBA2E", tick: "#0A0A0A", page: "#F4F1EA" };

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function attrs(look: Look): [string, string][] {
  const out: [string, string][] = [];
  const add = (k: string, v: string, d?: string) => { if (v !== d) out.push([k, v]); };
  add("data-style", look.style, DEFAULTS.style);
  add("data-size", look.size, DEFAULTS.size);
  add("data-shape", look.shape, DEFAULTS.shape);
  add("data-label", look.label.trim() || DEFAULTS.label, DEFAULTS.label);
  if (look.style !== "mark") {
    if (look.sub.trim()) out.push(["data-sub", look.sub.trim()]);
    if (look.style === "pill") add("data-bg", look.bg, DEFAULTS.bg);
    add("data-text", look.text, look.style === "pill" ? DEFAULTS.text : undefined);
    add("data-tick", look.tick, DEFAULTS.tick);
  }
  add("data-color", look.color, DEFAULTS.color);
  return out;
}

export function ButtonMaker({ apiKey, initialLabel }: { apiKey?: string | undefined; initialLabel?: string | undefined }) {
  const [look, setLook] = useState<Look>(() => (initialLabel ? { ...START, label: initialLabel, sub: "" } : START));
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState<string | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const set = (patch: Partial<Look>) => setLook(l => ({ ...l, ...patch }));

  useEffect(() => { setOrigin(window.location.origin); }, []);

  const list = useMemo(() => attrs(look), [look]);
  const snippet = [
    "<!-- 1. Where the button should appear -->",
    "<div data-sor7ed></div>",
    "",
    "<!-- 2. Once per page, before </body> -->",
    `<script src="${WEB_BASE}/widget.js"`,
    `  data-api-key="${esc(apiKey ?? "YOUR_API_KEY")}"`,
    ...list.map(([k, v]) => `  ${k}="${esc(v)}"`),
    "  async></script>",
  ].join("\n");

  const srcDoc = origin
    ? `<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:${esc(look.page)};color:${look.page === "#0A0A0A" ? "#fff" : "#111"}"><div data-sor7ed data-title="The case for reading things twice"></div><script src="${origin}/widget.js" data-demo="true" ${list.map(([k, v]) => `${k}="${esc(v)}"`).join(" ")}></script></body></html>`
    : "";

  // Plays the save animation inside the preview without opening the demo
  // popup: same timings and custom properties as widget.js.
  function playTick() {
    const doc = frame.current?.contentDocument;
    const root = doc?.querySelector<HTMLElement>(".s7-widget");
    if (!doc || !root) return;
    const lead = root.querySelector<HTMLElement>("[data-s7-lead]");
    const trail = root.querySelector<HTMLElement>("[data-s7-trail]");
    const rest = [lead?.textContent ?? "", trail?.textContent ?? ""] as const;
    const ease = (p: number) => 1 - Math.pow(1 - p, 3.2);
    const paint = (v: number) => {
      root.style.setProperty("--s7-t", v.toFixed(3));
      root.style.setProperty("--s7-td", Math.max(0, Math.min(1, (v - 0.55) / 0.45)).toFixed(3));
    };
    const run = (to: number, from: number, ms: number, done?: () => void) => {
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / ms);
        paint(from + (to - from) * ease(p));
        if (p < 1) requestAnimationFrame(step); else done?.();
      };
      requestAnimationFrame(step);
    };
    if (lead) lead.textContent = "sent. SOR7ED.";
    if (trail) trail.textContent = "";
    root.setAttribute("data-status", "accepted");
    run(1, 0, 900, () => setTimeout(() => run(0, 1, 420, () => {
      if (lead) lead.textContent = rest[0];
      if (trail) trail.textContent = rest[1];
      root.setAttribute("data-status", "idle");
    }), 1600));
  }

  async function copy() {
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const pills = look.style !== "mark";

  return (
    <div className={s.maker}>
      <div className={s.controls}>
        <Field label="Start from">
          <div className={s.chips}>
            {PRESETS.map(p => (
              <button key={p.name} type="button" className={s.chip} onClick={() => set(p.look)}>
                <span className={s.swatch} style={{ background: p.look.style === "outline" ? "#0A0A0A" : p.look.bg ?? "#fff", borderColor: p.look.color }} />{p.name}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Style">
          <Segmented value={look.style} options={[["pill", "Pill"], ["outline", "Outline"], ["mark", "Just the mark"]]} onChange={v => set({ style: v })} />
        </Field>
        <div className={s.row}>
          <Field label="Size"><Segmented value={look.size} options={[["sm", "S"], ["md", "M"], ["lg", "L"]]} onChange={v => set({ size: v })} /></Field>
          {pills && <Field label="Corners"><Segmented value={look.shape} options={[["round", "Round"], ["square", "Square"]]} onChange={v => set({ shape: v })} /></Field>}
        </div>

        <div className={s.row}>
          <Field label="Button text"><input aria-label="Button text" className={s.input} value={look.label} maxLength={28} onChange={e => set({ label: e.target.value })} /></Field>
          {pills && <Field label="Small print"><input aria-label="Small print" className={s.input} value={look.sub} maxLength={24} placeholder="optional" onChange={e => set({ sub: e.target.value })} /></Field>}
        </div>

        <Field label="Colours">
          <div className={s.colours}>
            {look.style === "pill" && <Colour label="Button" value={look.bg} onChange={v => set({ bg: v })} />}
            {pills && <Colour label="Text" value={look.text} onChange={v => set({ text: v })} />}
            <Colour label={pills ? "Circle" : "Tick"} value={look.color} onChange={v => set({ color: v })} />
            {pills && <Colour label="Scribble + tick" value={look.tick} onChange={v => set({ tick: v })} />}
            <Colour label="Your page" value={look.page} onChange={v => set({ page: v })} />
          </div>
        </Field>
      </div>

      <div className={s.side}>
        <div className={s.preview}>
          {srcDoc && <iframe ref={frame} title="Button preview" srcDoc={srcDoc} className={s.frame} />}
          <button type="button" className={s.play} onClick={playTick}>▶ See the tick</button>
        </div>
        <p className={s.hint}>Live preview of the real Button. Tap it to try the whole save, or play just the scribble-to-tick.</p>

        <div className={s.codeWrap}>
          <pre className={s.code}><code>{snippet}</code></pre>
          <button type="button" className={s.copy} onClick={() => void copy()}>{copied ? "Copied ✓" : "Copy code"}</button>
        </div>
        {!apiKey && <p className={s.hint}>Swap <code>YOUR_API_KEY</code> for your key: <a href="/signin">get one here</a>.</p>}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div className={s.field}><span className={s.label}>{label}</span>{children}</div>;
}

function Segmented<T extends string>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className={s.segmented} role="radiogroup">
      {options.map(([v, l]) => (
        <button key={v} type="button" role="radio" aria-checked={v === value} className={v === value ? s.segOn : s.seg} onClick={() => onChange(v)}>{l}</button>
      ))}
    </div>
  );
}

function Colour({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <span className={s.colour}>
      <input type="color" value={value} onChange={e => onChange(e.target.value.toUpperCase())} aria-label={label} />
      <span>{label}</span>
    </span>
  );
}
