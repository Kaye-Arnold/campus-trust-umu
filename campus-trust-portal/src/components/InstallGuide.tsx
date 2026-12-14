import type { ReleaseEntry } from "@/lib/github";
import { formatReleaseDate } from "@/lib/github";
import { DownloadIcon } from "./icons";

export function InstallGuide({
  current,
  fallbackUrl,
}: {
  current: ReleaseEntry | null;
  fallbackUrl: string;
}) {
  const apkUrl = current?.apk?.downloadUrl ?? fallbackUrl;
  const tagName = current?.tagName ?? "v1.0.0";
  const size = current?.apk?.sizeFormatted;
  const apkName = current?.apk?.name ?? `CampusTrust-${tagName}.apk`;
  const checksumName = `${apkName}.sha256`;

  const steps: { title: string; body: React.ReactNode }[] = [
    {
      title: "Download the APK",
      body: (
        <>
          Grab{" "}
          <a
            href={apkUrl}
            className="font-semibold text-primary underline underline-offset-2"
          >
            {apkName}
          </a>
          {size && <> ({size})</>} — the universal build that installs on any
          Android device. The same file lives on{" "}
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-2"
          >
            GitHub Releases
          </a>
          .
        </>
      ),
    },
    {
      title: "Allow installs from your browser",
      body: (
        <>
          Android blocks APKs from outside the Play Store by default. Open the
          downloaded file and, when you see{" "}
          <em className="text-ink">
            “your phone is not allowed to install unknown apps from this
            source”
          </em>
          , choose <strong className="text-ink">Settings</strong> and enable{" "}
          <strong className="text-ink">Allow from this source</strong> for your
          browser or file manager. You can turn it off again after installing.
        </>
      ),
    },
    {
      title: "Install and open",
      body: (
        <>
          Confirm with <strong className="text-ink">Install</strong>. CampusTrust
          opens straight to the home screen — no account is needed to browse.
          Google sign-in is only asked for when you leave a review.
          {current && (
            <>
              {" "}
              You&apos;re installing{" "}
              <span className="font-semibold text-ink tabular-nums">
                {tagName}
              </span>
              , published {formatReleaseDate(current.publishedAt)}.
            </>
          )}
        </>
      ),
    },
    {
      title: "Verify the checksum (optional)",
      body: (
        <>
          <p>
            Every release ships a <code className="text-featured">{".sha256"}</code>{" "}
            file next to the APK. Compare your download before installing:
          </p>
          <code className="mt-3 block overflow-x-auto rounded-xl border border-line bg-bg-primary px-4 py-3 font-mono text-xs text-featured">
            sha256sum -c {checksumName}
          </code>
        </>
      ),
    },
  ];

  return (
    <section
      id="install"
      className="border-y border-line/60 bg-bg-surface/40"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
          Android install guide
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Sideloading in four steps
        </h2>
        <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
          CampusTrust ships as a GitHub-released APK, not a Play Store listing.
          Here&apos;s how to install it safely.
        </p>

        <ol className="mt-10 space-y-5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border border-line bg-bg-surface p-5 sm:p-6"
            >
              <span
                aria-hidden
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-muted text-sm font-bold text-primary tabular-nums"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-bold">{step.title}</h3>
                <div className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {step.body}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <a
          href={apkUrl}
          className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary px-7 text-sm font-bold text-white transition duration-150 hover:bg-primary-dark active:scale-[0.97]"
        >
          <DownloadIcon className="h-5 w-5" />
          Download {tagName}
          {size && <span className="font-medium text-white/80">{size}</span>}
        </a>
      </div>
    </section>
  );
}
