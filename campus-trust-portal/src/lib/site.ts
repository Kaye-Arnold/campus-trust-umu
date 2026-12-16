/**
 * Site-wide constants shared by server and client modules.
 *
 * Split out of `lib/github.ts` so client components (e.g. Header) can use
 * the fallback URLs without pulling in `next/cache` or server-only code.
 * Values come from the NEXT_PUBLIC_* env vars, which are safe to inline
 * into the browser bundle.
 */

const OWNER = process.env.NEXT_PUBLIC_GITHUB_OWNER ?? "Kaye-Arnold";
const REPO = process.env.NEXT_PUBLIC_GITHUB_REPO ?? "campus-trust-umu";

export const REPO_URL = `https://github.com/${OWNER}/${REPO}`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const FALLBACK_URL = `${REPO_URL}/releases`;

export { OWNER, REPO };
