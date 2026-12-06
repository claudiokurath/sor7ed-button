"use client";

import { useRef } from "react";
import { BrandLogo } from "../_brand/BrandLogo";

/**
 * Shared centred wordmark and icon-only burger layout with Planet SOR7ED.
 * Three primary entrances (find help, keep a link, my saved), then secondary
 * links. "My saved" is the single member entry: /account sends signed-out
 * visitors to /signin, so no separate sign-in or account link is needed.
 */
export default function HomeNav({ linksPage = false }: { linksPage?: boolean }) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => menuRef.current?.removeAttribute("open");
  return (
    <header className="s7-nav">
      <a className="s7-brand" href={linksPage ? "/" : "#top"} aria-label="SOR7ED home" onClick={closeMenu}><BrandLogo /></a>
      <details ref={menuRef} className="s7-menu" onKeyDown={event => {
        if (event.key === "Escape") {
          closeMenu();
          menuRef.current?.querySelector("summary")?.focus();
        }
      }}>
        <summary aria-label="Navigation menu"><svg width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 2h20M1 9h20M1 16h20" /></svg></summary>
        <nav aria-label="Primary navigation" className="s7-menu-links" onClick={event => {
          if ((event.target as HTMLElement).closest("a")) closeMenu();
        }}>
          <a href="/">SOR7ED hub</a>
          <a href={linksPage ? "/#quizzes" : "#quizzes"}>Quizzes</a>
          <a href="https://www.planetsorted.com/tools" rel="noopener">Tools <span aria-hidden="true">↗</span></a>
          <a href="https://www.planetsorted.com/guidebooks" rel="noopener">Guidebooks</a>
          <a href="/links">Keep a link</a>
          <a href="/account">My saved</a>
          {linksPage ? <>
            <a className="s7-menu-secondary" href="#how-it-works">How it works</a>
            <a href="#demo">Try the demo</a>
          </> : null}
          <a className={linksPage ? undefined : "s7-menu-secondary"} href="/about">About SOR7ED</a>
          <a href="/button/make">For websites</a>
        </nav>
      </details>
    </header>
  );
}
