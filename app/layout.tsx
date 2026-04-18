import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avi Ben-Abram — Systems, Signal, Sound",
  description:
    "IT Systems Administrator and audio plugin developer. Foundation-scale identity, endpoint, and network operations by day. C++ DSP and self-hosted infrastructure by night.",
  metadataBase: new URL("https://imavious.org"),
  openGraph: {
    title: "Avi Ben-Abram — imavious",
    description:
      "Foundation-scale IT operator. C++ audio plugin developer. Baltimore.",
    url: "https://imavious.org",
    siteName: "imavious",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="bg-ink text-bone antialiased selection:bg-signal selection:text-ink">
        {children}
      </body>
    </html>
  );
}
