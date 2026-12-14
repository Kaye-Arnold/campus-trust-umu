import { formatReleaseDate, type ReleaseEntry } from "@/lib/github";
import { Icon } from "./icons";

export function InstallGuide({
  current,
  fallbackUrl,
}: {
  current: ReleaseEntry | null;
  fallbackUrl: string;
}) {
  const apkUrl = current?.apk?.downloadUrl ?? fallbackUrl;
  const tagName = current?.tagName ?? "the latest release";
  const size = current?.apk?.sizeFormatted;
  const apkName = current?.apk?.name ?? "CampusTrust.apk";
  const checksumName = `${apkName}.sha256`;

  const steps: { number: string; title: string; body: React.ReactNode }[] = [
    {
      number: "01",
      title: "Download the APK",
      body: (
        <>
          Grab{" "}
          <a href={apkUrl} className="inline-link">
            {apkName}
          </a>
          {size && <> ({size})</>} — the universal build that installs on any
          Android device. The same file lives on{" "}
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            GitHub Releases
          </a>
          .
        </>
      ),
    },
    {
      number: "02",
      title: "Allow installs from your browser",
      body: (
        <>
          Android blocks APKs from outside the Play Store by default. Open the
          downloaded file and, when you see{" "}
          <em>&ldquo;your phone is not allowed to install unknown apps from this source&rdquo;</em>
          , choose <strong>Settings</strong> and enable{" "}
          <strong>Allow from this source</strong> for your browser or file
          manager. You can turn it off again after installing.
        </>
      ),
    },
    {
      number: "03",
      title: "Install and open",
      body: (
        <>
          Confirm with <strong>Install</strong>. CampusTrust opens straight to
          the home screen — no account is needed to browse. Google sign-in is
          only asked for when you leave a review.
          {current && (
            <>
              {" "}
              You&rsquo;re installing{" "}
              <strong className="tabular-nums">{tagName}</strong>, published{" "}
              <span className="tabular-nums">
                {formatReleaseDate(current.publishedAt)}
              </span>
              .
            </>
          )}
        </>
      ),
    },
  ];

  return (
    <section id="install" className="section-block install-section">
      <div className="site-shell install-grid">
        <div className="install-intro">
          <p className="section-kicker">GET STARTED</p>
          <h2>
            From download
            <br />
            to <span>first install.</span>
          </h2>
          <p>
            Install the Android build directly from the project&rsquo;s published
            GitHub release. Android may ask you to approve the app source before
            installation.
          </p>
          <a href={apkUrl} className="button button-primary button-large">
            <Icon name="download" size={18} /> Download APK{" "}
            <Icon name="arrow-up-right" size={16} />
          </a>
          <div className="install-note">
            <Icon name="shield-check" size={18} />
            <span>
              Use the official release asset linked from this page. Avoid APK
              files from unverified mirrors.
            </span>
          </div>
        </div>

        <div className="install-steps">
          {steps.map((step) => (
            <article className="install-step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              <Icon name="chevron-right" size={20} className="step-chevron" />
            </article>
          ))}

          <article className="checksum-guide">
            <div className="checksum-guide-icon">
              <Icon name="file-check" size={21} />
            </div>
            <div>
              <h3>Verify the checksum (optional)</h3>
              <p>
                Every release ships a <code>.sha256</code> file next to the APK.
                Compare your download before installing:
              </p>
              <code className="checksum-code">sha256sum -c {checksumName}</code>
              {current?.checksum ? (
                <a
                  href={current.checksum.downloadUrl}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download {current.checksum.fileName}{" "}
                  <Icon name="arrow-up-right" size={14} />
                </a>
              ) : (
                <a
                  href={fallbackUrl}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check release assets on GitHub <Icon name="arrow-up-right" size={14} />
                </a>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
