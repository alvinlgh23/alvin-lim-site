import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";
import { Shortcuts } from "@/components/site/Shortcuts";

const display = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

/* Google Sans Flex is not in next/font's list yet, so it loads from Google Fonts directly.
   It is the site's one sans: --font-grotesk and --font-body both point at it (globals.css). */
const GOOGLE_SANS_FLEX = "https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600&display=swap";

export const metadata: Metadata = {
  title: "Alvin Lim",
  description:
    "A curiosity about how things work — and how they could work better. Research, technology, financial markets, academic transitions, and field notes by Alvin Lim."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={display.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_SANS_FLEX} />
      </head>
      <body className="antialiased selection:bg-ink selection:text-ivory">
        {children}
        <Shortcuts />
      </body>
    </html>
  );
}
