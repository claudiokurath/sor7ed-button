"use client";

import { useEffect, useRef } from "react";
import "./hub-navigation-cards.css";

export default function HubNavigationCards() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const touch = matchMedia("(hover: none)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const update = () => {
      observer?.disconnect();
      const cards = grid.current?.querySelectorAll(".hc-card");
      cards?.forEach(card => card.classList.remove("is-on"));
      if (!touch.matches || reduced.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle("is-on", entry.intersectionRatio > .6)), { threshold: [0, .6, 1] });
      cards?.forEach(card => observer?.observe(card));
    };
    update(); touch.addEventListener("change", update); reduced.addEventListener("change", update);
    return () => { observer?.disconnect(); touch.removeEventListener("change", update); reduced.removeEventListener("change", update); };
  }, []);
  return (
    <nav className="hc-grid" ref={grid} aria-label="Explore SOR7ED">
<div className="hc-destination" id="workshop">
  <p className="hc-description"><strong>SOR7ED WORKSHOP</strong>Free tools and plain-language guides to help with everyday life. Explore at your own pace.</p>
  <a className="hc-card" href="/workshop">
    <h2 className="hc-tag">SOR7ED WORKSHOP</h2>
    <div className="hc-art"><svg viewBox="0 0 300 260" aria-hidden="true">
      <g><path className="hc-spark" d="M48 60v22M37 71h22" stroke="#FFBA2E" strokeWidth="5" strokeLinecap="round"/><circle className="hc-spark" cx="262" cy="160" r="7" fill="#FFBA2E"/><path className="hc-spark" d="M240 200v20M230 210h20" stroke="#FFBA2E" strokeWidth="5" strokeLinecap="round"/><circle className="hc-spark" cx="52" cy="210" r="5" fill="#FFBA2E"/></g>
      <g className="hc-gear2"><polygon points="248.7,87.1 248.7,96.9 238.8,101.7 235.8,109.0 239.4,119.4 232.4,126.4 222.0,122.8 214.7,125.8 209.9,135.7 200.1,135.7 195.3,125.8 188.0,122.8 177.6,126.4 170.6,119.4 174.2,109.0 171.2,101.7 161.3,96.9 161.3,87.1 171.2,82.3 174.2,75.0 170.6,64.6 177.6,57.6 188.0,61.2 195.3,58.2 200.1,48.3 209.9,48.3 214.7,58.2 222.0,61.2 232.4,57.6 239.4,64.6 235.8,75.0 238.8,82.3" fill="#FFBA2E"/><circle cx="205" cy="92" r="14" fill="#111"/></g>
      <g className="hc-gear"><polygon points="201.7,133.5 201.7,146.5 186.2,152.8 183.0,162.6 191.8,176.9 184.2,187.4 167.9,183.4 159.5,189.4 158.3,206.2 146.0,210.2 135.2,197.4 124.8,197.4 114.0,210.2 101.7,206.2 100.5,189.4 92.1,183.4 75.8,187.4 68.2,176.9 77.0,162.6 73.8,152.8 58.3,146.5 58.3,133.5 73.8,127.2 77.0,117.4 68.2,103.1 75.8,92.6 92.1,96.6 100.5,90.6 101.7,73.8 114.0,69.8 124.8,82.6 135.2,82.6 146.0,69.8 158.3,73.8 159.5,90.6 167.9,96.6 184.2,92.6 191.8,103.1 183.0,117.4 186.2,127.2" fill="#FFBA2E"/><circle cx="130" cy="140" r="23" fill="#111"/></g>
          </svg></div>
    <h3 className="hc-q">Where do you even start?</h3>
    <div className="hc-foot"><span>Tools and guides. Your pace.</span><span className="hc-go"><span>Open it</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
  </a>
  </div>
  <div className="hc-destination" id="links">
  <p className="hc-description"><strong>SOR7ED LINKS</strong>Keep useful articles, videos and web pages in WhatsApp, ready to find again when you need them.</p>
  <a className="hc-card" href="/links">
    <h2 className="hc-tag">SOR7ED LINKS</h2>
    <div className="hc-art"><svg viewBox="0 0 300 260" aria-hidden="true">
      <g className="hc-bub"><path d="M150 46 h104 a18 18 0 0 1 18 18 v52 a18 18 0 0 1 -18 18 h-74 l-26 20 v-20 a18 18 0 0 1 -18 -18 v-52 a18 18 0 0 1 18 -18 z" fill="#FFBA2E"/>
        <path className="hc-btick" d="M178 92 l18 18 l40 -42" fill="none" stroke="#111" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/></g>
      <g className="hc-fly"><rect x="40" y="96" width="120" height="130" rx="14" fill="#FFBA2E"/>
        <rect x="56" y="116" width="88" height="10" rx="5" fill="#111"/><rect x="56" y="136" width="70" height="10" rx="5" fill="#111"/><rect x="56" y="156" width="80" height="10" rx="5" fill="#111"/>
        <circle cx="132" cy="200" r="15" fill="#111"/><path d="M125 200 q4 -8 7 0 t7 0" stroke="#FFBA2E" strokeWidth="3.5" fill="none" strokeLinecap="round"/></g>
    </svg></div>
    <h3 className="hc-q">Where did that link go?</h3>
    <div className="hc-foot"><span>One tap. Straight to WhatsApp.</span><span className="hc-go"><span>Get it</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
  </a>
  </div>
    </nav>
  );
}
