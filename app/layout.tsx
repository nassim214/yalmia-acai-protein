import type { Metadata, Viewport } from "next";
import { Alexandria, Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
  display: "swap"
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"]
});

const alexandria = Alexandria({
  subsets: ["arabic"],
  variable: "--font-alexandria",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://delavu-acai-protein.example"),
  title: "Moncef Brasil Pro | منتجات احترافية للعناية بالشعر",
  description:
    "Moncef Brasil Pro، متجر متخصص في المنتجات الاحترافية للعناية بالشعر. اكتشفي De La Vu Açaí Protein بحجمي 120ml و1L.",
  keywords: ["Moncef Brasil Pro", "moncef_brasil_pro", "De La Vu", "Açaí", "بروتين الشعر", "تنعيم الشعر", "كيراتين", "منتج شعر", "1000ml"],
  openGraph: {
    title: "Moncef Brasil Pro | De La Vu Açaí Protein",
    description: "بروتين احترافي للشعر بخلاصة الأساي، البروتين والكيراتين.",
    type: "website",
    locale: "ar_MA",
    images: ["/images/og-acai.svg"]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${ibmPlexArabic.variable} ${alexandria.variable}`}>
      <body>{children}</body>
    </html>
  );
}
