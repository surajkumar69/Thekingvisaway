import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { OFFICES, SITE_META } from "@/data/business";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StaticChatbot } from "@/components/StaticChatbot";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.domain),
  title: {
    default: "The King Visa Way — Global Visa Consultancy & Immigration Guidance",
    template: "%s | The King Visa Way",
  },
  description:
    "Honest, transparent, and ethical visa guidance for Australia, Canada, United Kingdom, New Zealand, Schengen Area (29 countries), Dubai, Singapore, and Malaysia. Offices in Edmonton (Canada), Ludhiana, and Chandigarh.",
  keywords: [
    "The King Visa Way",
    "visa consultancy",
    "Australia visitor visa",
    "Canada visa guidance",
    "Schengen visa",
    "study visa guidance",
    "Edmonton visa consultant",
    "Ludhiana visa consultancy",
    "Chandigarh visa consultancy",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_META.domain,
    siteName: "The King Visa Way",
    title: "The King Visa Way — Your Global Visa Consultancy Partner",
    description:
      "Explore the world with confidence. Professional guidance for international visa applications, documentation, and travel plans.",
    images: [{ url: "/images/destinations/australia.jpg", width: 1200, height: 630 }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_META.displayName,
  url: SITE_META.domain,
  logo: `${SITE_META.domain}${SITE_META.logoPath}`,
  sameAs: [SITE_META.instagramUrl, SITE_META.youtubeChannelUrl],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+1-825-773-2513",
      email: "info@thekingvisawaycanada.com",
      contactType: "customer service",
      areaServed: "CA",
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-86997-37035",
      email: "info@thekingvisaway.com",
      contactType: "customer service",
      areaServed: "IN",
    },
  ],
  department: OFFICES.map((o) => ({
    "@type": "LocalBusiness",
    name: `${SITE_META.displayName} — ${o.title}`,
    telephone: o.phoneDisplay,
    email: o.email,
    address: o.fullAddress,
    openingHours: "Mo-Sa 10:00-18:00",
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-white text-ink font-sans antialiased selection:bg-[#0B5ED7]/15 selection:text-[#062551]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <Preloader />
          <Navbar />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <StaticChatbot />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
