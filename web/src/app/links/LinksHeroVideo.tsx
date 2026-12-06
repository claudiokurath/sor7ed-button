"use client";

import { useEffect, useRef } from "react";
import styles from "./links.module.css";

export default function LinksHeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      video.autoplay = !reduced.matches;
      if (reduced.matches) video.pause();
      else void video.play().catch(() => { /* Native controls remain available. */ });
    };
    update();
    reduced.addEventListener("change", update);
    return () => { reduced.removeEventListener("change", update); video.pause(); };
  }, []);
  return (
    <video ref={ref} className={styles.heroVideo} controls muted playsInline preload="metadata"
      width={1920} height={1080} poster="/media/sor7ed-links-explainer-poster.jpg"
      aria-label="How SOR7ED Links saves useful links to WhatsApp" aria-describedby="links-video-note">
      <source src="/media/sor7ed-links-explainer.mp4" type="video/mp4" />
      <a href="/media/sor7ed-links-explainer.mp4">Watch the SOR7ED Links explainer</a>
    </video>
  );
}
