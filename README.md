<a id="top"></a>

<div align="center">

<img src="./docs/assets/banner.svg" alt="CampusTrust: find campus services you can trust. An Android app for the Uganda Martyrs University community." width="100%" />

<br /><br />

<a href="https://github.com/Kaye-Arnold/campus-trust-umu/releases/latest"><img src="https://img.shields.io/badge/Download-Android_APK-FF5722?style=for-the-badge&logo=android&logoColor=white" alt="Download the Android APK" height="40" /></a>
<a href="https://campus-trust-portal.vercel.app/"><img src="https://img.shields.io/badge/Visit-Release_website-0F172A?style=for-the-badge&logo=vercel&logoColor=white" alt="Visit the release website" height="40" /></a>

<br /><br />

<a href="https://github.com/Kaye-Arnold/campus-trust-umu/releases/latest"><img src="https://img.shields.io/github/v/release/Kaye-Arnold/campus-trust-umu?style=for-the-badge&color=FF5722" alt="Latest release" /></a>
<img src="https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white" alt="Flutter" />
<img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" />
<img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />

<p>
  <a href="#see-it-in-action"><strong>See it in action</strong></a> &nbsp;·&nbsp;
  <a href="#how-it-works">How it works</a> &nbsp;·&nbsp;
  <a href="#screens">Screens</a> &nbsp;·&nbsp;
  <a href="#install">Install</a> &nbsp;·&nbsp;
  <a href="#for-developers">For developers</a>
</p>

</div>

## See It In Action

<div align="center">
<img src="./docs/assets/app-tour.gif" alt="Animated tour of the splash, home, provider profile and review designs" width="760" />
<br />
<sub>Design mockups with sample names and reviews. The released app may differ in detail.</sub>
</div>

## Why CampusTrust

Finding a plumber or a boda rider near campus usually means asking around. CampusTrust helps students and members of the UMU Nkozi community find local service providers, read what others experienced, and contact them directly.

<table>
<tr>
<td align="center" width="25%" valign="top"><img src="./docs/assets/icons/search.svg" width="40" height="40" alt="" /><br /><br /><strong>Find fast</strong><br /><sub>Electricians, plumbers, boda riders, peer tutors and general fundis in one place.</sub></td>
<td align="center" width="25%" valign="top"><img src="./docs/assets/icons/star.svg" width="40" height="40" alt="" /><br /><br /><strong>See what others say</strong><br /><sub>Ratings and written reviews on each provider profile.</sub></td>
<td align="center" width="25%" valign="top"><img src="./docs/assets/icons/message-circle.svg" width="40" height="40" alt="" /><br /><br /><strong>Contact directly</strong><br /><sub>Call or message on WhatsApp straight from the profile.</sub></td>
<td align="center" width="25%" valign="top"><img src="./docs/assets/icons/user-round-check.svg" width="40" height="40" alt="" /><br /><br /><strong>No account to browse</strong><br /><sub>Google sign-in is only asked for when you post a review.</sub></td>
</tr>
</table>

## How It Works

<div align="center">
<img src="./docs/assets/how-it-works.svg" alt="Find, check, contact, review" width="100%" />
</div>

Service providers can ask to be listed through the [application form](https://tally.so/r/5B2K8v).

<p align="right"><a href="#top">Back to top</a></p>

## Screens

<table>
<tr>
<td align="center" width="25%"><img src="./docs/assets/frame-splash.png" alt="Splash design" width="200" /><br /><strong>Splash</strong></td>
<td align="center" width="25%"><img src="./docs/assets/frame-home.png" alt="Home design" width="200" /><br /><strong>Home</strong></td>
<td align="center" width="25%"><img src="./docs/assets/frame-provider-profile.png" alt="Provider profile design" width="200" /><br /><strong>Provider profile</strong></td>
<td align="center" width="25%"><img src="./docs/assets/frame-write-review.png" alt="Write a review design" width="200" /><br /><strong>Write a review</strong></td>
</tr>
</table>

<sub>Design mockups with sample data. The splash screen is a proposed design and is not in the released app.</sub>

## Install

1. Open the [latest release](https://github.com/Kaye-Arnold/campus-trust-umu/releases/latest) on your Android phone and download the `.apk` file.
2. When Android asks, allow installs from your browser.
3. Open CampusTrust and start browsing.

The published APK is built for 64-bit ARM (arm64-v8a) phones. Each release includes a `.sha256` file to check the download:

```sh
sha256sum -c CampusTrust-<version>.apk.sha256
```

<p align="right"><a href="#top">Back to top</a></p>

## For Developers

| Area | Implementation |
|---|---|
| Android app | Flutter and Dart |
| Sign-in | Firebase Authentication with Google Sign-In |
| Data | Cloud Firestore |
| State management | Provider |
| Release website | Next.js App Router, React, TypeScript, Tailwind CSS v4 |
| Releases | GitHub Actions and GitHub Releases |

<details>
<summary><strong>Run the Android app</strong></summary>
<br />

**Prerequisites:** Flutter SDK (stable), a Dart SDK matching [pubspec.yaml](./pubspec.yaml), Android Studio or command-line tools, JDK 17, and a configured Firebase project.

```sh
git clone https://github.com/Kaye-Arnold/campus-trust-umu.git
cd campus-trust-umu
flutter doctor
flutter pub get
flutter run
```

Firebase is initialised through `lib/firebase_options.dart` and the Google Services file in `android/app/`. To use your own Firebase project, generate matching FlutterFire options and replace those files.

```sh
flutter analyze
flutter test
flutter build apk --release
```

</details>

<details>
<summary><strong>Run the release website</strong></summary>
<br />

The `campus-trust-portal/` folder holds the download and release-history site. It reads release details from the GitHub Releases API and refreshes them every 30 minutes.

```sh
cd campus-trust-portal
npm ci
npm run dev
```

Defaults are in `.env.example`; copy it to `.env.local` to override them. `GITHUB_TOKEN` is optional and must stay server-side: never expose it through a `NEXT_PUBLIC_` variable or commit it.

```sh
npm run lint
npm run typecheck
npm run build
```

On Vercel, set the project root directory to `campus-trust-portal`.

</details>

<details>
<summary><strong>Publish a release</strong></summary>
<br />

Push a semantic version tag:

```sh
git tag vMAJOR.MINOR.PATCH
git push origin vMAJOR.MINOR.PATCH
```

The workflow validates the tag, runs analysis and tests, builds the APKs, and publishes the main APK with its checksum. Per-ABI APKs are kept as workflow artifacts.

</details>

<details>
<summary><strong>Repository structure</strong></summary>
<br />

```text
.
├── android/                  Android platform and release configuration
├── assets/icons/             App icon and splash artwork
├── campus-trust-portal/      Download and release-history website
├── docs/                     README visuals and screen designs
├── integration_test/         Device integration tests
├── lib/                      Flutter source (models, providers, screens, services, theme, utils, widgets)
├── test/                     Flutter unit tests
├── .github/workflows/        Release automation
├── firestore.rules
└── pubspec.yaml
```

</details>

## Contributing

Bug reports and focused improvements are welcome. Please [open an issue](https://github.com/Kaye-Arnold/campus-trust-umu/issues) before substantial changes, and include the checks you ran when submitting a pull request.

<div align="center">
<sub>Built for the UMU Nkozi community</sub>
</div>

<p align="right"><a href="#top">Back to top</a></p>
