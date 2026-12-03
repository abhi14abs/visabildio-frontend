import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Créer votre Photo Passeport & Visa — Outil en Ligne | Visabildio",
  description: "Préparez une photo de passeport ou de visa : choisissez votre document, téléversez votre photo et vérifiez le résultat avant de poursuivre.",
  alternates: {
    canonical: "https://visabildio.de/fr/passport-photo-online",
    languages: { fr: "https://visabildio.de/fr/passport-photo-online", "x-default": "https://visabildio.de/fr/passport-photo-online" },
  },
  openGraph: {
    title: "Créer votre Photo — Visabildio", description: "Outil de création de photos passeport et visa conformes.",
    url: "https://visabildio.de/fr/passport-photo-online", siteName: "Visabildio", locale: "fr_FR", type: "website",
    images: [{ url: "https://visabildio.de/opengraph-image", width: 1200, height: 630, alt: "Créer votre Photo en Ligne" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Créer votre Photo Passeport & Visa | Visabildio",
    description: "Préparez votre photo et vérifiez les exigences de votre autorité avant de la soumettre.",
    images: ["https://visabildio.de/opengraph-image"],
  },
};

export default function FrToolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
