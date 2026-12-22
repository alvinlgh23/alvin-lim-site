import type { Metadata } from "next";
import { LinkRow, PageIntro, PageShell, TextLink } from "@/components/Gallery";

/* Exported as out/404.html, which Cloudflare Pages serves for any address that does not exist.
   It must not claim to be a copy of a real page, so it drops the canonical and share tags from the layout.
   Next marks it noindex by itself. */
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
  alternates: { canonical: null },
  openGraph: null,
  twitter: null
};

export default function NotFound() {
  return (
    <PageShell>
      <PageIntro eyebrow="404" title="This page does not exist.">
        <LinkRow>
          <TextLink href="/">Home</TextLink>
          <TextLink href="/research">Research</TextLink>
          <TextLink href="/journey">Journey</TextLink>
        </LinkRow>
      </PageIntro>
    </PageShell>
  );
}
