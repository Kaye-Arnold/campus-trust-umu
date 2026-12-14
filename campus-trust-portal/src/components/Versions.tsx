import { formatReleaseDate, type ReleaseEntry } from "@/lib/github";
import { CopyButton } from "./CopyButton";
import { Icon } from "./icons";
import { ReleaseNotes } from "./ReleaseNotes";

function ReleaseCard({ release, index }: { release: ReleaseEntry; index: number }) {
  return (
    <article className={`release-card ${index === 0 ? "release-card-current" : ""}`}>
      <div className="release-index" aria-hidden>
        {String(index + 1).padStart(2, "0")}
      </div>
      <div className="release-main">
        <div className="release-heading">
          <div className="release-title-group">
            <h3 className="tabular-nums">{release.tagName}</h3>
            {release.prerelease ? (
              <span className="release-pill release-pill-beta">PRE-RELEASE</span>
            ) : (
              <span className="release-pill release-pill-stable">STABLE</span>
            )}
            {index === 0 && (
              <span className="release-pill release-pill-latest">LATEST</span>
            )}
          </div>
          <span className="release-date">
            <Icon name="calendar" size={14} />
            <time dateTime={release.publishedAt} className="tabular-nums">
              {formatReleaseDate(release.publishedAt)}
            </time>
          </span>
        </div>

        {release.name !== release.tagName && (
          <p className="release-name">{release.name}</p>
        )}

        <div className="release-assets">
          {release.apk ? (
            <div className="asset-line">
              <span className="asset-icon">
                <Icon name="package" size={17} />
              </span>
              <div className="asset-details">
                <strong>{release.apk.name}</strong>
                <span>
                  <span className="tabular-nums">{release.apk.sizeFormatted}</span>
                  <i aria-hidden />{" "}
                  <span className="tabular-nums">
                    {release.apk.downloadCount.toLocaleString("en-GB")}
                  </span>{" "}
                  downloads
                </span>
              </div>
              <a
                className="asset-download"
                href={release.apk.downloadUrl}
                aria-label={`Download ${release.apk.name}`}
              >
                <Icon name="download" size={17} />
                <span>APK</span>
              </a>
            </div>
          ) : (
            <div className="asset-line asset-line-muted">
              <span className="asset-icon">
                <Icon name="package" size={17} />
              </span>
              <div className="asset-details">
                <strong>No APK asset attached</strong>
                <span>Open the release on GitHub to inspect its assets.</span>
              </div>
              <a
                href={release.htmlUrl}
                className="asset-download"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open release on GitHub"
              >
                <Icon name="arrow-up-right" size={16} />
              </a>
            </div>
          )}

          <div className="checksum-line">
            <div className="checksum-label">
              <Icon name="shield-check" size={16} />
              <span>SHA-256</span>
            </div>
            {release.checksum?.sha256 ? (
              <div className="checksum-value-wrap">
                <code>{release.checksum.sha256}</code>
                <CopyButton value={release.checksum.sha256} />
              </div>
            ) : release.checksum ? (
              <a
                href={release.checksum.downloadUrl}
                className="checksum-file-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download checksum file <Icon name="arrow-up-right" size={14} />
              </a>
            ) : (
              <span className="checksum-missing">Not published for this release</span>
            )}
          </div>
        </div>

        <details className="release-notes">
          <summary>
            Release notes{" "}
            <span>
              Read changelog <Icon name="chevron-right" size={15} />
            </span>
          </summary>
          <div className="markdown-body">
            {release.body.trim() ? (
              <ReleaseNotes body={release.body} />
            ) : (
              <p>No release notes were supplied for this version.</p>
            )}
          </div>
        </details>
      </div>
    </article>
  );
}

export function Versions({
  releases,
  ok,
  fallbackUrl,
}: {
  releases: ReleaseEntry[];
  ok: boolean;
  fallbackUrl: string;
}) {
  const hasReleases = ok && releases.length > 0;

  return (
    <section id="versions" className="section-block versions-section">
      <div className="site-shell">
        <div className="versions-heading">
          <div>
            <p className="section-kicker">THE RELEASE ARCHIVE</p>
            <h2>
              Every build.
              <br />
              <span>One trusted source.</span>
            </h2>
          </div>
          <p>
            Published Android builds and their release notes, delivered straight
            from the CampusTrust GitHub repository.
          </p>
        </div>

        <div className="versions-toolbar">
          <div className="versions-count">
            <span className="count-dot" aria-hidden />{" "}
            <span className="tabular-nums">
              {releases.length}{" "}
              {releases.length === 1 ? "published release" : "published releases"}
            </span>
          </div>
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            View on GitHub <Icon name="arrow-up-right" size={15} />
          </a>
        </div>

        {hasReleases ? (
          <div className="release-list">
            {releases.map((release, index) => (
              <ReleaseCard release={release} index={index} key={release.id} />
            ))}
          </div>
        ) : (
          <div className="empty-releases" style={{ marginTop: 16 }}>
            <div className="empty-icon">
              <Icon name="package" size={25} />
            </div>
            <h3>
              {ok ? "No releases published yet" : "Release data is temporarily unavailable"}
            </h3>
            <p>
              {ok
                ? "Open GitHub to see the source repository's published builds."
                : "Live release details could not be loaded right now. All published versions remain available on GitHub."}
            </p>
            <a
              className="button button-secondary"
              href={fallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open GitHub Releases <Icon name="arrow-up-right" size={16} />
            </a>
          </div>
        )}

        <div className="versions-footnote">
          <Icon name="clock" size={15} />
          Release data refreshes every 30 minutes. GitHub is the authoritative
          source for published assets.
        </div>
      </div>
    </section>
  );
}
