import Image from "next/image";
import { FALLBACK_URL, type ReleaseEntry } from "@/lib/github";
import { Icon } from "./icons";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#install", label: "Install" },
  { href: "#versions", label: "Versions" },
] as const;

export function Header({ current }: { current: ReleaseEntry | null }) {
  const downloadHref = current?.apk?.downloadUrl ?? FALLBACK_URL;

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

        <nav aria-label="Main navigation" className="main-nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <a className="button button-small button-primary header-download" href={downloadHref}>
          <Icon name="download" size={17} />
          <span>{current?.apk ? "Download APK" : "View releases"}</span>
        </a>
      </div>
    </header>
  );
}
