import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/site";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd, getOrganizationSchema } from "@/components/seo/JsonLd";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.baseUrl),
  title: {
    default: SITE_META.defaultTitle,
    template: "%s | Annamar Construction",
  },
  description: SITE_META.defaultDescription,
  keywords: [
    "Annamar Construction",
    "Construction Company",
    "Building Construction Services",
    "Residential Construction",
    "Commercial Construction",
    "House Construction",
    "Architectural Design",
    "Construction Contractors",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Annamar Construction",
    title: SITE_META.defaultTitle,
    description: SITE_META.defaultDescription,
    url: SITE_META.baseUrl,
    images: [
      {
        url: SITE_META.ogImage,
        width: 1200,
        height: 630,
        alt: "Annamar Construction cantilevered concrete and glass architectural residence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.defaultTitle,
    description: SITE_META.defaultDescription,
    images: [SITE_META.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#111210] text-[#f4f1ec] antialiased">
        <JsonLd data={getOrganizationSchema()} />
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
