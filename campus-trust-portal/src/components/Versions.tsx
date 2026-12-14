import { formatReleaseDate, type ReleaseEntry } from "@/lib/github";
import { FALLBACK_URL } from "@/lib/github";
import { CopyButton } from "./CopyButton";
import { DownloadIcon } from "./icons";
import { ReleaseNotes } from "./ReleaseNotes";

export function Versions({
  releases,
  ok,
  fallbackUrl,
}: {
  releases: ReleaseEntry[];
  ok: boolean;
  fallbackUrl: string;
}) {
  return (
    <section id="versions" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
        Release history
      </p>
      <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
        Prevailing versions
      </h2>
      <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
        Every published build, newest first — straight from GitHub Releases,
        refreshed every 30 minutes.
      </p>

      {!ok || releases.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-line bg-bg-surface p-8 text-center">
          <p className="text-sm leading-relaxed text-ink-secondary">
            Live release data couldn&apos;t be loaded right now. All published
            versions are still available on GitHub.
          </p>
          <a
            href={fallbackUrl ?? FALLBACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 items-center rounded-full bg-primary px-6 text-sm font-bold text-white transition duration-150 hover:bg-primary-dark active:scale-[0.97]"
          >
            Open GitHub Releases
          </a>
        </div>
      ) : (
        <ol className="mt-10 space-y-6">
          {releases.map((release) => (
            <li key={release.id}>
              <article className="rounded-2xl border border-line bg-bg-surface p-5 sm:p-7">
                <header className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-primary/40 bg-primary-muted/60 px-3 py-1 font-mono text-sm font-bold text-primary tabular-nums">
                    {release.tagName}
                  </span>
                  {release.prerelease && (
                    <span className="rounded-full bg-featured/15 px-2.5 py-1 text-[11px] font-bold text-featured">
                      Pre-release
                    </span>
                  )}
                  <time
                    dateTime={release.publishedAt}
                    className="text-sm text-ink-secondary tabular-nums"
                  >
                    {formatReleaseDate(release.publishedAt)}
                  </time>

                  <div className="ml-auto flex items-center gap-3">
                    {release.apk && (
                      <span className="hidden text-xs text-ink-muted tabular-nums sm:inline">
                        {release.apk.sizeFormatted} ·{" "}
                        {release.apk.downloadCount.toLocaleString("en-GB")}{" "}
                        downloads
                      </span>
                    )}
                    {release.apk && (
                      <a
                        href={release.apk.downloadUrl}
                        className="inline-flex min-h-12 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-bold text-white transition duration-150 hover:bg-primary-dark active:scale-[0.97]"
                      >
                        <DownloadIcon className="h-4 w-4" />
                        APK
                      </a>
                    )}
                  </div>
                </header>

                {release.name !== release.tagName && (
                  <h3 className="mt-4 text-lg font-bold">{release.name}</h3>
                )}

                {release.body && (
                  <div className="mt-2">
                    <ReleaseNotes body={release.body} />
                  </div>
                )}

                {release.checksum?.sha256 ? (
                  <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-bg-primary p-3">
                    <span className="shrink-0 text-xs font-bold tracking-wide text-ink-secondary uppercase">
                      SHA-256
                    </span>
                    <code className="min-w-0 flex-1 font-mono text-xs break-all text-featured">
                      {release.checksum.sha256}
                    </code>
                    <CopyButton value={release.checksum.sha256} />
                  </div>
                ) : release.checksum ? (
                  <a
                    href={release.checksum.downloadUrl}
                    className="mt-5 inline-flex min-h-12 items-center gap-2 text-xs font-semibold text-ink-secondary transition-colors duration-150 hover:text-primary"
                  >
                    ↓ {release.checksum.fileName}
                  </a>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
