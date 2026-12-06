"use client";

import { useRef } from "react";
import { BrandLogo } from "../_brand/BrandLogo";

/** Shared centred wordmark, navigation menu and visible member account entry. */
export default function HomeNav({ linksPage = false, innerPage = false }: { linksPage?: boolean; innerPage?: boolean }) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => menuRef.current?.removeAttribute("open");
  return (
    <header className="s7-nav s7-nav--shared">
      <a className="s7-brand" href={linksPage || innerPage ? "/" : "#top"} aria-label="SOR7ED home" onClick={closeMenu}><BrandLogo /></a>
      <a className="s7-member-login" href="/account" onClick={closeMenu}>My Account</a>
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
          <a href="/">Home</a>
          <a href="/workshop">Workshop</a>
          <a href="/links">Links</a>
          <a href="/account">My Account</a>
        </nav>
      </details>
    </header>
  );
}
