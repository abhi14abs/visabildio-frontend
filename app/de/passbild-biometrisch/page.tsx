import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "passbild-biometrisch",
  keyword: "Passbild biometrisch",
  badge: "Biometrie-Standard · 35×45 mm",
  h1: "Passbild biometrisch erstellen: Alle Vorgaben, Schablone & Tipps 2026",
  lead: "Was macht ein Passbild biometrisch? Alle gesetzlichen Kriterien zu Kopfgröße (32–36 mm), Augenlinie, Brille, Hintergrund und neutralem Ausdruck — inklusive sofortiger Online-Anpassung.",
  ctaLabel: "Biometrisches Passbild erstellen",
  ctaHref: "/de/passbild-online?type=germany-passport",
  secondaryCtaLabel: "Kostenlos prüfen",
  secondaryCtaHref: "/de/biometrisches-passbild-pruefen-online",
  image: {
    src: "/images/de-personalausweis-passbild-2026.jpg",
    alt: "Passbild biometrisch mit 35x45 mm Maßen und Kopfhöhe",
    caption: "Biometrische Passbild-Schablone: Kopfgröße 70–80 % (32–36 mm) bei exaktem 35×45 mm Zuschnitt.",
  },
  highlights: [
    "Automatische 68-Punkt-Gesichtserkennung",
    "Exakte 70–80 % Gesichtshöhe nach Schablone",
    "Saubere Hintergrund-Glättung auf Hellgrau/Weiß",
    "Geeignet für Führerschein, eGK, Visum & Ausweis",
  ],
  sections: [
    {
      id: "kriterien",
      heading: "Die 7 wichtigsten Kriterien für ein biometrisches Passbild",
      paragraphs: [
        "Ein biometrisches Passbild ermöglicht automatisierten Grenzkontrollen und Behörden-Systemen die exakte Vermessung von Augenabstand, Nasenrücken und Gesichtsgeometrie. Bereits kleine Abweichungen führen zur Ablehnung.",
      ],
      bullets: [
        "Format: Exakt 35 mm breit und 45 mm hoch (ohne Rand).",
        "Gesichtsproportionen: Kinn bis Scheitel zwischen 32 mm und 36 mm (70–80 %).",
        "Kopfhaltung: Frontal und gerade, keine Neigung oder Drehung.",
        "Gesichtsausdruck: Neutral, Mund geschlossen, kein Lächeln.",
        "Augen: Beide Augen offen, klar sichtbar, nicht von Haaren verdeckt.",
        "Beleuchtung: Gleichmäßig ohne Schatten im Gesicht oder hinter dem Kopf.",
        "Brille & Kopfbedeckung: Keine Spiegelungen auf Gläsern; Kopfbedeckung nur aus religiösen Gründen.",
      ],
    },
    {
      id: "schablone",
      heading: "Passbild-Schablone im Detail (Bundesdruckerei / ICAO)",
      paragraphs: [
        "Behörden nutzen eine standardisierte Prüfschablone. Unsere KI richtet Ihr Porträt exakt anhand derselben Messpunkte aus:",
      ],
      table: {
        headers: ["Messpunkt", "Sollwert", "Toleranz"],
        rows: [
          { label: "Gesichtshöhe (Kinn–Haaransatz)", value: "32 – 36 mm", note: "Bei Kindern unter 10 Jahren: 22–36 mm" },
          { label: "Augenhöhe (ab unterem Bildrand)", value: "20 – 30 mm", note: "Augenlinie exakt waagerecht" },
          { label: "Kopfbreite", value: "16 – 20 mm", note: "Gesicht zentriert (max. ±2 mm Abweichung)" },
          { label: "Hintergrund", value: "Einfarbig hell", note: "Kein Verlauf, kein Muster" },
        ],
      },
    },
  ],
  steps: [
    { title: "Foto auswählen", text: "Smartphone-Foto vor heller Wand bei Tageslicht aufnehmen und hochladen." },
    { title: "Biometrie anwenden", text: "KI zentriert Augen & Gesicht auf 35×45 mm und entfernt störenden Hintergrund." },
    { title: "Vorschau & Download", text: "Ergebnis kostenlos prüfen und als JPEG oder 4×6-Druckvorlage speichern." },
  ],
  faqs: [
    {
      q: "Darf man auf einem biometrischen Passbild lächeln?",
      a: "Nein. Der Gesichtsausdruck muss neutral sein, die Lippen bleiben geschlossen und Zähne dürfen nicht sichtbar sein.",
    },
    {
      q: "Welche Kleidung eignet sich für ein biometrisches Passbild?",
      a: "Wählen Sie dunkle oder farbige Alltagskleidung, damit sich Ihre Schultern deutlich vom hellen Hintergrund abheben. Weiße Oberteile können mit dem Hintergrund verschwimmen.",
    },
    {
      q: "Dürfen Kinder auf biometrischen Passfotos anders positioniert sein?",
      a: "Ja, bei Kindern unter 10 Jahren ist eine geringere Gesichtshöhe (ab 22 mm) zulässig; bei Babys unter 6 Jahren werden leichte Abweichungen bei Blickrichtung und Mundhaltung toleriert.",
    },
  ],
  references: [
    { label: "Bundesdruckerei: Fotomustertafel für biometrische Passbilder", url: "https://www.bundesdruckerei.de/de/system/files/dokumente/pdf/fotomustertafel.pdf" },
    { label: "ICAO Doc 9303: Machine Readable Travel Documents", url: "https://www.icao.int/publications/pages/publication.aspx?docnum=9303" },
  ],
  relatedLinks: [
    { label: "Biometrisches Passbild online prüfen", href: "/de/biometrisches-passbild-pruefen-online" },
    { label: "Passfoto Seitenverhältnis & Pixel", href: "/de/passfoto-seitenverhaeltnis" },
    { label: "Führerschein-Foto Vorgaben", href: "/de/fuehrerschein-foto" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Passbild biometrisch: Vorgaben, Maße (35×45 mm) & Editor | Visabildio",
  description: "Passbild biometrisch richtig erstellen: Alle Regeln zu 35×45 mm, Kopfgröße (32–36 mm), Brille, Hintergrund & neutralem Ausdruck. Kostenlos testen bei Visabildio.",
  alternates: { canonical: "https://visabildio.de/de/passbild-biometrisch" },
  openGraph: {
    title: "Passbild biometrisch: Vorgaben & Online-Editor | Visabildio",
    description: "Biometrisches Passbild nach Bundesdruckerei & ICAO 9303 erstellen und prüfen.",
    url: "https://visabildio.de/de/passbild-biometrisch",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/de-personalausweis-passbild-2026.jpg", width: 1200, height: 675, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Passbild biometrisch | Visabildio", description: config.lead, images: ["https://visabildio.de/images/de-personalausweis-passbild-2026.jpg"] },
};

export default function PassbildBiometrischPage() {
  return <SeoKeywordLanding config={config} />;
}
