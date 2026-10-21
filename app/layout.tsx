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

export const metadata: Metadata = {
  title: "Sly Digital | Frontend Developer & IT Technical Support",
  description:
    "Sly Digital is the portfolio of Sly, an IT Technical Support Officer, Frontend Developer, UI Designer and Graphic Designer.",
  openGraph: {
    title: "Sly Digital | Frontend Developer & IT Technical Support",
    description:
      "Sly Digital is the portfolio of Sly, an IT Technical Support Officer, Frontend Developer, UI Designer and Graphic Designer.",
    siteName: "Sly Digital",
    type: "website",
    locale: "en_GH",
  },
  twitter: {
    card: "summary",
    title: "Sly Digital | Frontend Developer & IT Technical Support",
    description:
      "Sly Digital is the portfolio of Sly, an IT Technical Support Officer, Frontend Developer, UI Designer and Graphic Designer.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollToTopOnReload />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
