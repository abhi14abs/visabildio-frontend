import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Lock, Zap, ShieldCheck, CheckCircle2, Check, ArrowRight, X, Star } from "lucide-react";

/* ─── Metadata ─── */
export const metadata: Metadata = {
  title: "Biometrisches Passbild prüfen, erstellen & Maße (35×45 mm) | Online Check | Visabildio",
  description:
    "Biometrisches Passbild online prüfen & erstellen: 35×45 mm Schablone für Reisepass, Personalausweis & ePass. Sofort-Check für Brille, Schärfe, Format & Hintergrund. Jetzt kostenlos testen!",
  keywords: [
    "biometrisches Passbild",
    "passbild prüfen",
    "biometrisches passbild check",
    "passbild größe",
    "passbild überprüfen",
    "biometrisches passbild prüfen online kostenlos",
    "passbild online erstellen",
    "biometrisches Passbild Anforderungen",
    "Passbild Reisepass",
    "Passbild Personalausweis",
    "Passbild Größe 35x45",
    "passbild format",
    "passbild check online",
    "passbild selbst machen",
    "passbilder mit brille oder ohne",
    "passfoto kleidung",
    "digitales lichtbild",
    "wie alt dürfen passbilder sein",
  ],
  alternates: {
    canonical: "https://visabildio.de/de/biometrisches-passbild",
    languages: {
      en: "https://visabildio.de/passport-photos",
      fr: "https://visabildio.de/fr/photo-passeport",
      de: "https://visabildio.de/de/biometrisches-passbild",
      "x-default": "https://visabildio.de/passport-photos",
    },
  },
  openGraph: {
    title: "Biometrisches Passbild prüfen & online erstellen | Visabildio",
    description:
      "Biometrisches Passbild für Reisepass und Personalausweis (35×45 mm) online prüfen & erstellen. Sofortige KI-Analyse nach Bundesdruckerei-Norm.",
    url: "https://visabildio.de/de/biometrisches-passbild",
    type: "website",
    locale: "de_DE",
    images: [
      {
        url: "https://visabildio.de/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Biometrisches Passbild online prüfen & erstellen - Visabildio",
      },
    ],
  },
};

/* ─── Constants ─── */
const ctaHref = "/de/passbild-online?type=germany-passport";

/* ─── Data ─── */
const trustBadges = [
  { icon: Lock, text: "Fotos werden nicht gespeichert" },
  { icon: Zap, text: "Fertig in 30 Sekunden" },
  { icon: ShieldCheck, text: "Nach Bundesdruckerei-Norm" },
  { icon: CheckCircle2, text: "Kostenlose Vorprüfung" },
];

const steps = [
  {
    n: "1",
    title: "Foto hochladen",
    desc: "Laden Sie ein aktuelles Selfie oder Porträtfoto hoch. Ein Smartphone-Foto in normalem Licht reicht aus.",
  },
  {
    n: "2",
    title: "KI prüft und korrigiert",
    desc: "Die KI misst Kopfgröße, Augenposition und Belichtung, tauscht den Hintergrund aus und gleicht das Ergebnis an die ICAO-Norm 9303 an.",
  },
  {
    n: "3",
    title: "Foto herunterladen",
    desc: "Sie laden das fertige Passbild als Datei herunter oder bestellen den Druckbogen für dm, Rossmann oder CEWE.",
  },
];

const specs = [
  { label: "Format", value: "35 × 45 mm", detail: "Hochformat, ohne Rand, in Farbe (ca. 413 × 531 Pixel bei 300 DPI)" },
  { label: "Gesichtshöhe", value: "32–36 mm", detail: "Kinn bis Haaransatz (70–80 % der Gesamthöhe)" },
  { label: "Hintergrund", value: "Hellgrau / Weiß", detail: "Einfarbig, neutral, ohne Schatten oder Muster" },
  { label: "Kopfhaltung", value: "Frontal und gerade", detail: "Kein Neigen oder Drehen des Kopfes" },
  { label: "Augen & Brille", value: "Offen & sichtbar", detail: "Brille erlaubt (keine Reflexionen, Gestell darf Augen nicht verdecken)" },
  { label: "Mimik", value: "Neutral", detail: "Mund geschlossen, keine sichtbaren Zähne, kein Lächeln" },
  { label: "Belichtung", value: "Gleichmäßig", detail: "Kein Schatten im Gesicht, kein harter Blitz, kein Gegenlicht" },
  { label: "Aktualität", value: "Max. 6 Monate", detail: "Muss das aktuelle Erscheinungsbild für das Bürgeramt zeigen" },
];

const doList = [
  "Halten Sie eine neutrale Mimik mit geschlossenem Mund und Blick geradeaus.",
  "Blicken Sie frontal in die Kamera und richten Sie den Kopf waagerecht aus.",
  "Tragen Sie Kleidung (z.B. dunkles Hemd/T-Shirt), die sich vom hellen Hintergrund abhebt.",
  "Nutzen Sie weiches Tageslicht oder eine gleichmäßige Innenraumbeleuchtung.",
  "Verwenden Sie eine Aufnahme, die nicht älter als sechs Monate ist.",
];

const dontList = [
  "Vermeiden Sie getönte Brillengläser oder dicke Gestelle, die Pupillen verdecken.",
  "Tragen Sie keine Kopfbedeckungen (außer aus nachgewiesenen religiösen Gründen).",
  "Vermeiden Sie weiße Kleidung, die vor dem hellen Hintergrund verschwimmt.",
  "Vermeiden Sie Schatten im Gesicht, unter der Nase oder auf dem Hintergrund.",
  "Bearbeiten Sie das Foto nicht nachträglich mit Schönheitsfiltern oder Weichzeichnern.",
];

const useCases = [
  {
    title: "Reisepass",
    desc: "Das Foto erfüllt die Vorgaben der Bundesdruckerei für den biometrischen Reisepass und wird ohne Rückfragen angenommen.",
  },
  {
    title: "Personalausweis",
    desc: "Reisepass und Personalausweis folgen derselben ICAO-Norm. Sie nutzen dasselbe Foto also für beide Dokumente.",
  },
  {
    title: "ePass und Visum",
    desc: "Auch der ePass sowie viele Visa-Anträge im Ausland verlangen dieselben internationalen biometrischen Standards.",
  },
  {
    title: "Baby- und Kinderpass",
    desc: "Die KI erkennt Babygesichter zuverlässig. Bei Kindern bis fünf Jahren prüfen Behörden Blick und Mimik zudem milder.",
  },
];

const benefits = [
  "Die Bildverarbeitung folgt der aktuellen ICAO-Norm 9303.",
  "Der Hintergrund wechselt automatisch zu einheitlichem Hellgrau.",
  "Die KI misst die Gesichtshöhe exakt und schneidet auf 35 × 45 mm zu.",
  "Belichtung, Schärfe und Kontrast werden automatisch korrigiert.",
  "Sie laden das Ergebnis sofort als JPEG oder druckfertiges PDF herunter.",
  "Sie bestellen wahlweise einen Druckbogen für dm, Rossmann oder CEWE.",
  "Das System speichert Ihre Fotos nach der Verarbeitung nicht.",
  "Das Tool eignet sich gleichermaßen für Babys, Kinder und Erwachsene.",
];

const stats = [
  { val: "35×45 mm", label: "Amtliche Passbildgröße in Deutschland" },
  { val: "< 30 Sek.", label: "Von der Aufnahme bis zum fertigen Foto" },
  { val: "ICAO 9303", label: "Zugrunde liegende internationale Norm" },
  { val: "0", label: "Gespeicherte Fotos nach der Verarbeitung" },
];

const faqs = [
  {
    q: "Wie kann ich mein Passbild online prüfen, ob es biometrisch ist?",
    a: "Mit dem kostenlosen Passbild-Check von Visabildio laden Sie Ihr Foto einfach hoch: Die KI analysiert in Echtzeit die amtlichen ICAO- und Bundesdruckerei-Vorgaben: Gesichtshöhe (32–36 mm), Augenabstand, waagerechte Ausrichtung, Schärfe, Belichtung und neutralen Hintergrund. Bei Abweichungen wird das Foto automatisch angepasst.",
  },
  {
    q: "Welche Maße hat ein biometrisches Passbild in Deutschland?",
    a: "Das offizielle Passbildformat in Deutschland beträgt 35 × 45 mm (Breite × Höhe). Die Gesichtshöhe vom Kinn bis zum Haaransatz muss zwischen 32 und 36 mm liegen (70–80 % des Bildes). Bei 300 DPI entspricht dies einer Auflösung von mindestens 413 × 531 Pixeln.",
  },
  {
    q: "Darf man beim biometrischen Passbild eine Brille tragen?",
    a: "Ja, normale Korrektionsbrillen und Sehhilfen sind auf dem deutschen Passbild erlaubt. Wichtig: Die Gläser dürfen weder getönt noch verspiegelt sein, es darf keine störenden Reflexionen/Lichtspiegelungen geben und das Gestell darf die Augen oder Pupillen nicht verdecken. Sonnenbrillen sind streng unzulässig. Wer auf Nummer sicher gehen möchte, nimmt die Brille für das Foto ab.",
  },
  {
    q: "Welche Kleidung sollte man auf einem Passfoto tragen?",
    a: "Empfohlen wird alltagstaugliche Kleidung in dunklen oder kräftigen Farben (z.B. Dunkelblau, Schwarz, Grau, Rot oder Grün), da diese einen guten Kontrast zum hellgrauen oder weißen Hintergrund bildet. Vermeiden Sie weiße oder sehr helle Oberteile, auffällige Muster und Uniformen.",
  },
  {
    q: "Wie alt darf ein Passbild für Personalausweis und Reisepass sein?",
    a: "Ein Passbild darf für Personalausweis, Reisepass und Führerschein maximal 6 Monate alt sein. Es muss Ihr aktuelles Erscheinungsbild unverfälscht wiedergeben, um bei Behörden und Grenzkontrollen einwandfrei akzeptiert zu werden.",
  },
  {
    q: "Was gilt für Frauen bei Frisur und Make-up beim Passbild?",
    a: "Die Gesichtskontur von der Stirn bis zur Kinnspitze sowie beide Wangen müssen vollständig sichtbar sein. Haare sollten daher nicht ins Gesicht hängen – binden Sie lange Haare am besten nach hinten oder streichen Sie sie hinter die Ohren. Dezentes Tages-Make-up ist erlaubt; stark glänzendes Make-up oder auffälliger Gesichtsschmuck sollten vermieden werden.",
  },
  {
    q: "Was gilt für das digitale Passfoto beim Bürgeramt ab 2025/2026?",
    a: "Seit Mai 2025 nehmen viele deutsche Bürgerämter Passbilder für Personalausweis und Reisepass digital über behördliche Terminals oder zertifizierte Cloud-Übertragungen entgegen. Für Visa, ePassports im Ausland, Gesundheitskarten, Führerscheine und Konsulate können Sie Ihr Foto weiterhin online erstellen, herunterladen und digital einreichen oder ausdrucken.",
  },
  {
    q: "Ist ein biometrisches Passbild für ein Baby oder Kleinkind Pflicht?",
    a: "Ja, ab der Geburt benötigt jedes Kind für Auslandsreisen ein eigenes Reisedokument mit biometrischem Foto. Bei Babys und Kleinkindern unter 5 Jahren werden Kriterien wie offene Augen, geschlossener Mund oder frontaler Blick von Behörden jedoch deutlich milder bewertet.",
  },
];

/* ─── JSON-LD structured data ─── */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "HowTo",
      name: "Biometrisches Passbild online erstellen",
      step: steps.map((s) => ({
        "@type": "HowToStep",
        name: s.title,
        text: s.desc,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Startseite",
          item: "https://visabildio.de/de",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Biometrisches Passbild",
          item: "https://visabildio.de/de/biometrisches-passbild",
        },
      ],
    },
    {
      "@type": "Service",
      name: "Biometrisches Passbild online erstellen",
      provider: {
        "@type": "Organization",
        name: "Visabildio",
        url: "https://visabildio.de/de",
      },
      areaServed: "DE",
      serviceType: "Biometric Passport Photo Generator",
    },
  ],
};

/* ─── Page ─── */
export default function BiometrischesPassbildPage() {
  return (
    <div className="bg-white text-slate-900 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ══════════════ HERO ══════════════ */}
      <section className="bg-white border-b border-slate-200">
        {/* Gov-style top accent bar */}
        <div className="h-1 bg-blue-700 w-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

            {/* ── TEXT COLUMN ── */}
            <div className="flex-1 w-full">
              <div className="inline-flex items-center gap-2 bg-blue-50/70 border border-blue-200 rounded px-3 py-1.5 mb-5">
                <span className="w-2 h-2 rounded-full bg-blue-600 inline-block" />
                <span className="text-xs font-semibold text-blue-800 tracking-wide uppercase">
                  Offizielle Passbild-Schablone 35×45 mm · ICAO &amp; Bundesdruckerei-Vorgabe
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-3">
                Biometrisches Passbild prüfen &amp; online erstellen
              </h1>
              <p className="text-lg sm:text-xl text-slate-500 font-normal mb-5 leading-snug">
                Offizielle Maße 35 × 45 mm für Reisepass &amp; Personalausweis – kostenlos prüfen in 30 Sekunden
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7 max-w-lg">
                Unser Online-Passbild-Check misst Kopfgröße (32–36 mm), Augenlinie, Schärfe und Hintergrund automatisch nach den Vorgaben der Bundesdruckerei. Passbild selbst machen mit dem Smartphone – ohne Fotostudio.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-7">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-6 py-3 rounded transition-colors"
                >
                  Passbild jetzt prüfen &amp; erstellen <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#anforderungen"
                  className="inline-flex items-center justify-center border border-slate-300 hover:border-slate-400 text-slate-700 text-sm font-semibold px-6 py-3 rounded transition-colors"
                >
                  Passbild Maße &amp; Schablone
                </Link>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                  ))}
                </div>
                <span className="text-sm text-slate-600 font-medium">
                  Automatische Prüfung · Keine Annahmegarantie
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {trustBadges.map((t, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs font-medium text-slate-700"
                  >
                    <t.icon className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{t.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── IMAGE COLUMN ── */}
            <div className="w-full lg:w-auto flex flex-col items-center gap-3">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">
                Beispielergebnis
              </div>

              {/* Aspect Ratio Container for Example Image (35mm x 45mm approx aspect ratio) */}
              <div
                className="relative overflow-hidden rounded bg-slate-100 shadow-sm border border-slate-200"
                style={{
                  aspectRatio: "35 / 45",
                  width: "100%",
                  maxWidth: "380px",
                }}
              >
                <Image
                  src="https://res.cloudinary.com/dipzpwbbk/image/upload/v1783080868/Norway-passport-size-photo_iq6eep.jpg"
                  alt="Beispiel eines biometrischen Passbilds für Reisepass und Personalausweis nach ICAO-Norm"
                  width={380}
                  height={380}
                  priority
                  className="h-auto w-full object-cover"
                />
                <div
                  className="absolute bottom-3 right-3 bg-blue-700 text-white text-xs font-semibold px-2.5 py-1 rounded inline-flex items-center gap-1"
                >
                  Geprüft <Check className="w-3 h-3" />
                </div>
              </div>

              <p className="text-xs text-slate-400 text-center max-w-xs">
                35 × 45 mm · Hellgrauer Hintergrund · Sofort druckfertig
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════ WAS IST EIN BIOMETRISCHES PASSBILD ══════════════ */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Was ist ein biometrisches Passbild?
          </h2>
          <p className="mb-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Ein biometrisches Passbild unterscheidet sich deutlich von einem gewöhnlichen
            Porträtfoto. Es folgt der internationalen ICAO-Norm 9303 und ermöglicht dadurch
            die automatische Gesichtserkennung an modernen Ausweisdokumenten mit
            elektronischem Chip.
          </p>
          <p className="mb-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            In Deutschland gelten diese Vorgaben für alle hoheitlichen Dokumente: Reisepass,
            Personalausweis und ePass. Die Bundesdruckerei und das Auswärtige Amt
            veröffentlichen konkrete Maßtabellen, an denen sich Behörden bei der Annahme
            eines Fotos strikt orientieren. Schon kleine Abweichungen, etwa ein zu dunkler
            Hintergrund oder eine falsche Gesichtshöhe, führen häufig zur Ablehnung.
          </p>
          <p className="mb-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Seit dem 1. Mai 2025 verändert sich zusätzlich der Übermittlungsweg: Viele
            Meldebehörden nehmen Passbilder nicht mehr nur als Papierabzug an, sondern
            verlangen eine digitale Aufnahme vor Ort oder eine digitale Übermittlung durch
            einen zugelassenen Fotodienstleister. Klären Sie den genauen Ablauf am besten
            direkt mit Ihrem Bürgeramt, denn die Umsetzung unterscheidet sich von Kommune
            zu Kommune.
          </p>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            Visabildio übernimmt die technische Prüfung unabhängig vom Übermittlungsweg.
            Die KI analysiert Bildgröße, Gesichtshöhe, Kopfposition, Belichtung,
            Hintergrundfarbe und Schärfe und korrigiert Abweichungen in Echtzeit. Sie
            benötigen weder ein Fotostudio noch einen Termin, ein gewöhnliches
            Smartphone-Foto reicht als Ausgangspunkt vollkommen aus. Das Ergebnis laden Sie
            anschließend herunter und reichen es bei der Behörde oder Ihrem
            Fotodienstleister ein.
          </p>
        </div>
      </section>

      {/* ══════════════ 3 SCHRITTE ══════════════ */}
      <section className="border-y-2 border-slate-100 bg-slate-50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">So funktioniert es</p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Biometrisches Passbild in drei Schritten
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500">
              Sie benötigen kein Fotostudio. Der gesamte Ablauf läuft online, direkt am
              Smartphone oder Computer.
            </p>
          </div>

          <ol className="grid list-none gap-6 p-0 sm:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="flex flex-col gap-3 rounded-2xl border-2 border-slate-200 bg-white p-6 sm:p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-lg font-black text-white">
                  {s.n}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ══════════════ ANFORDERUNGEN TABELLE ══════════════ */}
      <section id="anforderungen" className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 sm:mb-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">Offizielle Vorgaben</p>
            <h2 className="mb-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Anforderungen an das biometrische Passbild
            </h2>
            <p className="max-w-2xl leading-relaxed text-slate-500">
              Diese Kriterien entsprechen den aktuellen Vorgaben der Bundesdruckerei und der
              ICAO-Norm 9303. Visabildio prüft jeden dieser Punkte automatisch, bevor Sie
              Ihr Foto herunterladen.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border-2 border-slate-200">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 bg-slate-50">
                  <th scope="col" className="w-1/4 px-5 py-4 font-bold text-slate-700">Kriterium</th>
                  <th scope="col" className="w-1/3 px-5 py-4 font-bold text-slate-700">Vorschrift</th>
                  <th scope="col" className="px-5 py-4 font-bold text-slate-700">Hinweis</th>
                </tr>
              </thead>
              <tbody>
                {specs.map((s, i) => (
                  <tr
                    key={s.label}
                    className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}
                  >
                    <td className="px-5 py-4 font-semibold text-slate-800">{s.label}</td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                        {s.value}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-500">{s.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ══════════════ DO / DON'T ══════════════ */}
      <section className="border-y-2 border-slate-100 bg-slate-50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">Checkliste</p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Das gehört auf ein gutes Passbild
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100">
                  <Check className="h-4 w-4 text-blue-600" />
                </span>
                Das sollten Sie tun
              </h3>
              <ul className="flex flex-col gap-3">
                {doList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-snug text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100">
                      <Check className="h-3 w-3 text-blue-600" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-100">
                  <X className="w-4 h-4 text-red-600" />
                </span>
                Das sollten Sie vermeiden
              </h3>
              <ul className="flex flex-col gap-3">
                {dontList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-snug text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100">
                      <X className="w-3 h-3 text-red-600" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ ANWENDUNGSFÄLLE ══════════════ */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">Einsatzbereiche</p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Für diese Dokumente nutzen Sie das Foto
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500">
              Ein biometrisches Passbild von Visabildio gilt für mehrere amtliche Dokumente
              gleichzeitig.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((u) => (
              <div key={u.title} className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-6">
                <h3 className="mb-2 font-bold text-slate-900">{u.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ VORTEILE ══════════════ */}
      <section className="border-y-2 border-slate-100 bg-slate-50 px-4 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">Warum Visabildio</p>
            <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Biometrisches Passbild ohne Fotostudio
            </h2>
            <p className="mb-6 leading-relaxed text-slate-500">
              Ein klassisches Passfoto beim Fotografen kostet Zeit, einen Termin und meist
              zwischen 8 und 15 Euro. Visabildio ersetzt diesen Weg durch eine
              automatisierte Lösung, die alle behördlichen Anforderungen zuverlässig
              erfüllt, bequem von zu Hause aus.
            </p>
            <ul className="mb-8 flex flex-col gap-3">
              {benefits.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm leading-snug text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100">
                    <Check className="h-3 w-3 text-blue-600" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-3.5 font-bold text-white transition-colors hover:bg-blue-700"
            >
              Jetzt Passbild erstellen <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 rounded-2xl border-2 border-blue-200 bg-blue-100 p-8 sm:p-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="text-2xl font-black leading-none text-blue-700 sm:text-3xl">{s.val}</span>
                <span className="text-xs leading-tight text-slate-600">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ FAQ ══════════════ */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">Häufige Fragen</p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              FAQ zum biometrischen Passbild
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500">
              Alles Wichtige zu Maßen, Anforderungen und der Verwendung Ihres biometrischen
              Passbildes.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <details key={f.q} className="group overflow-hidden rounded-xl border-2 border-slate-200 bg-white">
                <summary className="flex cursor-pointer select-none list-none items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5">
                  <h3 className="text-base font-bold text-slate-900">{f.q}</h3>
                  <span className="shrink-0 text-2xl font-light text-blue-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="border-t-2 border-slate-100 px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-500 sm:px-6">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}