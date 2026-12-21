import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "passbild-check",
  keyword: "Passbild Check",
  badge: "10-Sekunden-Vorabtest · Kostenlos",
  h1: "Passbild Check: In 10 Sekunden prüfen, ob Ihr Foto akzeptiert wird",
  lead: "Vermeiden Sie eine Ablehnung beim Amt, in der Krankenkassen-App oder im Visaportal. Unser schneller Passbild Check erkennt typische Fehler sofort und zeigt Ihnen die passende Lösung.",
  ctaLabel: "Passbild Check starten",
  ctaHref: "/passport-photo-checker",
  secondaryCtaLabel: "Neues Foto zuschneiden",
  secondaryCtaHref: "/de/passbild-online",
  image: {
    src: "/images/before-edit-600.png",
    alt: "Vorher-Analyse beim Passbild Check mit Schatten- und Zuschnittserkennung",
    caption: "Typische Fehler beim Smartphone-Selfie: zu viel Rand, Schatten oder schiefe Kopfhaltung.",
  },
  highlights: [
    "Sofortiges Feedback zu 5 häufigsten Ablehnungsgründen",
    "Funktioniert direkt auf iPhone, Android & Desktop",
    "Kein Download einer App erforderlich",
    "Inklusive automatischem Zuschnitt & Hintergrund-Fix",
  ],
  sections: [
    {
      id: "top-fehler",
      heading: "Die 5 häufigsten Gründe, warum Passbilder durchfallen",
      paragraphs: [
        "Fast 80 % aller Ablehnungen entstehen nicht durch schlechte Kameras, sondern durch vermeidbare Aufnahme- oder Formatfehler:",
      ],
      numbered: [
        "Zu kurzer Kameraabstand (Selfie-Effekt): Bei unter 50 cm Abstand wirkt die Nase vergrößert und die Ohren verschwinden optisch.",
        "Schlagschatten hinter dem Kopf oder unter dem Kinn durch Deckenlampen statt frontales Tageslicht.",
        "Falsches Seitenverhältnis: 4:3- oder 16:9-Handyfotos werden beim Upload unkontrolliert beschnitten.",
        "Spiegelungen auf Brillengläsern oder dicke Fassungen vor den Augen.",
        "Leichtes Lächeln, geöffneter Mund oder schräg geneigter Kopf.",
      ],
    },
    {
      id: "checkliste",
      heading: "Schnelle Selbstkontrolle vor dem Upload",
      paragraphs: [
        "Nutzen Sie diese kompakte Checkliste zusammen mit unserem automatischen Passbild Check:",
      ],
      table: {
        headers: ["Kontrollpunkt", "Richtig ✅", "Falsch ❌"],
        rows: [
          { label: "Abstand zur Kamera", value: "1,5 – 2 Meter (Rückkamera)", note: "Armlänge mit Frontkamera" },
          { label: "Lichtquelle", value: "Frontal vor einem Fenster", note: "Seitliches Licht oder Blitz" },
          { label: "Hintergrund", value: "Glatte helle Wand", note: "Türen, Pflanzen, Raufaser-Schatten" },
          { label: "Filter / Retusche", value: "Originalaufnahme ohne Filter", note: "Beauty-Modus oder Weichzeichner" },
        ],
      },
    },
  ],
  steps: [
    { title: "Foto hochladen", text: "Ziehen Sie Ihr Bild in den kostenlosen Passbild Check." },
    { title: "Ampel-Auswertung", text: "Erkennen Sie sofort, ob Zuschnitt, Licht und Haltung passen." },
    { title: "Optimieren", text: "Lassen Sie Hintergrund und Maße bei Bedarf vollautomatisch korrigieren." },
  ],
  faqs: [
    {
      q: "Kann ich ein WhatsApp-Foto für den Passbild Check verwenden?",
      a: "Besser nicht: Messenger komprimieren Bilder stark, wodurch die Schärfe und Pixelauflösung sinken. Verwenden Sie immer die Originaldatei aus Ihrer Foto-Mediathek.",
    },
    {
      q: "Wie erkenne ich, ob mein Hintergrund hell genug ist?",
      a: "Unser Passbild Check misst den Helligkeits- und Farbverlauf automatisch. Falls Ihre Wand zu dunkel oder ungleichmäßig ist, ersetzt die KI den Hintergrund sauber durch neutrales Hellgrau.",
    },
  ],
  references: [
    { label: "Auswärtiges Amt / ICAO: Hinweise zu Passbildern", url: "https://www.auswaertiges-amt.de/" },
  ],
  relatedLinks: [
    { label: "Biometrisches Passbild prüfen online", href: "/de/biometrisches-passbild-pruefen-online" },
    { label: "Passfoto online erstellen", href: "/de/passfoto-online" },
    { label: "Krankenkassenkarte Foto Check", href: "/de/gesundheitskarte-foto" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Passbild Check: Foto in 10 Sek. kostenlos online testen | Visabildio",
  description: "Schneller Passbild Check online: Prüfen Sie Ihr Foto kostenlos auf Schatten, Brille, Kopfhaltung & 35×45 mm Maße vor dem Upload bei Kasse, Visum oder Amt.",
  alternates: { canonical: "https://visabildio.de/de/passbild-check" },
  openGraph: {
    title: "Passbild Check: Kostenloser 10-Sekunden-Test | Visabildio",
    description: "Erkennen Sie Fehler beim Passfoto sofort vor der Einreichung.",
    url: "https://visabildio.de/de/passbild-check",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/before-edit-600.png", width: 1200, height: 630, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Passbild Check kostenlos | Visabildio", description: config.lead, images: ["https://visabildio.de/images/before-edit-600.png"] },
};

export default function PassbildCheckPage() {
  return <SeoKeywordLanding config={config} />;
}
