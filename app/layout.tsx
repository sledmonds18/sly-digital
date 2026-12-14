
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

  const siteUrl = "https://sly-digital.vercel.app";

  export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),

    title: {
      default: "Sylvester Edmonds | Sly Digital",
      template: "%s | Sly Digital",
    },

    description:
      "The portfolio of Sylvester Edmonds, an IT Technical Support Officer, Frontend Developer, UI Designer and Graphic Designer. Founder of Sly Digital, with a Diploma in Information and Communication Technology from UPSA.",

    applicationName: "Sly Digital",

    authors: [
      {
        name: "Sylvester Edmonds",
        url: siteUrl,
      },
    ],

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
      title: "Sylvester Edmonds | Sly Digital",
      description:
        "Explore the portfolio of Sylvester Edmonds, showcasing frontend development, UI design, graphic design and IT technical support.",
      url: siteUrl,
      siteName: "Sly Digital",
      locale: "en_GH",
      type: "website",
    },

    twitter: {
      card: "summary",
      title: "Sylvester Edmonds | Sly Digital",
      description:
        "Portfolio of Sylvester Edmonds — Frontend Developer, UI Designer, Graphic Designer and IT Technical Support Officer.",
    },

    icons: {
      icon: "/favicon.ico",
    },
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Sly Digital",
        url: `${siteUrl}/`,
        description:
          "Sly Digital is the creative digital brand of Sylvester Edmonds, focused on frontend development, web design, UI design and graphic design.",
        inLanguage: "en-GH",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        creator: {
          "@id": `${siteUrl}/#person`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Sly Digital",
        url: `${siteUrl}/`,
        description:
          "A creative digital brand founded by Sylvester Edmonds, providing web development, UI design and graphic design services.",
        founder: {
          "@id": `${siteUrl}/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Sylvester Edmonds",
        url: `${siteUrl}/`,
        jobTitle:
          "IT Technical Support Officer, Frontend Developer, UI Designer and Graphic Designer",
        description:
          "Sylvester Edmonds is an IT professional and digital creative with a Diploma in Information and Communication Technology from the University of Professional Studies, Accra. He works across IT technical support, frontend development, UI design and graphic design.",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "University of Professional Studies, Accra",
          alternateName: "UPSA",
          url: "https://upsa.edu.gh/",
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Diploma",
          name: "Diploma in Information and Communication Technology",
          recognizedBy: {
            "@type": "CollegeOrUniversity",
            name: "University of Professional Studies, Accra",
          },
        },
        knowsAbout: [
          "Information and Communication Technology",
          "IT Technical Support",
          "Frontend Development",
          "Web Development",
          "HTML",
          "CSS",
          "JavaScript",
          "React",
          "Next.js",
          "UI Design",
          "Graphic Design",
          "Database Management",
          "Information Security",
        ],
        sameAs: [
          "https://github.com/sledmonds18",
          "https://www.linkedin.com/in/slyedmonds",
        ],
      },
    ],
  };

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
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
