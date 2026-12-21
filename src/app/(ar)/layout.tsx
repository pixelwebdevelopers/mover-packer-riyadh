import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "@/styles/globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { StructuredData } from "@/components/StructuredData";
import { SiteShell } from "@/components/SiteShell";
import { SITE_CONFIG, getLanguageAlternates } from "@/config/site";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: "Movers Packer Riyadh | House, Villa & Office Shifting",
  description:
    "Trusted movers and packers in Riyadh for house shifting, villa relocation, office moving & furniture packing. Insured closed Dyna trucks. Call +966 53 047 4908.",
  authors: [{ name: "Movers Packer Riyadh" }],
  creator: "Movers Packer Riyadh",
  publisher: "Movers Packer Riyadh",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: getLanguageAlternates("", "en"),
  openGraph: {
    title: "Movers Packer Riyadh | Movers and Packers in Riyadh",
    description:
      "24/7 house shifting, villa movers, office relocation & furniture moving and packing in Riyadh with master carpenters and enclosed Dyna trucks. Call +966 53 047 4908.",
    url: SITE_CONFIG.baseUrl,
    siteName: "Movers Packer Riyadh",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-movers.jpg",
        width: 1200,
        height: 630,
        alt: "Movers Packer Riyadh Relocation Crew & Enclosed Dyna Truck",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Movers Packer Riyadh | 24/7 Movers & Packers",
    description: "Reliable house shifting, villa movers, and office relocation across all Riyadh districts and governorates.",
    images: ["/images/hero-movers.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function ArabicRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable}`}>
      <body className="antialiased selection:bg-brand-accent selection:text-slate-900 bg-surface-page">
        <StructuredData />
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
