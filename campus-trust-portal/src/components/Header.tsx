import Image from "next/image";
import { FALLBACK_URL, type ReleaseEntry } from "@/lib/github";
import { DownloadIcon } from "./icons";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#install", label: "Install" },
  { href: "#versions", label: "Versions" },
] as const;

export function Header({ current }: { current: ReleaseEntry | null }) {
  const downloadUrl = current?.apk?.downloadUrl ?? FALLBACK_URL;

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg-primary/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 rounded-lg">
          <Image
            src="/app-icon.png"
            alt=""
            width={36}
            height={36}
            className="rounded-[10px]"
          />
          <span className="text-[17px] font-bold tracking-tight">
            CampusTrust
          </span>
          <span className="hidden rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold tracking-wide text-ink-secondary lg:inline">
            UMU NKOZI
          </span>
        </a>

        <nav
          aria-label="Page sections"
          className="hidden items-center gap-1 sm:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={downloadUrl}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-4 text-sm font-bold text-white transition duration-150 hover:bg-primary-dark active:scale-[0.97] sm:px-5"
        >
          <DownloadIcon className="h-4 w-4" />
          <span>Get APK</span>
        </a>
      </div>
    </header>
  );
}
