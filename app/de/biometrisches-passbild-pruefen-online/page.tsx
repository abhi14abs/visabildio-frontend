import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "biometrisches-passbild-pruefen-online",
  keyword: "Biometrisches Passbild prüfen online",
  badge: "Kostenloser KI-Validator · 30+ Prüfpunkte",
  h1: "Biometrisches Passbild prüfen online: Sofort-Check nach Behördennorm",
  lead: "Testen Sie Ihr Pass- oder Visumfoto kostenlos online, bevor Sie es einreichen oder drucken: Unsere KI prüft Schärfe, Kopfneigung, Augenposition, Hintergrund und Belichtung in Sekunden.",
  ctaLabel: "Foto jetzt kostenlos prüfen",
  ctaHref: "/passport-photo-checker",
  secondaryCtaLabel: "Passbild direkt zuschneiden",
  secondaryCtaHref: "/de/passbild-online",
  image: {
    src: "/images/after-edit-600.png",
    alt: "Ergebnis einer erfolgreichen Online-Prüfung für ein biometrisches Passbild",
    caption: "Automatische Biometrie-Prüfung: Augenlinie, Gesichtshöhe und Hintergrundkontrast bestanden.",
  },
  highlights: [
    "100 % kostenlose Vorab-Prüfung im Browser",
    "Über 30 automatische Biometrie- & Qualitätskriterien",
    "Unterstützt 70+ Länder (DE, Schengen, USA, UK, Indien)",
    "DSGVO-konform: Keine dauerhafte Speicherung",
  ],
  sections: [
    {
      id: "pruefpunkte",
      heading: "Was unser Online-Validator bei Ihrem Passbild überprüft",
      paragraphs: [
        "Behörden und digitale Antragsportale lehnen Fotos oft automatisiert ab, ohne den genauen Grund zu nennen. Unser Prüftool analysiert Ihr Foto anhand derselben Kriterien wie offizielle Prüfprogramme:",
      ],
      table: {
        headers: ["Prüfbereich", "Was wird gemessen?", "Typischer Fehler"],
        rows: [
          { label: "Gesichtsgeometrie", value: "68-Punkt-Landmarken & Kopfgröße", note: "Kopf zu klein (< 65 %) oder abgeschnitten" },
          { label: "Kopfhaltung & Blick", value: "Roll-, Pitch- und Yaw-Winkel", note: "Leicht gedrehter Kopf oder schräger Blick" },
          { label: "Augen & Brille", value: "Augenöffnung & Reflexionsprüfung", note: "Spiegelung auf Brillengläsern" },
          { label: "Hintergrund & Licht", value: "Kontrast, Schatten & Gleichmäßigkeit", note: "Schatten hinter Ohren oder gemusterte Wand" },
          { label: "Dateitechnik", value: "Auflösung, DPI, Seitenverhältnis", note: "Zu geringe Pixelzahl durch Messenger-Kompression" },
        ],
      },
    },
    {
      id: "wann-pruefen",
      heading: "Für welche Anträge lohnt sich die Online-Prüfung besonders?",
      paragraphs: [
        "Immer wenn Sie ein digitales Foto selbst hochladen müssen, sparen Sie sich mit dem Vorab-Check wiederholte Upload-Fehler und unnötige Verzögerungen:",
      ],
      bullets: [
        "Elektronische Gesundheitskarte (TK, Barmer, DAK, hkk, AOK, KKH).",
        "Online-Visumanträge (USA DS-160 / DV Lottery, UK ETA, Kanada IRCC, Indien e-Visa).",
        "Führerschein-Umtausch und internationaler Führerschein.",
        "Druckvorlagen für Drogerie-Terminals (dm, Rossmann, Müller).",
      ],
    },
  ],
  steps: [
    { title: "Bild hochladen", text: "Vorhandenes Porträt oder Selfie im Checker auswählen – keine Registrierung nötig." },
    { title: "Prüfbericht lesen", text: "Innerhalb von Sekunden sehen Sie grüne Haken oder konkrete Korrekturhinweise." },
    { title: "Automatisch korrigieren", text: "Bei Bedarf direkt auf 35×45 mm oder 51×51 mm zuschneiden und Hintergrund bereinigen." },
  ],
  faqs: [
    {
      q: "Ist die Online-Prüfung meines Passbildes wirklich kostenlos?",
      a: "Ja. Der automatische Biometrie-Check und die Vorschau sind vollständig kostenlos. Nur wenn Sie anschließend das bearbeitete hochauflösende Foto oder die Druckvorlage herunterladen möchten, fällt eine einmalige Gebühr an.",
    },
    {
      q: "Werden meine biometrischen Fotos gespeichert?",
      a: "Nein. Ihre Fotos werden ausschließlich für die Prüfung und Verarbeitung genutzt und DSGVO-konform wieder gelöscht.",
    },
    {
      q: "Kann das Tool Fehler automatisch beheben?",
      a: "Ja, Zuschnitt (35×45 mm), Zentrierung und ein unruhiger Hintergrund werden automatisch korrigiert. Bei geschlossenen Augen oder starkem Lächeln empfiehlt sich eine neue Aufnahme.",
    },
  ],
  references: [
    { label: "BMI: Anforderungen an biometrische Lichtbilder", url: "https://www.bmi.bund.de/DE/themen/moderne-verwaltung/ausweise-und-paesse/passbildschablone/passbildschablone-node.html" },
  ],
  relatedLinks: [
    { label: "Schneller Passbild-Check", href: "/de/passbild-check" },
    { label: "Passbild Generator Online", href: "/de/passbild-generator-online" },
    { label: "Gesundheitskarte Foto prüfen", href: "/de/gesundheitskarte-foto" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Biometrisches Passbild prüfen online – Kostenloser KI-Check | Visabildio",
  description: "Biometrisches Passbild prüfen online: Kostenloser 30-Punkte-Test für 35×45 mm, Hintergrund, Augenlinie, Brille & Schärfe. Sofortiges Ergebnis ohne Anmeldung.",
  alternates: { canonical: "https://visabildio.de/de/biometrisches-passbild-pruefen-online" },
  openGraph: {
    title: "Biometrisches Passbild prüfen online | Visabildio",
    description: "Kostenloser KI-Check für Passfotos, Visumfotos und Gesundheitskarten.",
    url: "https://visabildio.de/de/biometrisches-passbild-pruefen-online",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/after-edit-600.png", width: 1200, height: 630, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Biometrisches Passbild prüfen online | Visabildio", description: config.lead, images: ["https://visabildio.de/images/after-edit-600.png"] },
};

export default function BiometrischesPassbildPruefenOnlinePage() {
  return <SeoKeywordLanding config={config} />;
}
