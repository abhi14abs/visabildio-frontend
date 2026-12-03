import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Passbild Online Erstellen 2026 | Biometrisches Passfoto 35x45 mm",
  description: "Passbild online vorbereiten: Dokument auswählen und Foto prüfen. Beachten Sie die Aufnahme- und Abgabevorgaben Ihrer zuständigen Behörde.",
  alternates: {
    canonical: "https://visabildio.de/de/passbild-online",
    languages: {
      en: "https://visabildio.de/passport-photo-online",
      fr: "https://visabildio.de/fr/photo-identite-en-ligne",
      de: "https://visabildio.de/de/passbild-online",
      "x-default": "https://visabildio.de/passport-photo-online",
    },
  },
  openGraph: {
    title: "Passbild Online Erstellen — Visabildio",
    description: "Biometrisches Passbild online erstellen: KI-Prüfung, Hintergrund entfernen, ICAO-konform in 30 Sekunden.",
    url: "https://visabildio.de/de/passbild-online",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "website",
    images: [{ url: "https://visabildio.de/opengraph-image", width: 1200, height: 630, alt: "Passbild Online Erstellen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Passbild Online Erstellen | Visabildio",
    description: "Biometrisches Passbild online erstellen in 30 Sekunden.",
    images: ["https://visabildio.de/opengraph-image"],
  },
};

export default function DeToolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
