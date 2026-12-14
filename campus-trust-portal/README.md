# CampusTrust Portal

Official **download & release history** website for the
[`Kaye-Arnold/campus-trust-umu`](https://github.com/Kaye-Arnold/campus-trust-umu)
Android app — built with Next.js (App Router), TypeScript, and Tailwind CSS v4.

Live data comes straight from the GitHub Releases API (ISR, revalidated every
30 minutes): APK assets, file sizes, download counts, release notes, and the
published SHA-256 checksum files.

## Branding (extracted from the Flutter app)

| Token | Value | Source |
| --- | --- | --- |
| Background | `#0F172A` deep midnight | `AppColors.bgPrimary` |
| Surface | `#1E293B` | `AppColors.bgSurface` |
| Primary | `#FF5722` vibrant orange | `AppColors.primary` |
| Primary pressed | `#E64A19` | `AppColors.primaryDark` |
| Icon circle | `#3D1A0A` | `AppColors.primaryMuted` |
| Text | `#FFFFFF` / `#94A3B8` / `#475569` | `AppColors.text*` |
| Border | `#334155` | `AppColors.border` |
| Accent amber | `#F5A623` | `AppColors.featuredIllustration` |
| Type | **Poppins** (400–800) | `GoogleFonts.poppinsTextTheme` |

## Environment variables

Copy `.env.example` to `.env.local`:

```bash
NEXT_PUBLIC_GITHUB_OWNER=Kaye-Arnold   # repo owner (public repo needs no token)
NEXT_PUBLIC_GITHUB_REPO=campus-trust-umu
GITHUB_TOKEN=                          # optional, server-side only: 5,000 req/hr
```

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # eslint
npm run build    # production build
```

> **Sandbox note:** in environments where Node's CA store doesn't trust the
> GitHub API certificate chain, prefix the build with
> `NODE_EXTRA_CA_CERTS=/etc/ssl/certs/ca-certificates.crt` so the prerender
> captures live release data (the build succeeds either way — it falls back
> to the public Releases page).

## Deployment

Works on any Node host (Vercel recommended). Set the three variables above in
the project settings — no other configuration is required. Without
`GITHUB_TOKEN` the portal still works (60 API requests/hour per IP, which the
30-minute ISR cache stays well under).

## Reference skills

Design and motion follow the guidance in
[`Kaye-Arnold/skills`](https://github.com/Kaye-Arnold/skills) (`animate`,
`mobile-native`, `ui-cheatsheet`) and
[`Kaye-Arnold/claude-frontend-skills`](https://github.com/Kaye-Arnold/claude-frontend-skills)
(`distinctive-frontend`).
