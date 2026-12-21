import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "passbild-generator-online",
  keyword: "Passbild Generator online",
  badge: "KI-Passbild-Generator · Hintergrund-Entfernung",
  h1: "Passbild Generator online: KI entfernt Hintergrund & schneidet exakt zu",
  lead: "Verwandeln Sie jedes Alltagsfoto mit unserem KI-Passbild-Generator in ein behördenkonformes Lichtbild: Automatische Freistellung, Schattenkorrektur, Augen-Zentrierung und 70+ Länderformate.",
  ctaLabel: "Passbild Generator starten",
  ctaHref: "/de/passbild-online",
  secondaryCtaLabel: "Nur Biometrie prüfen",
  secondaryCtaHref: "/passport-photo-checker",
  image: {
    src: "/images/de-passbild-generator-user.jpg",
    alt: "Biometrisches Passfoto-Ergebnis des Visabildio Passbild Generators mit neutralem Hintergrund",
    caption: "Automatische KI-Hintergrundentfernung und biometrische Zentrierung in wenigen Sekunden.",
  },
  highlights: [
    "Präzise KI-Freistellung auch bei feinen Haaren",
    "68-Punkt-Gesichtserkennung für exakte Augenlinie",
    "70+ Presets (Deutschland, USA, UK, Schengen, Indien)",
    "Keine Wasserzeichen im finalen Download",
  ],
  sections: [
    {
      id: "funktionen",
      heading: "Was der Visabildio Passbild Generator automatisch erledigt",
      paragraphs: [
        "Statt mühsam in Bildbearbeitungsprogrammen Pixel auszurechnen oder den Hintergrund per Hand freizustellen, übernimmt unsere KI alle technischen Schritte in einem Durchgang:",
      ],
      bullets: [
        "Automatische Hintergrundentfernung: Ersetzt Wohnzimmer-, Büro- oder Outdoor-Hintergründe durch gleichmäßiges Hellgrau oder Weiß.",
        "Biometrische Ausrichtung: Dreht leicht geneigte Köpfe gerade und skaliert die Gesichtshöhe exakt auf 70–80 % (bzw. 50–69 % für US-Visa).",
        "Beleuchtungs- & Kontrastausgleich: Mildert leichte Schatten und sorgt für natürliche Hauttöne.",
        "Dual-Export: Sie erhalten sowohl das einzelne Digital-JPEG als auch den druckfertigen 4×6″-Fotobogen.",
      ],
    },
    {
      id: "laender-presets",
      heading: "Integrierte Vorlagen für über 70 Länder",
      paragraphs: [
        "Wählen Sie einfach Ihr Zielland — der Generator stellt Millimeter, Seitenverhältnis, Hintergrundfarbe und Kopfhöhe automatisch um:",
      ],
      table: {
        headers: ["Land / Dokument", "Format", "Hintergrund"],
        rows: [
          { label: "Deutschland (eGK, Führerschein, Ausweis)", value: "35 × 45 mm", note: "Neutral hellgrau / weiß" },
          { label: "USA (Reisepass, DS-160, Green Card)", value: "51 × 51 mm (2×2″)", note: "Reinweiß" },
          { label: "Schengen-Visum (EU)", value: "35 × 45 mm", note: "Hellgrau / Weiß" },
          { label: "Großbritannien (UK Passport & ETA)", value: "35 × 45 mm", note: "Hellgrau / Cremefarben" },
        ],
      },
    },
  ],
  steps: [
    { title: "Preset wählen", text: "Dokument oder Zielland aus der Liste auswählen." },
    { title: "Foto generieren", text: "KI entfernt den Hintergrund und wendet die passende Schablone an." },
    { title: "Prüfen & laden", text: "Kostenlose Vorschau kontrollieren und fertige Dateien herunterladen." },
  ],
  faqs: [
    {
      q: "Darf man den Hintergrund eines Passfotos per KI entfernen?",
      a: "Für elektronische Gesundheitskarten, Bewerbungsfotos und viele internationale Online-Visa ist eine saubere, natürliche Hintergrundglättung ohne sichtbare Kanten üblich. Bei extrem strengen Botschaften empfiehlt sich trotzdem bereits bei der Aufnahme eine ruhige helle Wand.",
    },
    {
      q: "Funktioniert der Passbild Generator auch auf dem Handy?",
      a: "Ja. Der Generator läuft vollständig im mobilen Browser (Safari, Chrome) auf iOS und Android — ganz ohne App-Download.",
    },
  ],
  references: [
    { label: "ICAO Doc 9303: Biometrische Standards", url: "https://www.icao.int/publications/pages/publication.aspx?docnum=9303" },
  ],
  relatedLinks: [
    { label: "Passfoto online erstellen", href: "/de/passfoto-online" },
    { label: "Biometrisches Passbild prüfen", href: "/de/biometrisches-passbild-pruefen-online" },
    { label: "Visum Foto Generator", href: "/de/visum-foto" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Passbild Generator online: KI-Hintergrund & Zuschnitt | Visabildio",
  description: "Passbild Generator online mit KI: Hintergrund automatisch entfernen, Gesicht biometrisch ausrichten & 35×45 mm oder 51×51 mm sofort generieren. Kostenlose Vorschau!",
  alternates: { canonical: "https://visabildio.de/de/passbild-generator-online" },
  openGraph: {
    title: "Passbild Generator online mit KI | Visabildio",
    description: "Automatische Hintergrundentfernung und exakter Zuschnitt für 70+ Länder.",
    url: "https://visabildio.de/de/passbild-generator-online",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/de-passbild-generator-user.jpg", width: 900, height: 1200, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Passbild Generator online | Visabildio", description: config.lead, images: ["https://visabildio.de/images/de-passbild-generator-user.jpg"] },
};

export default function PassbildGeneratorOnlinePage() {
  return <SeoKeywordLanding config={config} />;
}
