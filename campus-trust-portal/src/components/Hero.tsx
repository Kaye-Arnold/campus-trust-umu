import Image from "next/image";
import { formatReleaseDate, type PortalData } from "@/lib/github";
import { Icon } from "./icons";

export function Hero({ data }: { data: PortalData }) {
  const { current, stats, ok, fallbackUrl } = data;
  const apkHref = current?.apk?.downloadUrl ?? fallbackUrl;
  const hasApk = Boolean(current?.apk?.downloadUrl);
  const size = current?.apk?.sizeFormatted ?? null;
  const checksumLabel = current?.checksum?.sha256
    ? "SHA-256 hash available"
    : current?.checksum
      ? "Checksum file published"
      : "No checksum attached";

  return (
    <section id="top" className="hero-section">
      <div className="site-shell hero-grid">
        <div className="hero-copy">
          <div className="eyebrow eyebrow-live">
            <span
              className={`live-dot ${current ? "" : "live-dot-muted"}`}
              aria-hidden
            />
            {current
              ? current.prerelease
                ? "Latest beta release"
                : "Latest stable release"
              : "Official Android downloads"}
          </div>

          <h1>
            Good services.
            <br />
            <span>Built on trust.</span>
          </h1>

          <p className="hero-description">
            CampusTrust is a trust-based local service finder for UMU Nkozi.
            Find campus services, explore provider profiles and make informed
            choices with community ratings and reviews.
          </p>

          <div className="hero-actions">
            <a className="button button-primary button-large" href={apkHref}>
              <Icon name="download" size={19} />
              {hasApk ? "Download for Android" : "Open GitHub releases"}
              <Icon name="arrow-up-right" size={17} />
            </a>
            <a href="#versions" className="button button-quiet button-large">
              Browse versions <Icon name="arrow-right" size={17} />
            </a>
          </div>

          <div className="hero-meta" aria-label="Latest release details">
            <span>
              <Icon name="package" size={16} />
              <span className="tabular-nums">
                {current?.tagName ?? "Release details loading"}
              </span>
            </span>
            <i aria-hidden />
            <span className="tabular-nums">{size ?? "APK size unavailable"}</span>
            <i aria-hidden />
            <span>
              <Icon name="calendar" size={15} />
              <span className="tabular-nums">
                {current ? formatReleaseDate(current.publishedAt) : "Date unavailable"}
              </span>
            </span>
          </div>

          {!ok && (
            <p className="inline-notice">
              Live release details are temporarily unavailable. The GitHub
              Releases page remains the source of truth.
            </p>
          )}
        </div>

        <div className="hero-visual" aria-label="CampusTrust Android release summary">
          <div className="visual-orbit orbit-one" aria-hidden />
          <div className="visual-orbit orbit-two" aria-hidden />

          <div className="release-panel">
            <div className="panel-topline">
              <span className="panel-label">ANDROID RELEASE</span>
              <span className="panel-status">
                <span className="status-dot" aria-hidden />{" "}
                {current ? "PUBLISHED" : "GITHUB"}
              </span>
            </div>

            <div className="panel-app-row">
              <div className="panel-app-icon">
                <Image
                  src="/app-icon.png"
                  alt=""
                  width={55}
                  height={55}
                  className="panel-app-image"
                />
              </div>
              <div>
                <p className="panel-app-name">CampusTrust</p>
                <p className="panel-app-sub">UMU Nkozi · Android</p>
              </div>
            </div>

            <div className="panel-version">
              <span className="version-label">CURRENT VERSION</span>
              <strong className="tabular-nums">
                {current?.tagName ?? "No release yet"}
              </strong>
              {current?.prerelease && <span className="beta-pill">BETA</span>}
            </div>

            <div className="panel-divider" />

            <div className="panel-metrics">
              <div>
                <span>APK SIZE</span>
                <strong className="tabular-nums">{stats.latestApkSizeFormatted ?? "—"}</strong>
              </div>
              <div>
                <span>CHECKSUM</span>
                <strong className="checksum-state">
                  <Icon
                    name={current?.checksum ? "shield-check" : "clock"}
                    size={15}
                  />
                  {checksumLabel}
                </strong>
              </div>
            </div>

            <a href={hasApk ? apkHref : fallbackUrl} className="panel-download-link">
              {hasApk ? "Get the APK" : "Browse published assets"}
              <Icon name="arrow-up-right" size={16} />
            </a>
          </div>

          <div className="visual-caption">
            <span className="caption-line" aria-hidden />
            Official builds · Published on GitHub
          </div>
          <div className="visual-stamp">
            <Icon name="shield-check" size={18} /> SOURCE RELEASES
          </div>
        </div>
      </div>
      <div className="hero-bottom-rule" aria-hidden />
    </section>
  );
}
