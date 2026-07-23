import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteTitle =
  "Hermann Keller GmbH Schreinerei | Innenausbau in Mainz-Laubenheim";
const siteDescription =
  "Hermann Keller Schreinerei und Innenausbau GmbH in Mainz-Laubenheim: Möbelbau, Maßanfertigungen, Innenausbau, Parkett, Türen und Holzarbeiten.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | Hermann Keller Schreinerei",
  },
  description: siteDescription,
  applicationName: "Hermann Keller Schreinerei",
  authors: [{ name: "Hermann Keller Schreinerei und Innenausbau GmbH" }],
  creator: "Hermann Keller Schreinerei und Innenausbau GmbH",
  publisher: "Hermann Keller Schreinerei und Innenausbau GmbH",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    title: siteTitle,
    description: siteDescription,
    siteName: "Hermann Keller Schreinerei",
    images: [
      {
        url: "/images/werkstatt-hero.png",
        width: 1792,
        height: 1024,
        alt: "Hochwertige Schreinerwerkstatt mit Holzmustern",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/werkstatt-hero.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#221711",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
