import type { Metadata } from "next";
import SeoKeywordLanding, { type SeoPageConfig } from "../components/SeoKeywordLanding";

const config: SeoPageConfig = {
  slug: "passbilder-online-bestellen",
  keyword: "Passbilder online bestellen",
  badge: "Sofortdruck & 4×6-Vorlage · Unter 1 € drucken",
  h1: "Passbilder online bestellen oder als 4×6-Druckbogen sofort ausdrucken",
  lead: "Sie möchten günstige Passbilder online bestellen? Mit unserer druckfertigen 4×6-Zoll-Vorlage (10×15 cm) erhalten Sie bis zu 6 biometrische Passbilder, die Sie sofort bei dm, Rossmann, Müller oder zu Hause ausdrucken können.",
  ctaLabel: "Druckvorlage jetzt erstellen",
  ctaHref: "/passport-photo-print-template-generator",
  secondaryCtaLabel: "Passfoto online zuschneiden",
  secondaryCtaHref: "/de/passbild-online",
  image: {
    src: "/images/demo-compliant-portrait.png",
    alt: "Druckfertiges Passbild für 4x6-Zoll-Fotobogen",
    caption: "Perfekt zugeschnittene Passbilder für 10×15 cm (4×6″) oder A4-Druckbögen bei 300 DPI.",
  },
  highlights: [
    "Kein Warten auf Postversand: Sofort-Download",
    "10×15 cm (4×6″) Vorlage mit 4–6 Passbildern",
    "Bei dm / Rossmann für ca. 0,35 € sofort drucken",
    "Präzise Schnittmarken für sauberes Ausschneiden",
  ],
  sections: [
    {
      id: "kostenvergleich",
      heading: "Passbilder online bestellen vs. Sofort-Druckvorlage",
      paragraphs: [
        "Klassische Online-Fotodienste verlangen für den Versand von 4 bis 6 gedruckten Passbildern oft 8–15 € inklusive Porto und 2–4 Tage Lieferzeit. Mit einer fertigen 10×15 cm Druckvorlage sparen Sie Versandkosten und Wartezeit.",
      ],
      table: {
        headers: ["Methode", "Kosten", "Wartezeit"],
        rows: [
          { label: "Visabildio 4×6″-Vorlage + Drogerie", value: "4,99 € + ca. 0,35 € Druck", note: "Sofort verfügbar" },
          { label: "Online-Fotodienst mit Versand", value: "ca. 8–15 € inkl. Porto", note: "2–4 Werktage" },
          { label: "Fotostudio vor Ort", value: "ca. 15–25 €", note: "Termin & Anfahrt" },
        ],
      },
    },
    {
      id: "drogerie-anleitung",
      heading: "So drucken Sie Ihre Passbilder bei dm, Rossmann oder Müller",
      paragraphs: [
        "Viele Drogeriemärkte bieten Fototerminals mit Sofortdruck an. Wichtig ist, dass Sie den fertigen 10×15 cm Bogen als normales Foto (ohne automatische Bildoptimierung) drucken:",
      ],
      numbered: [
        "Laden Sie bei Visabildio den 4×6″-Druckbogen (10×15 cm) auf Ihr Smartphone.",
        "Wählen Sie am Fototerminal im Markt das Standardformat 10×15 cm (nicht die teure Passfoto-Funktion).",
        "Deaktivieren Sie falls angeboten automatische Zuschnitte oder Filter.",
        "Schneiden Sie die Fotos zu Hause entlang der feinen Hilfslinien sauber aus.",
      ],
    },
  ],
  steps: [
    { title: "Foto hochladen", text: "Porträt aufnehmen und gewünschtes Format (z. B. 35×45 mm) wählen." },
    { title: "Druckbogen generieren", text: "KI erstellt automatisch ein hochauflösendes 10×15 cm Layout." },
    { title: "Sofort drucken", text: "Zu Hause auf Fotopapier oder am Terminal bei dm/Rossmann ausdrucken." },
  ],
  faqs: [
    {
      q: "Kann ich selbst gedruckte Passbilder für meinen deutschen Reisepass nutzen?",
      a: "Nein, seit Mai 2025 akzeptieren deutsche Bürgerämter für Reisepässe und Personalausweise nur noch digitale E-Passfotos (Terminal im Amt oder QR-Code vom Studio). Für Führerschein (je nach Stelle), ausländische Pässe, Visa, BahnCard oder Vereinsausweise sind gedruckte Bögen weiterhin ideal.",
    },
    {
      q: "Welches Fotopapier eignet sich für den Ausdruck zu Hause?",
      a: "Verwenden Sie glattes, unstrukturiertes Fotopapier (matt oder seidenglänzend, mind. 200 g/m²). Normales Druckerpapier ist zu dünn und verfälscht Farben.",
    },
  ],
  references: [
    { label: "BMI: Vorgaben für Papier- und Digital-Lichtbilder", url: "https://www.bmi.bund.de/DE/themen/moderne-verwaltung/ausweise-und-paesse/passbildschablone/passbildschablone-node.html" },
  ],
  relatedLinks: [
    { label: "Passfoto online erstellen", href: "/de/passfoto-online" },
    { label: "Führerschein-Foto Druckvorlage", href: "/de/fuehrerschein-foto" },
    { label: "Schengen-Visum Foto drucken", href: "/de/visum-foto" },
  ],
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
};

export const metadata: Metadata = {
  title: "Passbilder online bestellen & sofort drucken (4×6″ Vorlage) | Visabildio",
  description: "Passbilder online bestellen ohne Versandzeit: 10×15 cm (4×6″) Druckvorlage mit 6 biometrischen Fotos erstellen und sofort bei dm, Rossmann oder zu Hause drucken.",
  alternates: { canonical: "https://visabildio.de/de/passbilder-online-bestellen" },
  openGraph: {
    title: "Passbilder online bestellen & sofort drucken | Visabildio",
    description: "Erstellen Sie Ihre 10×15 cm Passbild-Druckvorlage in 30 Sekunden.",
    url: "https://visabildio.de/de/passbilder-online-bestellen",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "article",
    images: [{ url: "https://visabildio.de/images/demo-compliant-portrait.png", width: 1200, height: 630, alt: config.image.alt }],
  },
  twitter: { card: "summary_large_image", title: "Passbilder online bestellen | Visabildio", description: config.lead, images: ["https://visabildio.de/images/demo-compliant-portrait.png"] },
};

export default function PassbilderOnlineBestellenPage() {
  return <SeoKeywordLanding config={config} />;
}
