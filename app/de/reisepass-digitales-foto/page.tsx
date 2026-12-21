import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "reisepass-digitales-foto",
  keyword: "Reisepass digitales Foto",
  badge: "E-Passfoto & Biometrie · Stand 2026",
  h1: "Reisepass digitales Foto: Regeln, QR-Code & Online-Vorbereitung 2026",
  lead: "Alles zum digitalen Foto für den Reisepass: Wann im Bürgeramt ein QR-Code nötig ist, welche Maße (35×45 mm) gelten und für welche Reisepässe & Visa Sie Ihr digitales Lichtbild direkt online erstellen können.",
  ctaLabel: "Passbild jetzt online prüfen",
  ctaHref: "/de/passbild-online?type=germany-passport",
  secondaryCtaLabel: "Biometrie-Check starten",
  secondaryCtaHref: "/passport-photo-checker",
  image: {
    src: "/images/de-personalausweis-passbild-2026.jpg",
    alt: "Biometrische Maße 35x45 mm für ein digitales Reisepass-Foto",
    caption: "Offizielle Proportionen (35×45 mm, 70–80 % Gesichtshöhe) für digitale Passfotos nach ICAO Doc 9303.",
  },
  secondaryImage: {
    src: "/images/de-passbild-generator-user.jpg",
    alt: "Beispiel für ein konformes digitales Reisepass-Foto ohne Schatten",
    caption: "Gleichmäßige Ausleuchtung und neutraler Gesichtsausdruck ohne Spiegelungen.",
  },
  highlights: [
    "35×45 mm nach Bundesdruckerei & ICAO 9303",
    "Klare Unterscheidung: E-Passfoto vs. Digital-Upload",
    "Kostenlose Biometrie- & Lichtprüfung im Browser",
    "Sofortiger 300-DPI-Download für Visa & Konsulate",
  ],
  sections: [
    {
      id: "regeln-2026",
      heading: "Was gilt beim digitalen Reisepass-Foto in Deutschland?",
      paragraphs: [
        "Seit Mai 2025 gilt für deutsche Reisepässe und Personalausweise das digitale Lichtbildverfahren (E-Passfoto). Papierfotos oder selbst mitgebrachte USB-Dateien werden am Schalter deutscher Bürgerämter grundsätzlich nicht mehr akzeptiert.",
        "Stattdessen wird das Foto entweder direkt am Selbstbedienungsterminal (PointID) im Bürgeramt aufgenommen oder von einem zertifizierten Fotostudio verschlüsselt über eine Cloud-Lösung mit QR-Code übermittelt.",
      ],
      bullets: [
        "Deutscher Reisepass & Personalausweis: Digitale Übermittlung im Bürgeramt oder per Studio-QR-Code (Gültigkeit: 6 Monate).",
        "Ausländische Reisepässe in Deutschland (z. B. UK, Kanada, Indien, Frankreich): Digitale Datei oder gedrucktes 35×45 mm / 51×51 mm Format weiterhin zulässig.",
        "Reisevisa (USA DS-160, Schengen, UK ETA, Australien): Direkter JPEG-Upload vom eigenen Gerät erforderlich.",
      ],
    },
    {
      id: "technische-daten",
      heading: "Technische Anforderungen an ein digitales Reisepass-Foto",
      paragraphs: [
        "Unabhängig davon, ob das Bild beim Dienstleister oder für ein Online-Konsulat erstellt wird, gelten weltweit die biometrischen Kernwerte der ICAO-Norm 9303:",
      ],
      table: {
        headers: ["Parameter", "Vorgabe (Deutschland / EU)", "Hinweis"],
        rows: [
          { label: "Abmessung", value: "35 × 45 mm", note: "Seitenverhältnis 7:9, Hochformat" },
          { label: "Pixelgröße (600 DPI)", value: "827 × 1063 px", note: "Mindestens 413 × 531 px bei 300 DPI" },
          { label: "Gesichtshöhe", value: "32 – 36 mm", note: "Ca. 70–80 % der gesamten Bildhöhe" },
          { label: "Dateiformat", value: "JPEG (.jpg)", note: "Farbtiefe 24 Bit RGB, keine Artefakte" },
          { label: "Hintergrund", value: "Einfarbig hellgrau / weiß", note: "Keine Muster, keine Schlagschatten" },
        ],
      },
    },
  ],
  steps: [
    { title: "Porträt aufnehmen", text: "Bei Tageslicht frontal vor einer hellen Wand fotografieren, Kamera auf Augenhöhe halten." },
    { title: "KI-Biometrie prüfen", text: "Augenlinie, Kopfneigung, Schärfe und Hintergrund automatisch kostenlos überprüfen." },
    { title: "Datei nutzen", text: "Hochauflösendes JPEG für Visa, ausländische Pässe oder die Krankenkasse herunterladen." },
  ],
  faqs: [
    {
      q: "Kann ich ein selbst erstelltes digitales Foto für den deutschen Reisepass im Bürgeramt abgeben?",
      a: "Nein. Für deutsche Reisepässe und Personalausweise akzeptieren Bürgerämter seit Mai 2025 nur noch Fotos vom Terminal vor Ort oder per zertifiziertem QR-Code aus einem Fotostudio.",
    },
    {
      q: "Wofür kann ich ein digitales Reisepass-Foto weiterhin selbst online erstellen?",
      a: "Für internationale Visa (USA, Schengen, UK ETA, Indien, China), ausländische Reisepässe, den Führerschein (je nach Behörde) sowie für die elektronische Gesundheitskarte.",
    },
    {
      q: "Wie lange ist ein digitales Passfoto gültig?",
      a: "Sowohl im E-Passfoto-Verfahren als auch bei internationalen Anträgen darf das Foto maximal 6 Monate alt sein.",
    },
  ],
  references: [
    { label: "Bundesregierung: Neuregelungen für digitale Passbilder", url: "https://www.bundesregierung.de/breg-de/aktuelles/neuregelungen-mai-2025-2344002" },
    { label: "Bundesministerium des Innern (BMI): Passbildschablone & Biometrie", url: "https://www.bmi.bund.de/DE/themen/moderne-verwaltung/ausweise-und-paesse/passbildschablone/passbildschablone-node.html" },
  ],
  relatedLinks: [
    { label: "Digitales Passfoto (Übersicht)", href: "/de/digitales-passfoto" },
    { label: "Biometrisches Passbild prüfen", href: "/de/biometrisches-passbild-pruefen-online" },
    { label: "Visum Foto online erstellen", href: "/de/visum-foto" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Reisepass digitales Foto: Regeln, QR-Code & Maße 2026 | Visabildio",
  description: "Reisepass digitales Foto 2026: Wann im Bürgeramt ein QR-Code gilt, exakte 35×45 mm Maße (827×1063 px) & kostenloser Biometrie-Check für Visa und internationale Pässe.",
  alternates: { canonical: "https://visabildio.de/de/reisepass-digitales-foto" },
  openGraph: {
    title: "Reisepass digitales Foto: Regeln & Maße 2026 | Visabildio",
    description: "Alles zu E-Passfoto, QR-Code im Bürgeramt und digitalen 35×45 mm Passbildern.",
    url: "https://visabildio.de/de/reisepass-digitales-foto",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/de-personalausweis-passbild-2026.jpg", width: 1200, height: 675, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Reisepass digitales Foto 2026 | Visabildio", description: config.lead, images: ["https://visabildio.de/images/de-personalausweis-passbild-2026.jpg"] },
};

export default function ReisepassDigitalesFotoPage() {
  return <SeoKeywordLanding config={config} />;
}
