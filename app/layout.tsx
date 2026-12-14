
  import type { Metadata } from "next";
  import { Geist, Geist_Mono } from "next/font/google";
  import { Analytics } from "@vercel/analytics/next";
  import { SpeedInsights } from "@vercel/speed-insights/next";
  import ScrollToTopOnReload from "./components/ScrollToTopOnReload";
  import "./globals.css";

  const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
  });

  const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
  });

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://sly-digital.vercel.app/#website",
        name: "Sly Digital",
        url: "https://sly-digital.vercel.app/",
        description:
          "Web development, frontend development, UI design and graphic design by Sylvester Edmonds.",
        publisher: {
          "@id": "https://sly-digital.vercel.app/#organization",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://sly-digital.vercel.app/#organization",
        name: "Sly Digital",
        url: "https://sly-digital.vercel.app/",
        founder: {
          "@id": "https://sly-digital.vercel.app/#person",
        },
      },
      {
        "@type": "Person",
        "@id": "https://sly-digital.vercel.app/#person",
        name: "Sylvester Edmonds",
        url: "https://sly-digital.vercel.app/",
        jobTitle:
          "IT Technical Support Officer, Frontend Developer and UI Designer",
        sameAs: [
          "https://github.com/sledmonds18",
        ],
      },
    ],
  };

  export const metadata: Metadata = {
    metadataBase: new URL("https://sly-digital.vercel.app"),

    verification: {
      google: "dr_9iLVuLuUREa6hVF3JxBw0h0NeBq6vmE_H7f5K72w",
    },

    title: {
      default: "Sly Digital | Web Development & Digital Design",
      template: "%s | Sly Digital",
    },

    description:
      "Sly Digital is the creative digital brand of Sylvester Edmonds, focused on frontend development, web design, UI design and graphic design. Explore projects, services and digital experiences.",

    applicationName: "Sly Digital",
    authors: [{ name: "Sylvester Edmonds" }],
    creator: "Sylvester Edmonds",
    publisher: "Sly Digital",

    alternates: {
      canonical: "/",
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },

    openGraph: {
      title: "Sly Digital | Web Development & Digital Design",
      description:
        "Explore Sly Digital, the creative digital brand of Sylvester Edmonds, featuring web development, UI design and graphic design.",
      url: "/",
      siteName: "Sly Digital",
      locale: "en_GH",
      type: "website",
    },

    twitter: {
      card: "summary",
      title: "Sly Digital | Web Development & Digital Design",
      description:
        "Discover the digital projects, services and creative work of Sylvester Edmonds.",
    },

    icons: {
      icon: "/favicon.ico",
    },
  };

  export default function RootLayout({
    children,
  }: LayoutProps<"/">) {
    return (
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
            }}
          />

          <ScrollToTopOnReload />
          {children}
          <Analytics />
          <SpeedInsights />
        </body>
      </html>
    );
  }
