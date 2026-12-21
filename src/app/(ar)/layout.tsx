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
  title: "نقل عفش رياض | شركة Movers Packer Riyadh لنقل وتغليف الأثاث",
  description:
    "أفضل شركة نقل عفش رياض للمنازل والفلل والمكاتب. فك وتركيب غرف النوم والمطابخ، تغليف ثلاثي، ودينا مقفلة لجميع أحياء ومحافظات الرياض. اتصل: +966 53 047 4908.",
  authors: [{ name: "Movers Packer Riyadh" }],
  creator: "Movers Packer Riyadh",
  publisher: "Movers Packer Riyadh",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: getLanguageAlternates("", "ar"),
  openGraph: {
    title: "نقل عفش رياض | Movers Packer Riyadh لنقل الأثاث بأمان",
    description:
      "خدمة نقل عفش رياض 24 ساعة في العليا، الملز، النرجس، الياسمين وكافة أحياء ومحافظات الرياض مع ضمان شامل.",
    url: `${SITE_CONFIG.baseUrl}/ar`,
    siteName: "نقل عفش رياض",
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/images/hero-movers.jpg",
        width: 1200,
        height: 630,
        alt: "نقل عفش رياض - دينا نقل الأثاث وفريق العمل",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "نقل عفش رياض | دينا نقل أثاث مع الفك والتركيب",
    description: "نقل عفش رياض باحترافية عالية وأسعار تنافسية في جميع الأحياء والمحافظات.",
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
