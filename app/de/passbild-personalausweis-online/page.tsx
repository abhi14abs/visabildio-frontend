import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "passbild-personalausweis-online",
  keyword: "Passbild Personalausweis online",
  badge: "Personalausweis & Bürgeramt · 2026",
  h1: "Passbild Personalausweis online: Vorgaben, Maße & neue Regeln 2026",
  lead: "Alles was Sie für das Foto Ihres neuen Personalausweises wissen müssen: Offizielle Biometrie-Regeln (35×45 mm), maximale Gültigkeit, Besonderheiten für Kinder & die aktuellen Bürgeramt-Vorgaben.",
  ctaLabel: "Personalausweis-Biometrie prüfen",
  ctaHref: "/de/passbild-online?type=germany-id-card",
  secondaryCtaLabel: "Bürgeramt-Regeln 2026 lesen",
  secondaryCtaHref: "/de/guides/digitales-passbild-2026-qr-code-buergeramt-regeln",
  image: {
    src: "/images/de-personalausweis-passbild-2026.jpg",
    alt: "Biometrisches Porträt mit 35×45 mm Hilfslinien für den deutschen Personalausweis",
    caption: "Neutraler Gesichtsausdruck, offene Augen und exakte 35×45 mm Biometrie-Ausrichtung für den Personalausweis.",
  },
  highlights: [
    "Aktuelle 2026er Regeln für Personalausweis-Fotos",
    "Alle Anforderungen an Gesicht, Brille & Alter des Fotos",
    "Sonderregeln für Babys und Kinder unter 10 Jahren",
    "Kostenloser Biometrie-Test zur Vorab-Kontrolle",
  ],
  sections: [
    {
      id: "anforderungen",
      heading: "Anforderungen an das Foto für den Personalausweis",
      paragraphs: [
        "Für den deutschen Personalausweis gelten exakt dieselben strengen Biometrie-Vorgaben wie für den Reisepass (Passverordnung / Personalausweisverordnung):",
      ],
      table: {
        headers: ["Merkmal", "Vorgabe Personalausweis", "Wichtiger Hinweis"],
        rows: [
          { label: "Format", value: "35 × 45 mm", note: "Hochformat, ohne Rand" },
          { label: "Kopfgröße", value: "32 – 36 mm (70–80 %)", note: "Abweichungen bei Kindern unter 10 J." },
          { label: "Alter des Fotos", value: "Max. 6 Monate", note: "Muss aktuelles Aussehen zeigen" },
          { label: "Brille", value: "Ohne Reflexionen", note: "Am besten ohne Brille aufnehmen" },
          { label: "Abgabe im Bürgeramt", value: "Digital (Terminal / QR-Code)", note: "Seit Mai 2025 kein Papierfoto mehr" },
        ],
      },
    },
    {
      id: "kinder",
      heading: "Personalausweis-Foto für Babys & Kinder",
      paragraphs: [
        "Bei Kindern und Säuglingen gewährt der Gesetzgeber sinnvolle Erleichterungen bei der biometrischen Prüfung:",
      ],
      bullets: [
        "Kinder bis 5 Jahre: Leichte Abweichungen bei Blickrichtung und neutralem Ausdruck werden toleriert; eine helfende Hand darf nicht im Bild sichtbar sein.",
        "Kinder von 6 bis 9 Jahren: Die Gesichtshöhe darf zwischen 22 mm und 36 mm liegen.",
        "Ab 10 Jahren: Es gelten alle regulären Erwachsenen-Vorgaben (32–36 mm Gesichtshöhe).",
      ],
    },
  ],
  steps: [
    { title: "Regeln prüfen", text: "Kleidung, Frisur (Augen frei!) und Brille vor dem Termin optimal abstimmen." },
    { title: "Vorab testen", text: "Mit unserem Online-Check prüfen, wie Ihr Porträt biometrisch wirkt." },
    { title: "Im Amt einreichen", text: "Beim Bürgeramt-Terminal aufnehmen oder Studio-QR-Code vorzeigen." },
  ],
  faqs: [
    {
      q: "Wie alt darf ein Foto für den Personalausweis sein?",
      a: "Das Foto darf zum Zeitpunkt der Antragstellung höchstens 6 Monate alt sein.",
    },
    {
      q: "Kann ich ein zu Hause ausgedrucktes Foto für den Personalausweis mitnehmen?",
      a: "Nein. Seit Mai 2025 akzeptieren deutsche Bürgerämter keine Papierfotos mehr für den Personalausweis, sondern nur noch direkt übermittelte digitale E-Passfotos.",
    },
  ],
  references: [
    { label: "Personalausweisportal (BMI): Biometrische Anforderungen", url: "https://www.personalausweisportal.de/" },
    { label: "Bundesregierung: Digitales Passbild seit Mai 2025", url: "https://www.bundesregierung.de/breg-de/aktuelles/neuregelungen-mai-2025-2344002" },
  ],
  relatedLinks: [
    { label: "Reisepass digitales Foto", href: "/de/reisepass-digitales-foto" },
    { label: "Biometrisches Passbild (Allgemein)", href: "/de/biometrisches-passbild" },
    { label: "Passbild prüfen online", href: "/de/biometrisches-passbild-pruefen-online" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Passbild Personalausweis online: Vorgaben & Regeln 2026 | Visabildio",
  description: "Passbild für den Personalausweis 2026: 35×45 mm Biometrie-Vorgaben, Foto-Alter (max. 6 Monate), Kinderregeln & Bürgeramt E-Passfoto im Überblick.",
  alternates: { canonical: "https://visabildio.de/de/passbild-personalausweis-online" },
  openGraph: {
    title: "Passbild Personalausweis 2026 | Visabildio",
    description: "Alle Biometrie-Vorgaben und Bürgeramt-Regeln für den Personalausweis.",
    url: "https://visabildio.de/de/passbild-personalausweis-online",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/de-personalausweis-passbild-2026.jpg", width: 1200, height: 675, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Passbild Personalausweis 2026 | Visabildio", description: config.lead, images: ["https://visabildio.de/images/de-personalausweis-passbild-2026.jpg"] },
};

export default function PassbildPersonalausweisOnlinePage() {
  return <SeoKeywordLanding config={config} />;
}
