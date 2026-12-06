import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import { Notifications } from "@/components/notifications";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SLOGAN,
  SITE_TITLE,
  SITE_URL,
} from "@/config/site";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    // Other pages set just their own name, such as "About us".
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "finance",
  keywords: [
    "StackVest",
    "invest in US stocks from Nigeria",
    "ETF investing Nigeria",
    "send money Nigeria",
    "receive money from abroad in naira",
    "pay bills online Nigeria",
    "pay tax online Nigeria",
    "credit check Nigeria",
  ],
  // Titles, descriptions and URLs are left out so that each page's own
  // are used in its share card, not the home page's.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
};

/** Tells search engines who runs the site, for richer results. */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/stackvest-favicon.png`,
      slogan: SITE_SLOGAN,
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-NG",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Links to a section on the same page (like "See open roles") glide
      // there, unless the visitor prefers less motion. data-scroll-behavior
      // lets Next.js skip the glide when changing pages.
      data-scroll-behavior="smooth"
      className={`${bricolageGrotesque.variable} ${geistMono.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          // Escaping "<" stops the JSON from ever closing the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Notifications />
      </body>
    </html>
  );
}
