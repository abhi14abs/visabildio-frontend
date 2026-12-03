import type { Metadata } from "next";
import HomeHero from "./components/HomeHero";
import HomeSections from "./components/HomeSections";
import HomeFAQ from "./components/HomeFAQ";
import { homeFaqs } from "@/lib/home-content";
import "./home.css";

export const metadata: Metadata = {
  title: { absolute: "Biometrisches Passbild & Visum-Foto Online (2026) | Kostenlose Prüfung | Visabildio" },
  description: "Erstellen Sie offizielle biometrische Passbilder und Visum-Fotos online für Deutschland, USA, UK, Schengen und 50+ Länder. Kostenlose KI-Prüfung, 35x45 mm Zuschnitt und Druckvorlage.",
  keywords: ["biometrisches passbild", "passbild online", "visum foto", "passfoto generator", "passbild prüfen", "35x45 mm passbild", "personalausweis foto", "reisepass foto", "schengen visum foto", "passbild druckvorlage", "dsgvo passbild"],
  alternates: { canonical: "https://visabildio.de/", languages: { de: "https://visabildio.de/", en: "https://visabildio.de/en", "x-default": "https://visabildio.de/" } },
};
export const revalidate = 3600;
export default function Home() {
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebApplication", name: "Visabildio", url: "https://visabildio.de/", applicationCategory: "PhotographyApplication", operatingSystem: "Web browser", description: "Biometrische Passbilder und Visum-Fotos für Deutschland und 50+ Länder mit kostenloser KI-Prüfung und festem Einmalpreis.", featureList: ["Länderspezifischer biometrischer Zuschnitt", "Hintergrund- und Beleuchtungsprüfung", "Hochauflösender JPEG-Download", "Druckfertige 4x6-Vorlage"], offers: { "@type": "Offer", price: "4.99", priceCurrency: "EUR", availability: "https://schema.org/InStock" } },
    { "@type": "HowTo", name: "So erstellen Sie Ihr biometrisches Passbild online", description: "Dokument wählen, Foto prüfen, Vorschau ansehen und fertiges Passbild herunterladen.", step: [
      { "@type": "HowToStep", position: 1, name: "Dokument auswählen", text: "Wählen Sie Deutschland (Reisepass, Personalausweis, Führerschein) oder ein anderes Zielland." },
      { "@type": "HowToStep", position: 2, name: "Foto hochladen & prüfen", text: "Laden Sie ein aktuelles Porträt hoch und nutzen Sie die kostenlose automatische Prüfung für Format, Hintergrund und Licht." },
      { "@type": "HowToStep", position: 3, name: "Vorschau & Download", text: "Prüfen Sie das Ergebnis und laden Sie das hochauflösende Foto sowie die Druckvorlage sofort herunter." },
    ] },
    { "@type": "FAQPage", mainEntity: homeFaqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
  return <div className="studio-home"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} /><HomeHero /><HomeSections basePrice={4.99} /><HomeFAQ /></div>;
}
