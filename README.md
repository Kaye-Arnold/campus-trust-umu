<a id="top"></a>
<div align="center">
  <a href="https://github.com/Kaye-Arnold/campus-trust-umu">
    <img src="./assets/icons/app_icon.png" alt="CampusTrust app icon" width="104" />
  </a>  <h1>CampusTrust</h1>  <p>
    <strong>Find campus services. Make informed choices.</strong>
    <br />
    A trust-based local service finder for the Uganda Martyrs University community at Nkozi.
  </p>  <p>
    <a href="https://github.com/Kaye-Arnold/campus-trust-umu/releases/latest">Download Android APK</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/Kaye-Arnold/campus-trust-umu/releases">Release history</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/Kaye-Arnold/campus-trust-umu/issues">Report an issue</a>
  </p>  <p>
    <a href="https://github.com/Kaye-Arnold/campus-trust-umu/releases/latest">
      <img src="https://img.shields.io/github/v/release/Kaye-Arnold/campus-trust-umu?display_name=tag&style=for-the-badge&color=FF5722" alt="Latest release" />
    </a>
    <a href="https://github.com/Kaye-Arnold/campus-trust-umu/actions/workflows/release-apk.yml">
      <img src="https://github.com/Kaye-Arnold/campus-trust-umu/actions/workflows/release-apk.yml/badge.svg" alt="Android release workflow" />
    </a>
    <a href="https://github.com/Kaye-Arnold/campus-trust-umu/stargazers">
      <img src="https://img.shields.io/github/stars/Kaye-Arnold/campus-trust-umu?style=for-the-badge" alt="GitHub stars" />
    </a>
    <a href="https://github.com/Kaye-Arnold/campus-trust-umu/issues">
      <img src="https://img.shields.io/github/issues/Kaye-Arnold/campus-trust-umu?style=for-the-badge" alt="Open issues" />
    </a>
  </p>  <p>
    <img src="https://img.shields.io/badge/Flutter-Android-02569B?style=flat-square&logo=flutter&logoColor=white" alt="Flutter Android app" />
    <img src="https://img.shields.io/badge/Firebase-Authentication%20%26%20Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=111827" alt="Firebase Authentication and Firestore" />
    <img src="https://img.shields.io/badge/Next.js-Release%20portal-000000?style=flat-square&logo=nextdotjs" alt="Next.js release portal" />
  </p>
</div>Contents
- Overview
- Features
- Technology
- Download and releases
- Run the Android app
- Release portal
- Repository structure
- Contributing
Overview
CampusTrust helps students and members of the UMU Nkozi community discover local service providers, assess their profiles and feedback, then contact them directly. The Android app combines provider discovery with Google-authenticated community reviews.

Browsing does not require an account. Google sign-in is requested when a user submits a review.
Features
Discover	Evaluate	Connect
Browse electricians, plumbers, boda riders and peer tutors.	View provider photos, descriptions, average ratings and review history.	Call or message providers through WhatsApp from their profiles.
Search provider listings using indexed name prefixes.	Read community ratings and written feedback.	Sign in with Google to submit a 1–5 star rating and optional comment.
Technology
Area	Implementation
Android application	Flutter and Dart
Authentication	Firebase Authentication with Google Sign-In
Data	Cloud Firestore
State management	Provider
Download portal	Next.js App Router, React, TypeScript and Tailwind CSS v4
Release delivery	GitHub Actions and GitHub Releases
The repository contains both the mobile application and its companion release portal.
Download and releases
Download the latest stable APK

The release workflow publishes a universal Android APK with a SHA-256 checksum file. It also uploads per-ABI APK builds as workflow artifacts.

To publish a release, push a semantic version tag:
git tag v1.0.2
git push origin v1.0.2
The workflow validates the tag, runs Flutter analysis and tests, builds the APK variants, and publishes the universal APK with its checksum to GitHub Releases.
Run the Android app
Prerequisites
- Flutter SDK on the stable channel.
- Dart SDK compatible with the constraint in [pubspec.yaml](./pubspec.yaml).
- Android Studio or Android SDK command-line tools.
- JDK 17 for Android builds.
- A configured Firebase project.
Setup
git clone https://github.com/Kaye-Arnold/campus-trust-umu.git
cd campus-trust-umu

flutter doctor
flutter pub get
flutter run
Firebase is initialized through lib/firebase_options.dart and the Android Google Services configuration in android/app/. To connect a different Firebase project, generate matching FlutterFire options and replace the Android service configuration with your own project files.
Checks and local build
flutter analyze
flutter test
flutter build apk --release
Release portal
The campus-trust-portal/ directory contains the companion download and release-history website. It reads release assets, APK sizes, download counts, release notes and checksum information from the GitHub Releases API. Data is revalidated every 30 minutes; the GitHub Releases page remains the fallback when live API data is unavailable.
Run locally
cd campus-trust-portal
npm ci
npm run dev
The portal uses the defaults in .env.example. For local overrides, copy that file to .env.local and edit the values. GITHUB_TOKEN is optional and must remain server-side; never expose it through a NEXT_PUBLIC_ variable or commit it.
Validate and build
npm run lint
npm run typecheck
npm run build
For Vercel deployment, set the project root directory to campus-trust-portal.
Repository structure
.
├── android/                  # Android platform and release configuration
├── assets/icons/             # App icon and splash artwork
├── campus-trust-portal/      # Next.js download and release-history site
├── integration_test/         # Device integration tests
├── lib/                      # Flutter application source
│   ├── models/
│   ├── providers/
│   ├── screens/
│   ├── services/
│   ├── theme/
│   ├── utils/
│   └── widgets/
├── test/                     # Flutter unit tests
├── .github/workflows/        # Android release automation
├── firebase.json
├── firestore.rules
└── pubspec.yaml
Contributing
Bug reports and focused improvements are welcome. Please open an issue before substantial changes, and include the checks you ran when submitting a pull request.
<div align="center">
  <sub>Built for the UMU Nkozi community · <a href="#top">Back to top</a></sub>
</div>
