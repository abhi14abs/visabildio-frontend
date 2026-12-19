import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Passbild & Visumfoto online erstellen (35×45 mm) | Visabildio",
  description: "Biometrisches Passbild & Visumfoto (35×45 mm & 51×51 mm) online erstellen: Kostenloser KI-Check, Hintergrund entfernen & 300-DPI-Download in 30 Sek.",
  alternates: {
    canonical: "https://visabildio.de/de/passbild-online",
    languages: {
      en: "https://visabildio.de/passport-photo-online",
      fr: "https://visabildio.de/fr/photo-identite-en-ligne",
      de: "https://visabildio.de/de/passbild-online",
      "x-default": "https://visabildio.de/de/passbild-online",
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
