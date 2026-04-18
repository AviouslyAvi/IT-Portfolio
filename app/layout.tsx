import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avi Ben-Abram — Systems, Signal, Sound",
  description:
    "IT Systems Administrator and music producer based in Baltimore. Foundation-scale identity, endpoint, and network operations. Home-lab operator.",
  metadataBase: new URL("https://imavious.org"),
  openGraph: {
    title: "Avi Ben-Abram — imavious",
    description:
      "Foundation-scale IT operator. Music producer. Home-lab builder. Baltimore.",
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
