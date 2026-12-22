import localFont from "next/font/local";

/* Google Sans Flex, the site's one sans, hosted with the site. Licence: OFL.txt in this folder.
   Both files are the variable fonts (weights 400 to 600) that Google Fonts served the site before.

   latin.woff2 draws nearly everything and is preloaded. math.woff2 is here for one sign the site uses that
   Latin lacks, "≠", so it is limited to the comparison signs and only a page that shows one downloads it.
   Arrows and ticks are in neither file (nor in Google's symbols file): the system font draws them, as before.

   The stand-in shown while the font loads is declared in app/globals.css. */

export const googleSansFlex = localFont({
  src: "./latin.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-gsf",
  adjustFontFallback: false,
  declarations: [
    { prop: "font-stretch", value: "100%" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    }
  ]
});

export const googleSansFlexMath = localFont({
  src: "./math.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-gsf-math",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "font-stretch", value: "100%" },
    { prop: "unicode-range", value: "U+2248, U+2260, U+2264-2265" }
  ]
});
