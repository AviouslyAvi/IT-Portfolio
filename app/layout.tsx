import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avi Ben-Abram — Systems, Signal, Sound",
  description:
    "IT Systems Administrator and music producer based in Baltimore. Foundation-scale identity, endpoint, and network operations. Home-lab operator.",
  metadataBase: new URL("https://it.imavious.org"),
  openGraph: {
    title: "Avi Ben-Abram — imavious",
    description:
      "Foundation-scale IT operator. Music producer. Home-lab builder. Baltimore.",
    url: "https://it.imavious.org",
    siteName: "imavious",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avi Ben-Abram — Systems, Signal, Sound",
    description:
      "Foundation-scale IT operator. Music producer. Home-lab builder. Baltimore.",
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
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-signal focus:px-3 focus:py-2 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-wider focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
