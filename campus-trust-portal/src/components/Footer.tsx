import Image from "next/image";
import { FALLBACK_URL, ISSUES_URL, REPO_URL } from "@/lib/github";
import { GitHubIcon } from "./icons";

const LINKS = [
  { href: REPO_URL, label: "GitHub repository" },
  { href: ISSUES_URL, label: "Issues" },
  { href: FALLBACK_URL, label: "Releases" },
] as const;

export async function Footer() {
  // Cached so the prerendered shell stays deterministic; refreshed with
  // the default cache profile (rolls over on year change).
  "use cache";
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-bg-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pt-10 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <div className="flex items-center gap-2.5">
            <Image
              src="/app-icon.png"
              alt=""
              width={32}
              height={32}
              className="rounded-lg"
            />
            <span className="font-bold tracking-tight">CampusTrust</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Trust-Based Local Service Finder for UMU Nkozi. APKs are published
            through GitHub Releases — always verify downloads with the SHA-256
            checksum.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-col gap-0.5">
          {LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-ink-secondary transition-colors duration-150 hover:text-primary"
            >
              {index === 0 && <GitHubIcon className="h-4 w-4" />}
              {link.label}
              <span aria-hidden className="text-ink-muted">
                ↗
              </span>
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-line/60">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-ink-muted sm:px-8">
          © {year} CampusTrust · Built for UMU Nkozi
          students
        </p>
      </div>
    </footer>
  );
}
