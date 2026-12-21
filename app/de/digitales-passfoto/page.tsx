import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "digitales-passfoto",
  keyword: "Digitales Passfoto",
  badge: "Digital-Check & Upload · 2026",
  h1: "Digitales Passfoto 2026: Wo es gilt, Dateiformat & Online-Erstellung",
  lead: "Wann genügt ein digitales Passfoto als JPEG-Datei und wann ist ein QR-Code beim Bürgeramt Pflicht? Der klare Leitfaden für Deutschland, Krankenkassen, Führerschein und internationale Visa.",
  ctaLabel: "Digitales Passfoto erstellen",
  ctaHref: "/de/passbild-online",
  secondaryCtaLabel: "E-Passfoto Regeln lesen",
  secondaryCtaHref: "/de/guides/digitales-passbild-2026-qr-code-buergeramt-regeln",
  image: {
    src: "/images/guides/de-guides.png",
    alt: "Digitales Passfoto für Online-Portale, Krankenkassen und Visa",
    caption: "Ein digitales Passfoto als normgerechte JPEG-Datei spart Zeit bei Online-Anträgen.",
  },
  highlights: [
    "Optimiertes JPEG (24-Bit sRGB, ohne Kompressionsartefakte)",
    "Passend für eGK, Visa-Portale & Bewerbungen",
    "Transparente Aufklärung zur E-Passfoto-Pflicht",
    "Sofortiger Download auf Smartphone oder PC",
  ],
  sections: [
    {
      id: "wo-gueltig",
      heading: "Wo können Sie ein selbst erstelltes digitales Passfoto einreichen?",
      paragraphs: [
        "Seit der Umstellung deutscher Meldebehörden auf das E-Passfoto-Verfahren fragen viele Nutzer, ob digitale Passfotos überhaupt noch online genutzt werden dürfen. Die Antwort ist ja — für zahlreiche wichtige Anträge:",
      ],
      table: {
        headers: ["Antrag / Dokument", "Selbst erstelltes JPEG erlaubt?", "Erforderliches Format"],
        rows: [
          { label: "Krankenkassenkarte (TK, Barmer, DAK, hkk, AOK)", value: "Ja, direkt im Online-Portal", note: "35×45 mm JPEG" },
          { label: "Internationale Visa (USA, Schengen, UK, Indien)", value: "Ja, Online-Upload / Druck", note: "Länderabhängig (51×51 / 35×45 mm)" },
          { label: "Führerschein (Antrag / Umtausch)", value: "Je nach Behörde (meist Druck/Upload)", note: "35×45 mm" },
          { label: "Deutscher Reisepass & Personalausweis", value: "Nein (nur Terminal / QR-Code)", note: "E-Passfoto-Pflicht seit Mai 2025" },
        ],
      },
    },
    {
      id: "qualitaet",
      heading: "Qualitätsmerkmale einer gültigen digitalen Passfoto-Datei",
      paragraphs: [
        "Damit Online-Portale Ihr digitales Passfoto sofort akzeptieren, bereitet Visabildio die Datei technisch sauber auf:",
      ],
      bullets: [
        "Dateigröße zwischen 100 KB und 2 MB (ideal für Portale mit Größenlimit wie DAK, TK, DS-160).",
        "Korrekter sRGB-Farbraum für natürliche Hauttöne.",
        "Keine EXIF-Rotationsfehler (Bild steht immer richtig herum).",
      ],
    },
  ],
  steps: [
    { title: "Portal wählen", text: "Gewünschtes Land oder Dokument (z. B. eGK, US-Visum, Führerschein) auswählen." },
    { title: "Foto hochladen", text: "Porträt einfügen und automatische Biometrie-Korrektur abwarten." },
    { title: "JPEG herunterladen", text: "Fertige Datei direkt speichern und im jeweiligen Online-Portal hochladen." },
  ],
  faqs: [
    {
      q: "Welches Dateiformat muss ein digitales Passfoto haben?",
      a: "Nahezu alle deutschen und internationalen Portale verlangen das JPEG-Format (.jpg oder .jpeg). HEIC-Dateien vom iPhone oder WebP-Bilder werden häufig abgelehnt — Visabildio wandelt Ihr Foto automatisch in ein kompatibles JPEG um.",
    },
    {
      q: "Bekomme ich bei Visabildio einen QR-Code für das Bürgeramt?",
      a: "Nein. Zertifizierte QR-Codes für deutsche Personalausweise und Reisepässe dürfen ausschließlich Fotostudios und Behörden-Terminals ausstellen. Visabildio erstellt digitale Passbilder für alle Online-Portale, Visa, Krankenkassen, Führerscheine und Druckvorlagen.",
    },
  ],
  references: [
    { label: "Bundesregierung: Informationen zum digitalen Passbild", url: "https://www.bundesregierung.de/breg-de/aktuelles/neuregelungen-mai-2025-2344002" },
  ],
  relatedLinks: [
    { label: "Reisepass digitales Foto", href: "/de/reisepass-digitales-foto" },
    { label: "Krankenkassenkarte Foto hochladen", href: "/de/gesundheitskarte-foto" },
    { label: "Passbild Generator Online", href: "/de/passbild-generator-online" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Digitales Passfoto 2026: Dateiformat, Regeln & Online-Upload | Visabildio",
  description: "Digitales Passfoto erstellen & prüfen: Wo eigene JPEGs gelten (Krankenkasse, Visum, Führerschein), automatische HEIC-zu-JPEG-Konvertierung & 35×45 mm Zuschnitt.",
  alternates: { canonical: "https://visabildio.de/de/digitales-passfoto" },
  openGraph: {
    title: "Digitales Passfoto 2026 | Visabildio",
    description: "Normgerechte digitale Passfotos im JPEG-Format in 30 Sekunden erstellen.",
    url: "https://visabildio.de/de/digitales-passfoto",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/guides/de-guides.png", width: 1200, height: 630, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Digitales Passfoto 2026 | Visabildio", description: config.lead, images: ["https://visabildio.de/images/guides/de-guides.png"] },
};

export default function DigitalesPassfotoPage() {
  return <SeoKeywordLanding config={config} />;
}
