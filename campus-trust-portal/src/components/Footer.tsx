import Image from "next/image";
import { FALLBACK_URL, ISSUES_URL, REPO_URL } from "@/lib/github";
import { Icon } from "./icons";

const LINKS = [
  { href: REPO_URL, label: "Source repository" },
  { href: ISSUES_URL, label: "Report an issue" },
  { href: FALLBACK_URL, label: "All releases" },
] as const;

export async function Footer() {
  // Cached so the prerendered shell stays deterministic; refreshed with the
  // default cache profile (rolls over on year change).
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-shell footer-top">
        <div className="footer-brand-block">
          <span className="brand-lockup">
            <span className="brand-icon-wrap">
              <Image
                src="/app-icon.png"
                alt="CampusTrust app icon"
                width={45}
                height={45}
                className="brand-icon"
              />
            </span>
            <span className="brand-wordmark">
              <span>CampusTrust</span>
              <small>UMU Nkozi</small>
            </span>
          </span>
          <p>
            Trust-based local service finder
            <br />
            for UMU Nkozi.
          </p>
        </div>

        <div className="footer-links">
          <span>PROJECT LINKS</span>
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label} <Icon name="arrow-up-right" size={14} />
            </a>
          ))}
        </div>

        <div className="footer-source-note">
          <Icon name="github" size={19} />
          <p>
            Downloads are served by GitHub.
            <br />
            This portal does not host APK files.
          </p>
        </div>
      </div>

      <div className="site-shell footer-bottom">
        <span>
          © {year} CampusTrust · UMU Nkozi
        </span>
        <span>Official Android release portal</span>
      </div>
    </footer>
  );
}
