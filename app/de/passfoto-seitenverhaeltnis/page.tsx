import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "passfoto-seitenverhaeltnis",
  keyword: "Passfoto Seitenverhältnis",
  badge: "Maße & Pixel-Lexikon · 7:9 & 1:1",
  h1: "Passfoto Seitenverhältnis: 35×45 mm (7:9), Pixelmaße & internationale Formate",
  lead: "Welches Seitenverhältnis hat ein Passfoto? Alles über das deutsche 7:9-Hochformat (35×45 mm), exakte Pixelgrößen bei 300/600 DPI sowie den Unterschied zu USA (1:1) und Kanada (5:7).",
  ctaLabel: "Foto automatisch zuschneiden",
  ctaHref: "/de/passbild-online",
  secondaryCtaLabel: "Alle 70+ Länderformate",
  secondaryCtaHref: "/passport-photo-sizes",
  image: {
    src: "/images/de-personalausweis-passbild-2026.jpg",
    alt: "Passfoto Seitenverhältnis 7:9 (35x45 mm) mit exakten Millimeterangaben",
    caption: "Das deutsche Standard-Passfoto besitzt ein Seitenverhältnis von exakt 7:9 (35 mm × 45 mm).",
  },
  highlights: [
    "Deutsches Passfoto-Verhältnis: exakt 7:9 (35:45)",
    "Umrechnungstabelle für 300 DPI & 600 DPI",
    "Vergleich: 7:9 (DE/EU) vs. 1:1 (USA) vs. 5:7 (Kanada)",
    "Automatischer Zuschnitt ohne manuelles Rechnen",
  ],
  sections: [
    {
      id: "berechnung",
      heading: "Welches Seitenverhältnis hat ein deutsches Passbild?",
      paragraphs: [
        "Ein amtliches deutsches Passbild ist 35 mm breit und 45 mm hoch. Teilt man beide Werte durch 5, ergibt sich das exakte Seitenverhältnis von 7:9 (entspricht dezimal 0,778 bzw. Hochformat 1 : 1,286).",
        "Normale Smartphone-Kameras fotografieren im Verhältnis 4:3 (0,75) oder 16:9 (0,5625). Wenn Sie ein Bild ohne Zuschnitt auf 7:9 hochladen, wird das Gesicht häufig verzerrt oder an Stirn und Kinn abgeschnitten.",
      ],
      table: {
        headers: ["Dokument / Land", "Maße (mm / Zoll)", "Seitenverhältnis & Pixel (300 DPI)"],
        rows: [
          { label: "Deutschland / Schengen / UK", value: "35 × 45 mm", note: "7:9 · 413 × 531 px (600 DPI: 827 × 1063 px)" },
          { label: "USA (Reisepass & DS-160)", value: "51 × 51 mm (2×2″)", note: "1:1 · 600 × 600 px bis 1200 × 1200 px" },
          { label: "Indien (Visum & e-Visa)", value: "51 × 51 mm (2×2″)", note: "1:1 · 600 × 600 px" },
          { label: "Kanada (Reisepass)", value: "50 × 70 mm", note: "5:7 · 591 × 827 px" },
          { label: "China (Visum)", value: "33 × 48 mm", note: "11:16 · 390 × 567 px" },
        ],
      },
    },
    {
      id: "pixel-tipps",
      heading: "Warum 300 DPI vs. 600 DPI beim Zuschnitt entscheidend sind",
      paragraphs: [
        "Für digitale Uploads (z. B. Krankenkassenkarte oder Online-Visum) reichen oft 413 × 531 Pixel (300 DPI) bis 827 × 1063 Pixel (600 DPI). Für scharfe Fotoausdrucke sollten Sie mindestens 600 DPI wählen.",
      ],
      bullets: [
        "Keine Screenshots vom Handybildschirm machen (verringert die DPI und erzeugt Unschärfe).",
        "Originalbild in voller Auflösung in unseren Editor laden — das Seitenverhältnis wird verlustfrei angepasst.",
      ],
    },
  ],
  steps: [
    { title: "Zielland wählen", text: "Deutschland (7:9), USA (1:1), Kanada (5:7) oder eines von 70+ Ländern auswählen." },
    { title: "Foto hochladen", text: "Originalfoto im 4:3- oder 16:9-Format hochladen." },
    { title: "Exakter Zuschnitt", text: "KI schneidet perfekt auf das benötigte Seitenverhältnis mit korrekter Kopfhöhe zu." },
  ],
  faqs: [
    {
      q: "Entspricht das Seitenverhältnis 3:4 einem Passfoto?",
      a: "Fast, aber nicht exakt: 3:4 entspricht 0,75, während 35:45 (7:9) 0,778 entspricht. Bei strengen Online-Portalen führt schon diese Abweichung von 3–4 % zu einer Fehlermeldung.",
    },
    {
      q: "Wie groß ist ein 35×45 mm Foto in Pixeln?",
      a: "Bei 300 DPI sind es 413 × 531 Pixel. Bei 600 DPI (empfohlen für Behörden und scharfen Druck) sind es 827 × 1063 Pixel.",
    },
  ],
  references: [
    { label: "Bundesdruckerei: Maße & Schablone für Passbilder", url: "https://www.bundesdruckerei.de/de/system/files/dokumente/pdf/fotomustertafel.pdf" },
  ],
  relatedLinks: [
    { label: "Passbild biometrisch (Vorgaben)", href: "/de/passbild-biometrisch" },
    { label: "Passbild Generator Online", href: "/de/passbild-generator-online" },
    { label: "Alle Länder-Maße im Überblick", href: "/passport-photo-sizes" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Passfoto Seitenverhältnis: 35×45 mm (7:9), Pixel & DPI | Visabildio",
  description: "Passfoto Seitenverhältnis erklärt: 7:9 (35×45 mm) in Pixeln bei 300 & 600 DPI (413×531 / 827×1063 px) sowie Vergleich zu 1:1 (USA) & 5:7 (Kanada).",
  alternates: { canonical: "https://visabildio.de/de/passfoto-seitenverhaeltnis" },
  openGraph: {
    title: "Passfoto Seitenverhältnis & Pixelmaße | Visabildio",
    description: "Exakte Seitenverhältnisse und Pixelgrößen für Pass- und Visafotos.",
    url: "https://visabildio.de/de/passfoto-seitenverhaeltnis",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/de-personalausweis-passbild-2026.jpg", width: 1200, height: 675, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Passfoto Seitenverhältnis | Visabildio", description: config.lead, images: ["https://visabildio.de/images/de-personalausweis-passbild-2026.jpg"] },
};

export default function PassfotoSeitenverhaeltnisPage() {
  return <SeoKeywordLanding config={config} />;
}
