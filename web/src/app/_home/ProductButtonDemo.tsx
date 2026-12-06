"use client";

import { useEffect, useRef } from "react";

/** The actual publisher widget and popup, in its existing no-send demo mode. */
export default function ProductButtonDemo() {
  const target = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = target.current;
    if (!host) return;
    const script = document.createElement("script");
    script.src = "/widget.js";
    script.dataset.demo = "true";
    script.dataset.label = "Send a link";
    script.dataset.style = "pill";
    script.dataset.size = "lg";
    script.dataset.color = "#FFBA2E";
    script.dataset.bg = "#111111";
    script.dataset.text = "#FFFFFF";
    script.dataset.tick = "#111111";
    host.appendChild(script);
    return () => host.replaceChildren();
  }, []);
  return (
    <div className="s7-product-demo">
      <div ref={target} data-sor7ed data-title="SOR7ED Links"
        data-url="https://www.sor7ed.com/links"
        data-image="/static/sor7ed-card-fallback.png"
        data-description="Keep useful links in your WhatsApp thread."
        aria-describedby="product-demo-note" />
      <p id="product-demo-note">Opens a demo save window. No WhatsApp message is sent.</p>
    </div>
  );
}
