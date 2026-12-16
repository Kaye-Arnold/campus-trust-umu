# Security Policy

## Reporting a vulnerability

Please report security issues privately using GitHub's
[private vulnerability reporting](https://github.com/Kaye-Arnold/campus-trust-umu/security/advisories/new)
for this repository. Do **not** open a public issue for a vulnerability.

We aim to acknowledge reports within 7 days and will coordinate a fix and
disclosure with you.

## Supported versions

Only the [latest release](https://github.com/Kaye-Arnold/campus-trust-umu/releases/latest)
receives fixes. Older versions are not patched.

## Installing safely

- Install the APK only from the official
  [GitHub Releases](https://github.com/Kaye-Arnold/campus-trust-umu/releases) page or the
  [release website](https://campus-trust-portal.vercel.app/).
- Verify the download against the `.sha256` file published next to every APK:

  ```sh
  sha256sum -c CampusTrust-<version>.apk.sha256
  ```

- If an install ever reports a certificate mismatch, do not sideload the file
  from wherever you got it; get the APK from the official release above.
