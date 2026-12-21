import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "passfoto-online",
  keyword: "Passfoto online",
  badge: "Online-Fotostudio · 70+ Länder",
  h1: "Passfoto online machen: Vom Smartphone zum fertigen Passbild in 30 Sekunden",
  lead: "Sparen Sie sich den Weg zum Fotoautomaten: Erstellen Sie Ihr Passfoto online mit automatischer Hintergrundentfernung, exaktem Zuschnitt und druckfertiger 4×6-Zoll-Vorlage.",
  ctaLabel: "Passfoto jetzt online erstellen",
  ctaHref: "/de/passbild-online",
  secondaryCtaLabel: "Alle Länderformate ansehen",
  secondaryCtaHref: "/passport-photo-sizes",
  image: {
    src: "/images/demo-compliant-portrait.png",
    alt: "Fertiges Passfoto online erstellt mit hellem Hintergrund",
    caption: "In 30 Sekunden vom normalen Smartphone-Porträt zum normgerechten Passfoto.",
  },
  highlights: [
    "Für Führerschein, Krankenkasse, Visum & Bewerbung",
    "Über 70 internationale Länder- & Visavorgaben",
    "Einzel-JPEG (300/600 DPI) + 4×6-Druckbogen",
    "Fester Einmalpreis ohne Abo",
  ],
  sections: [
    {
      id: "vorteile",
      heading: "Warum das Passfoto online erstellen statt in der Fotokabine?",
      paragraphs: [
        "Klassische Fotoautomaten bieten oft hartes Blitzlicht, nur einen Versuch und unflexible Ausdrucke. Wenn Sie Ihr Passfoto online vorbereiten, fotografieren Sie bei schmeichelhaftem Tageslicht zu Hause und prüfen das Ergebnis kostenlos vorab.",
      ],
      table: {
        headers: ["Merkmal", "Visabildio Online", "Fotoautomat / Studio"],
        rows: [
          { label: "Zeitaufwand", value: "Ca. 30 Sekunden von zu Hause", note: "Anfahrt + Wartezeit" },
          { label: "Vorschau & Versuche", value: "Unbegrenzt kostenlos testen", note: "Meist 1–3 Versuche vor Ort" },
          { label: "Formate inklusive", value: "Digital-JPEG + Druckvorlage", note: "Oft nur Papier oder Aufpreis" },
          { label: "Preis", value: "4,99 € einmalig (ab)", note: "Ca. 10–20 €" },
        ],
      },
    },
    {
      id: "einsatzbereiche",
      heading: "Wofür Sie Ihr Online-Passfoto sofort nutzen können",
      paragraphs: [
        "Je nach Verwendungszweck liefert Visabildio genau die passende Pixel- und Millimetergröße:",
      ],
      bullets: [
        "Elektronische Gesundheitskarte (eGK) für TK, Barmer, DAK, hkk, AOK & KKH.",
        "Führerschein-Antrag und Umtausch (35 × 45 mm).",
        "Internationale Visa: USA (51 × 51 mm), Schengen (35 × 45 mm), UK ETA, Kanada (50 × 70 mm).",
        "Schüler-, Studenten-, Vereins- und Mitarbeiterausweise sowie Bewerbungen.",
      ],
    },
  ],
  steps: [
    { title: "Dokument wählen", text: "Land und Ausweisart (z. B. Visum, eGK, Führerschein) auswählen." },
    { title: "Porträt hochladen", text: "Tageslicht-Foto hochladen — KI schneidet zu und entfernt den Hintergrund." },
    { title: "Sofort herunterladen", text: "Einzelfoto als JPEG und druckfertigen Bogen direkt speichern." },
  ],
  faqs: [
    {
      q: "Wie drucke ich mein Online-Passfoto am günstigsten aus?",
      a: "Laden Sie die 4×6-Zoll-Druckvorlage (10×15 cm) herunter. Bei dm, Rossmann oder Müller kostet ein 10×15-Sofortdruck unter 0,50 € und enthält 4 bis 6 fertige Passbilder.",
    },
    {
      q: "Brauche ich für ein Online-Passfoto spezielles Equipment?",
      a: "Nein. Jedes aktuelle Smartphone, eine helle Wand und Tageslicht aus einem Fenster genügen völlig.",
    },
  ],
  references: [
    { label: "ICAO Doc 9303: Internationale Passfoto-Normen", url: "https://www.icao.int/publications/pages/publication.aspx?docnum=9303" },
  ],
  relatedLinks: [
    { label: "Passbilder online bestellen & drucken", href: "/de/passbilder-online-bestellen" },
    { label: "Passbild Generator Online", href: "/de/passbild-generator-online" },
    { label: "Visum Foto online erstellen", href: "/de/visum-foto" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Passfoto online machen in 30 Sek. | Digital & Druckvorlage | Visabildio",
  description: "Passfoto online erstellen: Smartphone-Foto hochladen, KI-Hintergrund entfernen & auf 35×45 mm oder 51×51 mm zuschneiden. Kostenlose Vorschau ohne App.",
  alternates: { canonical: "https://visabildio.de/de/passfoto-online" },
  openGraph: {
    title: "Passfoto online machen | Visabildio",
    description: "Passfoto bequem von zu Hause online erstellen, prüfen und herunterladen.",
    url: "https://visabildio.de/de/passfoto-online",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/demo-compliant-portrait.png", width: 1200, height: 630, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Passfoto online machen | Visabildio", description: config.lead, images: ["https://visabildio.de/images/demo-compliant-portrait.png"] },
};

export default function PassfotoOnlinePage() {
  return <SeoKeywordLanding config={config} />;
}
