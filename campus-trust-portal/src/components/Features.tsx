import type { ReleaseStats } from "@/lib/github";
import { Icon, type IconName } from "./icons";

const FEATURES: { icon: IconName; number: string; title: string; description: string }[] = [
  {
    icon: "shield-check",
    number: "01",
    title: "Verified providers",
    description:
      "Providers show up as Verified in their category — electricians, plumbers, boda riders, peer tutors and general fundis.",
  },
  {
    icon: "search",
    number: "02",
    title: "Search as you type",
    description:
      "Start typing any word to match providers — \"plum\" finds Plumbers, \"tut\" finds Peer Tutors — with results as you go.",
  },
  {
    icon: "star",
    number: "03",
    title: "Ratings & reviews",
    description:
      "See every provider's average rating and review count — and leave your own review after signing in with Google.",
  },
  {
    icon: "message-circle",
    number: "04",
    title: "WhatsApp direct",
    description:
      "Message a provider straight on WhatsApp from their profile. One tap, no copying phone numbers.",
  },
  {
    icon: "user",
    number: "05",
    title: "Full profiles",
    description:
      "Bio, photo, category badge and the complete review history with relative timestamps.",
  },
  {
    icon: "moon",
    number: "06",
    title: "Built for campus",
    description:
      "A dark, portrait-first interface you can browse without an account — sign-in is only asked for when you post a review.",
  },
];

export function Features({ stats }: { stats: ReleaseStats }) {
  const checksumAvailable = stats.checksumPublished;

  return (
    <section id="features" className="section-block feature-section">
      <div className="site-shell">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">MADE FOR THE UMU COMMUNITY</p>
            <h2>
              Find the help you need.
              <br />
              <span>Know who you&rsquo;re trusting.</span>
            </h2>
          </div>
          <p className="section-intro">
            A local service finder that brings service discovery, provider
            information and community feedback into one simple Android app.
          </p>
        </div>

        <div className="feature-stat-layout">
          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-card-top">
                  <span className="feature-icon">
                    <Icon name={feature.icon} size={21} />
                  </span>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>

          <aside className="stats-card" aria-label="Live release statistics">
            <div className="stats-card-heading">
              <div className="stats-icon">
                <Icon name="package" size={21} />
              </div>
              <div>
                <span>RELEASE TELEMETRY</span>
                <strong>Live from GitHub</strong>
              </div>
            </div>

            <div className="stat-row">
              <div>
                <span>Published releases</span>
                <strong className="tabular-nums">
                  {stats.releaseCount.toLocaleString("en-GB")}
                </strong>
              </div>
              <span className="stat-symbol" aria-hidden>
                #
              </span>
            </div>

            <div className="stat-row">
              <div>
                <span>Latest APK</span>
                <strong className="tabular-nums">
                  {stats.latestApkSizeFormatted ?? "Not available"}
                </strong>
              </div>
              <span className="stat-symbol" aria-hidden>
                ↗
              </span>
            </div>

            <div className="stat-row">
              <div>
                <span>Total APK downloads</span>
                <strong className="tabular-nums">
                  {stats.totalDownloads.toLocaleString("en-GB")}
                </strong>
              </div>
              <span className="stat-symbol" aria-hidden>
                ↓
              </span>
            </div>

            <div className="stat-row stat-row-last">
              <div>
                <span>SHA-256 checksum</span>
                <strong>{checksumAvailable ? "Published" : "Not available"}</strong>
              </div>
              <span
                className={`stat-check ${checksumAvailable ? "is-available" : ""}`}
                aria-hidden
              >
                <Icon name={checksumAvailable ? "check" : "clock"} size={16} />
              </span>
            </div>

            <p className="stats-footnote">
              Download counts and asset details are reported by GitHub Releases
              and refresh every 30 minutes.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
