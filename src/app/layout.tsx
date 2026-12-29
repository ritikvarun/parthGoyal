import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { siteInfo } from "@/data/portfolio";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Parth Goyal | Digital Marketer, SEO Specialist & E-commerce Executive",
  description:
    "Parth Goyal is a results-driven Digital Marketing Executive with 4+ years of experience in Technical SEO, Meta Ads, social media marketing, e-commerce growth, lead generation, and digital analytics.",
  authors: [{ name: "Parth Goyal" }],
  keywords: [
    "Parth Goyal",
    "Digital Marketer",
    "Digital Marketing Executive",
    "SEO Specialist",
    "Technical SEO",
    "Meta Ads",
    "PPC Campaign Management",
    "E-commerce Marketing",
    "Social Media Optimization",
    "Lead Generation",
    "Agra Digital Marketer",
    "Amazon Seller Central",
    "Flipkart Seller Hub",
  ],
  creator: "Parth Goyal",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Parth Goyal | Digital Marketer & SEO Specialist",
    description:
      "Results-driven Digital Marketing Executive with 4+ years of experience in SEO, Meta Ads, e-commerce marketplaces, lead generation, and analytics reporting.",
    siteName: "Parth Goyal Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parth Goyal | Digital Marketer & SEO Specialist",
    description:
      "Digital Marketing Executive specializing in Technical SEO, Meta Ads, e-commerce growth, and data-driven performance marketing.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteInfo.name,
  jobTitle: "Digital Marketer, SEO Specialist & E-commerce Executive",
  email: `mailto:${siteInfo.email}`,
  telephone: siteInfo.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteInfo.fullAddress,
    addressLocality: "Agra",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Technical SEO",
    "On-Page & Off-Page SEO",
    "Meta Ads",
    "PPC Campaign Management",
    "Social Media Optimization (SMO)",
    "E-commerce Marketing",
    "Lead Generation",
    "Digital Analytics & Reporting",
    "Microsoft Excel & Google Sheets Automation",
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||(!t&&window.matchMedia('(prefers-color-scheme: light)').matches)){document.documentElement.classList.add('light');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-text font-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:text-background focus:px-5 focus:py-2.5 focus:font-medium"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
