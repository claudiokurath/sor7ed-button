"use client";

import { useEffect, useRef } from "react";
import "./workshop-cards.css";

export default function WorkshopResources() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const touch = matchMedia("(hover: none)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const update = () => {
      observer?.disconnect();
      const cards = grid.current?.querySelectorAll(".wc-card");
      cards?.forEach(card => card.classList.remove("is-on"));
      if (!touch.matches || reduced.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle("is-on", entry.intersectionRatio > .6)), { threshold: [0, .6, 1] });
      cards?.forEach(card => observer?.observe(card));
    };
    update(); touch.addEventListener("change", update); reduced.addEventListener("change", update);
    return () => { observer?.disconnect(); touch.removeEventListener("change", update); reduced.removeEventListener("change", update); };
  }, []);
  return (
<div className="wc-quiz" ref={grid}>
  <a className="wc-card" href="https://www.planetsorted.com/tools">
    <h2 className="wc-tag">FREE TOOLS</h2>
    <div className="wc-art"><svg viewBox="0 0 300 260" aria-hidden="true">
      <g><path className="wc-spark" d="M55 70v22M44 81h22" stroke="#FFBA2E" strokeWidth="5" strokeLinecap="round"/><circle className="wc-spark" cx="250" cy="62" r="7" fill="#FFBA2E"/><path className="wc-spark" d="M255 165v20M245 175h20" stroke="#FFBA2E" strokeWidth="5" strokeLinecap="round"/><circle className="wc-spark" cx="45" cy="185" r="5" fill="#FFBA2E"/></g>
      <clipPath id="wc-box"><rect x="0" y="0" width="300" height="160"/></clipPath><g clipPath="url(#wc-box)"><g className="wc-pop"><path d="M115 150 V62 l12 -18 l12 18 V150" fill="#FFBA2E"/><path d="M118 62 h18" stroke="#111" strokeWidth="5"/></g>
      <g className="wc-pop"><path d="M175 150 V82" stroke="#FFBA2E" strokeWidth="14" strokeLinecap="round"/><path d="M160 70 a17 17 0 1 0 30 0 l-7 8 h-16 z" fill="#FFBA2E"/></g></g>
      <rect x="70" y="122" width="160" height="100" rx="14" fill="#FFBA2E"/>
      <rect x="70" y="160" width="160" height="10" fill="#111"/><rect x="138" y="150" width="24" height="30" rx="5" fill="#111"/>
      <g className="wc-lid"><rect x="64" y="108" width="172" height="20" rx="8" fill="#FFBA2E"/><path d="M125 108 v-14 a8 8 0 0 1 8 -8 h34 a8 8 0 0 1 8 8 v14" fill="none" stroke="#FFBA2E" strokeWidth="9"/></g>
    </svg></div>
    <h3 className="wc-q">What's stopping you today?</h3>
    <div className="wc-foot"><span>Small tools. Free to use.</span><span className="wc-go"><span>Try one</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
  </a>
  <a className="wc-card" href="https://www.planetsorted.com/guidebooks">
    <h2 className="wc-tag">GUIDES</h2>
    <div className="wc-art"><svg viewBox="0 0 300 260" aria-hidden="true">
      <rect className="wc-board" x="75" y="38" width="150" height="196" rx="16" fill="#FFBA2E"/>
      <rect x="118" y="26" width="64" height="26" rx="8" fill="#FFBA2E" stroke="#111" strokeWidth="6"/>
      <g fill="none" stroke="#111" strokeLinecap="round" strokeLinejoin="round">
        <rect x="96" y="78" width="28" height="28" rx="6" strokeWidth="6"/><rect x="96" y="128" width="28" height="28" rx="6" strokeWidth="6"/><rect x="96" y="178" width="28" height="28" rx="6" strokeWidth="6"/>
        <path d="M140 92 h64M140 142 h64M140 192 h44" strokeWidth="7" opacity=".35"/>
        <path className="wc-line wc-d1" d="M140 92 h64" strokeWidth="7"/><path className="wc-line wc-d2" d="M140 142 h64" strokeWidth="7"/><path className="wc-line wc-d3" d="M140 192 h44" strokeWidth="7"/>
        <path className="wc-chk wc-d1" d="M101 92 l8 8 l15 -18" strokeWidth="8"/><path className="wc-chk wc-d2" d="M101 142 l8 8 l15 -18" strokeWidth="8"/><path className="wc-chk wc-d3" d="M101 192 l8 8 l15 -18" strokeWidth="8"/>
      </g>
    </svg></div>
    <h3 className="wc-q">Why does this feel so hard?</h3>
    <div className="wc-foot"><span>Short guides. Real relief.</span><span className="wc-go"><span>Read one</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
  </a>
</div>
  );
}
