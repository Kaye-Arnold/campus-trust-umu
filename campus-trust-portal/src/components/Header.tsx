"use client";

import Image from "next/image";
import { useSyncExternalStore, useState } from "react";
import { FALLBACK_URL } from "@/lib/site";
import type { ReleaseEntry } from "@/lib/github";
import { Icon } from "./icons";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#install", label: "Install" },
  { href: "#versions", label: "Versions" },
] as const;

const NARROW_QUERY = "(max-width: 720px)";

/* Media-query subscription for useSyncExternalStore: the nav renders inline
   on desktop and collapsed behind the toggle on narrow screens, with no
   setState-in-effect (hydration stays mismatch-free via the server
   snapshot). */
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(NARROW_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const getNarrowSnapshot = () => window.matchMedia(NARROW_QUERY).matches;
const getServerNarrowSnapshot = () => false;

export function Header({ current }: { current: ReleaseEntry | null }) {
  const downloadHref = current?.apk?.downloadUrl ?? FALLBACK_URL;

  const isNarrow = useSyncExternalStore(
    subscribe,
    getNarrowSnapshot,
    getServerNarrowSnapshot,
  );
  // Explicit user choice; null = follow the CSS default for this width.
  const [override, setOverride] = useState<boolean | null>(null);

  const visible = override ?? !isNarrow;
  const collapsed = !visible;

  const handleNavClick = () => {
    // Tapping a link in the narrow-screen dropdown closes it.
    if (isNarrow) setOverride(false);
  };

  const handleToggle = () => setOverride(!visible);

  const navClassName = collapsed
    ? "main-nav is-closed"
    : isNarrow
      ? "main-nav is-open"
      : "main-nav";

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <a href="#top" aria-label="CampusTrust home" className="brand-link">
          <span className="brand-lockup">
            <span className="brand-icon-wrap">
              <Image
                src="/app-icon.png"
                alt="CampusTrust app icon"
                width={46}
                height={46}
                priority
                className="brand-icon"
              />
            </span>
            <span className="brand-wordmark">
              <span>CampusTrust</span>
              <small>UMU Nkozi</small>
            </span>
          </span>
        </a>

        <nav id="main-nav" aria-label="Main navigation" className={navClassName}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="button button-small button-primary header-download" href={downloadHref}>
          <Icon name="download" size={17} />
          <span>{current?.apk ? "Download APK" : "View releases"}</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={visible}
          aria-controls="main-nav"
          aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
          onClick={handleToggle}
        >
          <Icon name={collapsed ? "menu" : "x"} size={20} />
        </button>
      </div>
    </header>
  );
}
