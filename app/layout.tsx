import type { Metadata } from "next";
import "./globals.css";
import { googleSansFlex, googleSansFlexMath } from "./fonts/google-sans-flex";
import { Shortcuts } from "@/components/site/Shortcuts";
import { SITE_URL } from "@/lib/site";

/* Pages set only their own title and description; everything else is shared from here.
   Next replaces `openGraph` as a whole, so a page that sets its own would lose the image. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Alvin Lim | Economics and markets, Universiti Malaya", template: "%s | Alvin Lim" },
  description:
    "Alvin Lim studies applied economics at Universiti Malaya. Live market models on the Singapore dollar, Korea's exports and US equities, and the story behind them.",
  // "./" resolves to each page's own path.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Alvin Lim",
    url: "./",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Alvin Lim. Economics, Universiti Malaya. Live market models and research on FX and equities."
      }
    ]
  },
  twitter: { card: "summary_large_image" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${googleSansFlex.variable} ${googleSansFlexMath.variable}`}>
      <body className="antialiased selection:bg-ink selection:text-ivory">
        {children}
        <Shortcuts />
      </body>
    </html>
  );
}
