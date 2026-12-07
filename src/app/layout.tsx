import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = "https://www.huidobrodigital.cl";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.brand,
  description: site.hero.subtitle,
  alternates: { canonical: siteUrl },
  icons: { icon: site.logo.src },
  openGraph: {
    title: site.brand,
    description: site.hero.subtitle,
    url: siteUrl,
    siteName: site.brand,
    type: "website",
    locale: "es_CL",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: site.brand,
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={jakarta.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
