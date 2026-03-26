import type { Metadata } from "next";
import { Inter, Urbanist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/shared/WhatsAppFab";
import { Analytics } from "@vercel/analytics/react"; // Import Vercel Analytics

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.baogsystems.com"),
  icons: {
    icon: "/images/logo1.svg",
    shortcut: "/images/logo1.svg",
    apple: "/images/logo1.svg",
  },
  title: "BaOgsystems - Soluciones Digitales de Vanguardia",
  description:
    "Creamos experiencias digitales impactantes con tecnología de punta. Desarrollo web, consultoría y más.",
  keywords: [
    "BaOgsystems",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Desarrollo Web",
    "Neon Design",
  ],
  authors: [{ name: "BaOgsystems" }],
  openGraph: {
    title: "BaOgsystems - Soluciones Digitales de Vanguardia",
    description:
      "Creamos experiencias digitales impactantes con tecnología de punta. Desarrollo web, consultoría y más.",
    url: "https://www.baogsystems.com",
    siteName: "BaOgsystems",
    images: [
      {
        url: "https://www.baogsystems.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BaOgsystems - Soluciones Digitales",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BaOgsystems - Soluciones Digitales de Vanguardia",
    description:
      "Creamos experiencias digitales impactantes con tecnología de punta. Desarrollo web, consultoría y más.",
    images: ["https://www.baogsystems.com/twitter-image.jpg"],
    creator: "@baogsystems",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const whatsappPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BaOgsystems",
    url: "https://www.baogsystems.com",
    logo: "https://www.baogsystems.com/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${whatsappPhone}`,
      contactType: "customer service",
    },
    sameAs: ["https://twitter.com/baogsystems", "https://linkedin.com/company/baogsystems"],
  };

  return (
    <html lang="es" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${urbanist.variable} font-sans antialiased min-h-screen bg-background text-foreground flex flex-col`}
      >
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          Saltar al contenido principal
        </a>
        <Navbar />
        <main id="contenido-principal" className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppFab />
        <Analytics />
      </body>
    </html>
  );
}
