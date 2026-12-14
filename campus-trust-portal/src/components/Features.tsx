import type { ReleaseStats } from "@/lib/github";
import {
  ChatIcon,
  MoonIcon,
  ProfileIcon,
  SearchIcon,
  StarIcon,
  VerifiedIcon,
} from "./icons";

const FEATURES = [
  {
    icon: VerifiedIcon,
    title: "Verified providers",
    body: "Providers show up as Verified in their category — electricians, plumbers, boda riders, peer tutors and general fundis.",
  },
  {
    icon: SearchIcon,
    title: "Forgiving search",
    body: "Search verified campus services with fuzzy matching that still finds results when you mistype.",
  },
  {
    icon: StarIcon,
    title: "Ratings & reviews",
    body: "See every provider's average rating and review count — and leave your own review after signing in with Google.",
  },
  {
    icon: ChatIcon,
    title: "WhatsApp direct",
    body: "Message a provider straight on WhatsApp from their profile. One tap, no copying phone numbers.",
  },
  {
    icon: ProfileIcon,
    title: "Full profiles",
    body: "Bio, photo, category badge and the complete review history with relative timestamps.",
  },
  {
    icon: MoonIcon,
    title: "Built for campus",
    body: "A dark, portrait-first interface you can browse without an account — sign-in is only asked for when you post a review.",
  },
] as const;

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-bg-surface p-5">
      <dd className="text-2xl font-extrabold text-primary tabular-nums sm:text-3xl">
        {value}
      </dd>
      <dt className="mt-1.5 text-xs font-semibold tracking-wide text-ink-secondary uppercase">
        {label}
      </dt>
    </div>
  );
}

export function Features({ stats }: { stats: ReleaseStats }) {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
        Core features
      </p>
      <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
        What CampusTrust does
      </h2>
      <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
        The same feature set that ships inside the Android app — pulled from
        the source that builds the APK.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <article
            key={title}
            className="rounded-2xl border border-line bg-bg-surface p-6 transition duration-200 hover:border-primary/50"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-muted text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {body}
            </p>
          </article>
        ))}
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Releases" value={stats.releaseCount.toString()} />
        <Stat
          label="Latest APK"
          value={stats.latestApkSizeFormatted ?? "—"}
        />
        <Stat
          label="Total downloads"
          value={stats.totalDownloads.toLocaleString("en-GB")}
        />
        <Stat
          label="SHA-256 integrity"
          value={stats.checksumPublished ? "Published ✓" : "—"}
        />
      </dl>
    </section>
  );
}
