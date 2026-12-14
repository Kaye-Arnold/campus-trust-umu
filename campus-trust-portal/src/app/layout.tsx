import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CampusTrust — Android APK Download & Release History",
    template: "%s · CampusTrust",
  },
  description:
    "CampusTrust — Trust-Based Local Service Finder for UMU Nkozi. Download the latest Android APK and browse the full release history.",
  applicationName: "CampusTrust",
  openGraph: {
    title: "CampusTrust | Official Android Downloads",
    description:
      "Official Android APK downloads and release history for CampusTrust UMU Nkozi.",
    type: "website",
    siteName: "CampusTrust",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // mobile-native: enables env(safe-area-inset-*)
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
    { media: "(prefers-color-scheme: light)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {/* Poppins is the app's typeface (GoogleFonts.poppins in the Flutter
            theme). Rendered as plain links so the build never depends on
            font-server network access; React hoists them into <head>.
            This is the root layout, so the font loads for every page. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- root layout: loads site-wide, not per-page */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
        />
        {children}
      </body>
    </html>
  );
}
