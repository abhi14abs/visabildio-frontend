import type { Metadata } from "next";
import "../globals.css";
import NavbarFr from "./components/NavbarFr";
import FooterFr from "./components/FooterFr";

export const metadata: Metadata = {
  metadataBase: new URL("https://visabildio.de/"),
  title: {
    default: "Visabildio | Photo Passeport & Visa en Ligne",
    template: "%s",
  },
  description:
    "Créez une photo passeport, visa ou identité conforme en ligne. Vérification biométrique IA pour plus de 50 pays dont la France, les États-Unis et le Royaume-Uni.",
  authors: [{ name: "Visabildio Team" }],
  creator: "Visabildio",
  applicationName: "Visabildio",
  publisher: "Visabildio",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title: "Visabildio | Photo Passeport & Visa en Ligne",
    description: "Créez des photos biométriques conformes pour plus de 50 pays. Normes officielles pour la France, les États-Unis, le Royaume-Uni et plus.",
    url: "https://visabildio.de/fr",
    siteName: "Visabildio",
    images: [{ url: "https://visabildio.de/opengraph-image", width: 1200, height: 630, alt: "Visabildio - Photo Passeport en Ligne" }],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visabildio | Photo Passeport & Visa en Ligne",
    description: "Photos passeport et visa professionnelles pour plus de 50 pays. Vérifiez les exigences de votre autorité avant de soumettre la photo.",
    images: ["https://visabildio.de/opengraph-image"],
  },
};

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
    
      <NavbarFr />
      <main id="main-content" className="grow">
        {children}
      </main>
      <FooterFr />
    </>
  );
}
