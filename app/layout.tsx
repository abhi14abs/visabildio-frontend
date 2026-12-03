import type { Metadata } from "next";
import "./globals.css";
import "./studio.css";
import Navbar from "./components/SiteHeader";
import Footer from "./components/SiteFooter";
import AuthProvider from "./components/AuthProvider";
import ConditionalNavFooter from "./components/ConditionalNavFooter";
import Script from "next/script";
import ImageFallbackGuard from "./components/ImageFallbackGuard";

export const metadata: Metadata = {
  metadataBase: new URL("https://visabildio.de/"),
  title: {
    default: "Biometrisches Passbild & Visum-Foto Online | visabildio.de",
    // Page metadata owns its complete title; avoid appending the brand twice.
    template: "%s",
  },
  description:
    "Erstellen Sie biometrische Passbilder und Visum-Fotos online nach deutschen und internationalen Standards. Kostenlose KI-Prüfung, automatischer Zuschnitt und Druckvorlage.",

  authors: [{ name: "visabildio.de Team" }],
  creator: "visabildio.de",
  applicationName: "visabildio.de",
  publisher: "visabildio.de",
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
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "visabildio.de | Biometrisches Passbild & Visum-Foto Online",
    description:
      "Biometrische Passbilder, Personalausweis- und Visum-Fotos für Deutschland & 50+ Länder. Kostenlose Prüfung und sofortiger Download.",
    url: "https://visabildio.de/",
    siteName: "visabildio.de",
    images: [
      {
        url: "https://visabildio.de/opengraph-image",
        width: 1200,
        height: 630,
        alt: "visabildio.de - Biometrischer Passbild-Generator",
      },
    ],
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "visabildio.de | Biometrisches Passbild & Visum-Foto Online",
    description:
      "Professionelle biometrische Pass- & Visum-Fotos für Deutschland und 50+ Länder. Kostenlose Prüfung & DSGVO-konform.",
    images: ["https://visabildio.de/opengraph-image"],
  },
  verification: {
    other: {
      "msvalidate.01": "1B8797949A3980F0B9FD213BE80F8899",
    },
  },
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://visabildio.de/#organization",
      name: "visabildio.de",
      url: "https://visabildio.de/",
      logo: "https://visabildio.de/logo.png",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        email: "support@visabildio.de",
      },
      description:
        "KI-gestützter Generator für biometrische Passbilder und Visum-Fotos für Deutschland und über 50 Länder.",
    },
    {
      "@type": "WebSite",
      "@id": "https://visabildio.de/#website",
      url: "https://visabildio.de/",
      name: "visabildio.de",
      publisher: {
        "@id": "https://visabildio.de/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <meta name="msvalidate.01" content="1B8797949A3980F0B9FD213BE80F8899" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>

      <body
        suppressHydrationWarning
        className="antialiased bg-white text-slate-900"
      >
        <AuthProvider>
          <ImageFallbackGuard />
          <ConditionalNavFooter
            navbar={<Navbar />}
            footer={<Footer />}
          >
            {children}
          </ConditionalNavFooter>
        </AuthProvider>

        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            if (window.location.hostname === 'www.visabildio.de' || window.location.hostname === 'visabildio.de') {
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "ytuzrycgyd");
            }
          `}
        </Script>

        {/* Optional Google Analytics (loaded only when NEXT_PUBLIC_GA_ID is set) */}
        {gaId && (
          <>
            <Script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
