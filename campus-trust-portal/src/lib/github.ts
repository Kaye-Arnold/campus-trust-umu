/**
 * GitHub Releases sync engine for the CampusTrust portal.
 *
 * - Queries https://api.github.com/repos/{owner}/{repo}/releases with ISR
 *   caching (revalidate: 1800 — 30 minutes).
 * - Sends `Authorization: Bearer <GITHUB_TOKEN>` when a server-side token is
 *   configured (higher rate limits; never exposed to the browser).
 * - Drafts are filtered out; the newest stable release is the primary
 *   release, falling back to the newest prerelease when no stable exists.
 * - Extracts `.apk` asset metadata and the SHA-256 checksum (from the
 *   API asset digest, the release body, or the `.sha256` asset contents).
 * - Never throws: 0 releases, 404s, rate limits and network errors all fall
 *   back to the public GitHub Releases page.
 */

import { cacheLife } from "next/cache";

const OWNER = process.env.NEXT_PUBLIC_GITHUB_OWNER ?? "Kaye-Arnold";
const REPO = process.env.NEXT_PUBLIC_GITHUB_REPO ?? "campus-trust-umu";

export const REPO_URL = `https://github.com/${OWNER}/${REPO}`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const FALLBACK_URL = `${REPO_URL}/releases`;

const API_RELEASES_URL = `https://api.github.com/repos/${OWNER}/${REPO}/releases?per_page=30`;
const REVALIDATE_SECONDS = 1800; // ISR: 30 minutes

/* ── Types ──────────────────────────────────────────────────────────── */

export interface ApkAsset {
  name: string;
  downloadUrl: string;
  sizeBytes: number;
  sizeFormatted: string;
  downloadCount: number;
  updatedAt: string;
}

export interface ChecksumInfo {
  fileName: string;
  downloadUrl: string;
  /** 64-hex SHA-256 of the APK, when readable from the body or the asset. */
  sha256: string | null;
}

export interface ReleaseEntry {
  id: number;
  tagName: string;
  name: string;
  publishedAt: string;
  prerelease: boolean;
  body: string;
  htmlUrl: string;
  apk: ApkAsset | null;
  checksum: ChecksumInfo | null;
}

export interface ReleaseStats {
  releaseCount: number;
  totalDownloads: number;
  latestApkSizeFormatted: string | null;
  checksumPublished: boolean;
}

export interface PortalData {
  /** false → live data unavailable; UI links out to GitHub Releases. */
  ok: boolean;
  /** Newest stable release, or newest prerelease when no stable exists. */
  current: ReleaseEntry | null;
  /** All non-draft releases, newest first. */
  releases: ReleaseEntry[];
  stats: ReleaseStats;
  fallbackUrl: string;
}

/* ── Raw GitHub REST shapes (subset) ────────────────────────────────── */

interface GhAsset {
  id: number;
  name: string;
  browser_download_url: string;
  size: number;
  download_count: number;
  updated_at: string;
  /** GitHub-computed hash of the asset bytes, e.g. "sha256:<hex>". */
  digest?: string | null;
}

interface GhRelease {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  assets: GhAsset[];
}

/* ── Helpers ────────────────────────────────────────────────────────── */

/** 1024-based, GitHub-style ("50.6 MB"), tabular friendly. */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  return `${(mb / 1024).toFixed(1)} GB`;
}

/** Absolute date — ui-cheatsheet rule: never relative ages on old stamps. */
export function formatReleaseDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

const SHA256_RE = /\b[a-fA-F0-9]{64}\b/;

function pickApkAsset(assets: GhAsset[]): ApkAsset | null {
  const asset = assets.find((a) => /\.apk$/i.test(a.name));
  if (!asset) return null;
  return {
    name: asset.name,
    downloadUrl: asset.browser_download_url,
    sizeBytes: asset.size,
    sizeFormatted: formatBytes(asset.size),
    downloadCount: asset.download_count,
    updatedAt: asset.updated_at,
  };
}

function pickChecksumAsset(assets: GhAsset[]): ChecksumInfo | null {
  const asset = assets.find((a) => /\.sha256$/i.test(a.name));
  if (!asset) return null;
  return {
    fileName: asset.name,
    downloadUrl: asset.browser_download_url,
    sha256: null,
  };
}

/** Read the `.sha256` file contents ("<hash>  <filename>") → the hash. */
async function readChecksumFile(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: "text/plain" },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const text = await res.text();
    const match = text.match(SHA256_RE);
    return match ? match[0].toLowerCase() : null;
  } catch {
    return null; // asset CDN unreachable (or blocked) — degrade gracefully
  }
}

function parseRelease(raw: GhRelease): ReleaseEntry {
  const rawAssets = raw.assets ?? [];
  const apk = pickApkAsset(rawAssets);
  const checksum = pickChecksumAsset(rawAssets);
  const body = raw.body ?? "";
  const publishedAt = raw.published_at ?? new Date(0).toISOString();

  // Cheapest + most authoritative checksum source first: GitHub's digest of
  // the APK asset itself (hash of the exact bytes a user downloads).
  const apkDigest = rawAssets
    .find((a) => /\.apk$/i.test(a.name))
    ?.digest?.replace(/^sha256:/i, "")
    .toLowerCase();
  if (checksum && apkDigest && SHA256_RE.test(apkDigest)) {
    checksum.sha256 = apkDigest;
  }

  return {
    id: raw.id,
    tagName: raw.tag_name,
    name: raw.name ?? raw.tag_name,
    publishedAt,
    prerelease: raw.prerelease === true,
    body,
    htmlUrl: raw.html_url,
    apk,
    checksum,
  };
}

const EMPTY_STATS: ReleaseStats = {
  releaseCount: 0,
  totalDownloads: 0,
  latestApkSizeFormatted: null,
  checksumPublished: false,
};

function fallbackData(): PortalData {
  return {
    ok: false,
    current: null,
    releases: [],
    stats: EMPTY_STATS,
    fallbackUrl: FALLBACK_URL,
  };
}

/* ── Main entry point ───────────────────────────────────────────────── */

export async function getPortalData(): Promise<PortalData> {
  "use cache";
  // Next 16 Cache Components ISR: serve for 30 minutes, refresh in the
  // background — the equivalent of `revalidate: 1800` on the route.
  cacheLife({ stale: 1800, revalidate: 1800, expire: 2592000 });

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "campus-trust-portal",
      "X-GitHub-Api-Version": "2022-11-28",
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(API_RELEASES_URL, {
      headers,
      next: { revalidate: REVALIDATE_SECONDS },
    });

    // 404 (missing repo), 403/429 (rate limit), 5xx — degrade gracefully.
    if (!res.ok) return fallbackData();

    const payload: unknown = await res.json();
    if (!Array.isArray(payload)) return fallbackData();

    const releases = (payload as GhRelease[])
      .filter((r) => r && r.draft !== true)
      .sort(
        (a, b) =>
          Date.parse(b.published_at ?? "") - Date.parse(a.published_at ?? ""),
      )
      .map(parseRelease);

    if (releases.length === 0) return fallbackData();

    // Primary = newest stable; fall back to newest prerelease.
    const current =
      releases.find((r) => !r.prerelease) ??
      releases.find((r) => r.prerelease) ??
      null;

    // Resolve remaining checksums: APK asset digest (set in parseRelease)
    // → release body → the .sha256 asset contents.
    await Promise.all(
      releases.map(async (release) => {
        if (!release.checksum || release.checksum.sha256) return;
        const fromBody = SHA256_RE.exec(release.body);
        release.checksum.sha256 = fromBody
          ? fromBody[0].toLowerCase()
          : await readChecksumFile(release.checksum.downloadUrl);
      }),
    );

    const stats: ReleaseStats = {
      releaseCount: releases.length,
      totalDownloads: releases.reduce(
        (sum, r) => sum + (r.apk?.downloadCount ?? 0),
        0,
      ),
      latestApkSizeFormatted: current?.apk?.sizeFormatted ?? null,
      checksumPublished: current?.checksum != null,
    };

    return { ok: true, current, releases, stats, fallbackUrl: FALLBACK_URL };
  } catch {
    return fallbackData(); // network errors — never throw
  }
}
