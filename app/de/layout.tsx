import type { Metadata } from "next";
import "../globals.css";
import NavbarDe from "./components/NavbarDe";
import FooterDe from "./components/FooterDe";

export const metadata: Metadata = {
  metadataBase: new URL("https://visabildio.de/"),
  title: {
    default: "Visabildio | Biometrische Passbilder & Visumfotos Online",
    template: "%s",
  },
  description:
    "Erstellen Sie biometrische Passbilder, Visumfotos oder Bewerbungsfotos online. KI-gestützte biometrische Prüfung für Deutschland, Österreich, Schweiz und über 50 weitere Länder.",
  authors: [{ name: "Visabildio Team" }],
  creator: "Visabildio",
  applicationName: "Visabildio",
  publisher: "Visabildio",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title: "Visabildio | Biometrische Passbilder & Visumfotos Online",
    description: "Passbild-Ratgeber und Werkzeuge von Visabildio. Bildqualität und den vorgeschriebenen Abgabeweg getrennt prüfen.",
    url: "https://visabildio.de/de",
    siteName: "Visabildio",
    images: [{ url: "https://visabildio.de/images/guides/de-guides-visabildio.png", width: 1200, height: 630, alt: "Visabildio - Passfoto Online" }],
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visabildio | Biometrische Passbilder & Visumfotos Online",
    description: "Pass- und Visumfotos vorbereiten und Bildanforderungen verstehen. Prüfen Sie die Vorgaben Ihrer zuständigen Behörde.",
    images: ["https://visabildio.de/images/guides/de-guides-visabildio.png"],
  },
};

export default function DeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
    
      <NavbarDe />
      <main id="main-content" className="grow">
        {children}
      </main>
      <FooterDe />
    </>
  );
}
