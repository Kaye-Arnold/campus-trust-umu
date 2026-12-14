import Image from "next/image";
import {
  formatReleaseDate,
  type PortalData,
} from "@/lib/github";
import { DownloadIcon } from "./icons";

function CardRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-sm text-ink-secondary">{label}</dt>
      <dd className="text-sm font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

export function Hero({ data }: { data: PortalData }) {
  const { current, stats, ok, fallbackUrl } = data;
  const apkUrl = current?.apk?.downloadUrl ?? fallbackUrl;
  const size = current?.apk?.sizeFormatted ?? null;

  return (
    <section id="top" className="hero-atmosphere relative overflow-hidden">
      <div className="hero-grid absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pt-14 pb-20 sm:px-8 md:grid-cols-[1.08fr_0.92fr] md:items-center md:pt-20 md:pb-28">
        <div>
          <p className="reveal reveal-1 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-primary/40 bg-primary-muted/70 px-4 py-2 text-xs font-semibold text-primary">
            <span className="live-dot h-2 w-2 rounded-full bg-primary" aria-hidden />
            <span className="tabular-nums">
              {current ? current.tagName : "GitHub Releases"}
            </span>
            {size && (
              <>
                <span aria-hidden className="text-primary/50">
                  ·
                </span>
                <span className="tabular-nums">{size}</span>
              </>
            )}
            {current && (
              <>
                <span aria-hidden className="text-primary/50">
                  ·
                </span>
                <span className="tabular-nums">
                  {formatReleaseDate(current.publishedAt)}
                </span>
              </>
            )}
          </p>

          <h1 className="reveal reveal-2 mt-6 text-5xl leading-[1.04] font-extrabold sm:text-6xl lg:text-7xl">
            Campus<span className="text-primary">Trust</span>
          </h1>

          <p className="reveal reveal-3 mt-5 max-w-[65ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
            Trust-based local service finder for UMU Nkozi — verified
            electricians, plumbers, boda riders, peer tutors and general
            fundis, with ratings and reviews from students.
          </p>

          <div className="reveal reveal-4 mt-8 flex flex-wrap items-center gap-3">
            <a
              href={apkUrl}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary px-7 text-sm font-bold text-white transition duration-150 hover:bg-primary-dark active:scale-[0.97]"
            >
              <DownloadIcon className="h-5 w-5" />
              Download APK
              {size && (
                <span className="text-sm font-medium text-white/80">
                  {size}
                </span>
              )}
            </a>
            <a
              href="#versions"
              className="inline-flex min-h-12 items-center rounded-full border border-line px-6 text-sm font-semibold text-ink transition duration-150 hover:border-primary hover:text-primary active:scale-[0.97]"
            >
              All versions ↓
            </a>
          </div>

          {!ok && (
            <p className="reveal reveal-4 mt-5 text-sm text-ink-secondary">
              Live release data is unavailable right now —{" "}
              <a
                href={fallbackUrl}
                className="font-semibold text-primary underline underline-offset-2"
              >
                view releases on GitHub
              </a>
              .
            </p>
          )}
        </div>

        <aside className="reveal reveal-5 rounded-3xl border border-line bg-bg-surface/90 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
          <div className="flex items-center gap-3">
            <Image
              src="/app-icon.png"
              alt=""
              width={44}
              height={44}
              className="rounded-xl"
            />
            <div>
              <p className="text-[11px] font-bold tracking-wider text-ink-secondary uppercase">
                Latest release
              </p>
              <p className="text-lg font-bold tabular-nums">
                {current?.tagName ?? "—"}
              </p>
            </div>
            {current?.prerelease && (
              <span className="ml-auto rounded-full bg-featured/15 px-2.5 py-1 text-[11px] font-bold text-featured">
                Pre-release
              </span>
            )}
          </div>

          <dl className="mt-5 divide-y divide-line/60">
            <CardRow
              label="File size"
              value={stats.latestApkSizeFormatted ?? "—"}
            />
            <CardRow
              label="Updated"
              value={
                current ? formatReleaseDate(current.publishedAt) : "—"
              }
            />
            <CardRow
              label="Downloads"
              value={stats.totalDownloads.toLocaleString("en-GB")}
            />
            <CardRow
              label="SHA-256"
              value={
                stats.checksumPublished ? (
                  <span className="text-whatsapp">Checksum file ✓</span>
                ) : (
                  <span className="text-ink-muted">Not published</span>
                )
              }
            />
          </dl>

          <a
            href={apkUrl}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white transition duration-150 hover:bg-primary-dark active:scale-[0.97]"
          >
            <DownloadIcon className="h-4 w-4" />
            Download {current?.tagName ?? "APK"}
            {size && <span className="font-medium text-white/80">{size}</span>}
          </a>
          <p className="mt-3 text-center text-xs text-ink-muted">
            Universal APK · installs on any Android device
          </p>
        </aside>
      </div>
    </section>
  );
}
