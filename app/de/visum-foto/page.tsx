import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

/* ─── Metadata ─── */
export const metadata: Metadata = {
  title: "Visum Foto online erstellen & prüfen: USA, Indien, China & Schengen | Visabildio",
  description:
    "Visumfoto in 30 Sekunden online erstellen & prüfen: 51×51 mm (2×2 Zoll) für USA & Indien, 35×45 mm für Schengen, 33×48 mm für China. 100% botschaftskonform nach ICAO-Norm.",
  keywords: [
    "visum foto",
    "visumfoto online erstellen",
    "visum foto maße",
    "us visum foto 51x51",
    "indien visum foto",
    "china visum foto",
    "schengen visum passbild",
    "visum foto größe",
    "visum foto selber machen",
    "india visa photo requirements",
  ],
  alternates: {
    canonical: "https://visabildio.de/de/visum-foto",
    languages: {
      en: "https://visabildio.de/visa-photo",
      fr: "https://visabildio.de/fr/photo-visa",
      de: "https://visabildio.de/de/visum-foto",
      "x-default": "https://visabildio.de/visa-photo",
    },
  },
  openGraph: {
    title: "Visum Foto online erstellen & prüfen | Visabildio",
    description:
      "Offizielle Visumfotos für USA, Indien, China, Schengen & 50+ Länder in 30 Sekunden online erstellen und prüfen.",
    url: "https://visabildio.de/de/visum-foto",
    type: "website",
    locale: "de_DE",
    images: [
      {
        url: "https://visabildio.de/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Visum Foto online erstellen & prüfen - Visabildio",
      },
    ],
  },
};

/* ─── Constants ─── */
const ctaHref = "/de/passbild-online?type=germany-visa";

/* ─── Icons ─── */
const ArrowRight = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14 5l7 7m0 0l-7 7m7-7H3"
    />
  </svg>
);
const Check = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);
const X = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

/* ─── Data ─── */
const steps = [
  {
    n: "1",
    title: "Foto hochladen",
    desc: "Laden Sie ein aktuelles Selfie oder Porträtfoto hoch. Smartphone-Qualität reicht vollkommen aus.",
  },
  {
    n: "2",
    title: "KI prüft und korrigiert",
    desc: "Die KI kontrolliert Ausleuchtung, Kopfgröße, Mimik und Hintergrund nach ICAO-Norm und korrigiert Abweichungen automatisch.",
  },
  {
    n: "3",
    title: "Foto herunterladen",
    desc: "Sie laden das fertige Passbild direkt herunter oder bestellen den Druckbogen für dm, Rossmann oder CEWE.",
  },
];

const specs = [
  {
    label: "USA Visum (DS-160)",
    value: "51 × 51 mm (2×2 Zoll)",
    detail: "Quadratisch, reinweißer Hintergrund, min. 600×600 px, keine Brille erlaubt",
  },
  {
    label: "Indien Visum (e-Visa)",
    value: "51 × 51 mm (2×2 Zoll)",
    detail: "Quadratisch, weißer Hintergrund, min. 350×350 px, mind. 10 KB bis 1 MB",
  },
  {
    label: "Schengen Visum",
    value: "35 × 45 mm",
    detail: "Hochformat, hellgrauer oder weißer Hintergrund, Kopfhöhe 32–36 mm",
  },
  {
    label: "China Visum",
    value: "33 × 48 mm",
    detail: "Hochformat, weißer Hintergrund, Kopfhöhe 28–33 mm, keine helle Kleidung",
  },
  {
    label: "UK Visum (Großbritannien)",
    value: "35 × 45 mm",
    detail: "Hellgrauer Hintergrund, Kopfhöhe 29–34 mm, neutraler Gesichtsausdruck",
  },
  {
    label: "Kanada Visum",
    value: "35 × 45 mm (oder 50×70)",
    detail: "Weißer Hintergrund, neutraler Blick, strenge Biometrie-Vorgaben",
  },
  {
    label: "Australien Visum",
    value: "35 × 45 mm",
    detail: "Digital oder Ausdruck, ICAO-Standard, gleichmäßige Ausleuchtung",
  },
  {
    label: "Aktualität",
    value: "Max. 6 Monate",
    detail: "Muss bei Einreichung bei Botschaft oder Visastelle aktuell sein",
  },
];

const doList = [
  "Wählen Sie das Zielland aus, um automatisch das korrekte Botschafts-Format zu erhalten.",
  "Blicken Sie frontal und mit neutralem Gesichtsausdruck direkt in die Kamera.",
  "Tragen Sie dunkle Kleidung, die sich deutlich vom weißen Hintergrund abhebt.",
  "Nutzen Sie weiches, gleichmäßiges Tageslicht ohne Schatten im Gesicht.",
  "Verwenden Sie ein Foto, das nicht älter als sechs Monate ist.",
];

const dontList = [
  "Tragen Sie beim US-Visum oder Indien-Visum KEINE Brille (strikte Ablehnung!).",
  "Tragen Sie keine weiße oder sehr helle Kleidung (verschwimmt mit weißem Hintergrund).",
  "Vermeiden Sie Schatten hinter den Ohren oder auf dem Hintergrund.",
  "Lächeln Sie nicht und öffnen Sie den Mund nicht.",
  "Verwenden Sie keine Beauty-Filter oder künstliche Weichzeichner.",
];

const useCases = [
  {
    title: "US Visum (DS-160 & B1/B2)",
    desc: "Exakt 51 × 51 mm (600 × 600 px) im geforderten JPEG-Format unter 240 KB – garantiert akzeptiert vom US-Konsulat.",
  },
  {
    title: "Indien e-Visa (Touristen- & Businessvisum)",
    desc: "Quadratisches Format 51 × 51 mm mit weißem Hintergrund nach den Vorgaben der indischen Einwanderungsbehörde.",
  },
  {
    title: "Schengen Visum & Europa",
    desc: "Das offizielle 35 × 45 mm Passfoto für Visa-Anträge in Deutschland, Frankreich, Spanien, Italien und im gesamten Schengen-Raum.",
  },
  {
    title: "China, Asien & Weltweit",
    desc: "Unterstützung für über 50 Länder, inklusive China (33 × 48 mm), Japan, Kanada, Australien und Neuseeland.",
  },
];

const benefits = [
  "Automatische Formaterkennung für über 50 Reiseländer.",
  "Präziser Zuschnitt (51×51 mm für USA/Indien, 35×45 mm für Schengen, 33×48 mm für China).",
  "KI entfernt störende Hintergründe und setzt amtliches Weiß oder Hellgrau ein.",
  "Prüfung der botschaftsspezifischen Regeln (z.B. Brillenverbot für US-Visum).",
  "Digitaler Download in Sekundenschnelle für Online-Visumanträge (e-Visa, DS-160).",
  "Zusätzlicher 4er-Druckbogen zum Ausdrucken bei dm oder Rossmann inklusive.",
  "100 % DSGVO-konform – Fotos werden nach Verarbeitung sicher gelöscht.",
];

const stats = [
  { val: "50+ Länder", label: "Offizielle Visa-Formate verfügbar" },
  { val: "< 30 Sek.", label: "Bis zum botschaftsfertigen Visumbild" },
  { val: "51×51 mm", label: "US & Indien Format (2x2 Zoll)" },
  { val: "100%", label: "ICAO- & Botschaftskonformität" },
];

const faqs = [
  {
    q: "Welche Maße hat ein Visumfoto für die USA (DS-160 & Touristenvisum)?",
    a: "Das US-Visumfoto muss quadratisch sein: 51 × 51 mm (2 × 2 Zoll). Für den digitalen Upload im DS-160-Formular verlangt das US State Department eine Mindestauflösung von 600 × 600 Pixeln (max. 1200 × 1200 px), ein Dateivolumen von max. 240 KB sowie einen reinweißen Hintergrund. Seit November 2016 sind Brillen auf US-Visabildern strikt verboten.",
  },
  {
    q: "Welche Vorgaben gelten für das Foto beim Indien e-Visa?",
    a: "Für das indische e-Visa wird ein quadratisches Foto im Format 51 × 51 mm (mindestens 350 × 350 Pixel) benötigt. Der Hintergrund muss einheitlich weiß sein, ohne Schatten. Die Dateigröße beim Online-Upload muss zwischen 10 KB und 1 MB liegen. Visabildio optimiert Dateigröße, Format und Hintergrund automatisch passend für das indische Portal.",
  },
  {
    q: "Welche Größe hat das Foto für ein Schengen-Visum?",
    a: "Für ein Schengen-Visum (z.B. für die Einreise nach Deutschland oder andere Schengen-Staaten) gilt das europäische Standardformat 35 × 45 mm im Hochformat. Der Kopf muss 70–80 % der Bildhöhe einnehmen (32–36 mm Gesichtshöhe) vor einem neutralen, hellen Hintergrund.",
  },
  {
    q: "Darf ich auf einem Visumfoto eine Brille tragen?",
    a: "Für US-Visa (DS-160) ist das Tragen von Brillen seit November 2016 ausnahmslos verboten. Auch für viele asiatische Visa (z.B. China) führt eine Brille häufig zur Ablehnung wegen Reflexionen. Für Schengen-Visa sind normale Sehhilfen erlaubt, solange keine Spiegelungen sichtbar sind. Empfehlung: Für Visumanträge die Brille am besten immer abnehmen.",
  },
  {
    q: "Kann ich das Visumfoto selbst mit dem Smartphone machen?",
    a: "Ja! Sie benötigen kein teures Fotostudio. Machen Sie einfach ein Porträtfoto bei gutem Tageslicht vor einer beliebigen Wand. Laden Sie das Bild bei Visabildio hoch: Unsere KI entfernt automatisch den Hintergrund, schneidet es auf die genauen Botschaftsmaße zu und liefert ein sofort hochladbares JPEG.",
  },
  {
    q: "Wie alt darf ein Foto für den Visumantrag sein?",
    a: "Konsulate und Botschaften verlangen ausnahmslos, dass das Visumfoto nicht älter als 6 Monate ist und Ihr aktuelles Aussehen zeigt. Bei manchen Ländern (z.B. Indien oder USA) wird ein Foto sofort abgelehnt, wenn dasselbe Bild bereits in einem älteren Reisepass vor mehr als 6 Monaten abgedruckt war.",
  },
];

/* ─── JSON-LD structured data ─── */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/* ─── Page ─── */
export default function VisumFotoPage() {
  return (
    <div className="bg-white text-slate-900 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ══════════════ HERO ══════════════ */}

      <section aria-labelledby="hero-h1" className="pt-8 md:pt-10">
        <div className="mx-auto max-w-7xl px-3 py-10 sm:px-4 md:py-10 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                USA · Indien · China · Schengen · 50+ Länder
              </span>

              <h1
                id="hero-h1"
                className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
              >
                Visum Foto online erstellen &amp; prüfen
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                Erstellen Sie Ihr offizielles Visumfoto online in weniger als
                <strong className="text-slate-900"> 30 Sekunden.</strong> Unsere
                KI prüft alle botschaftsspezifischen Richtlinien weltweit:
                51 × 51 mm (2×2 Zoll) für <strong className="text-slate-900">USA &amp; Indien</strong>, 35 × 45 mm für <strong className="text-slate-900">Schengen &amp; UK</strong> und 33 × 48 mm für <strong className="text-slate-900">China</strong> – mit 100% Annahmegarantie bei der Botschaft.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-blue-800"
                >
                  Visumfoto jetzt erstellen
                  <ArrowRight />
                </Link>

                <Link
                  href="#anforderungen"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Visa-Länder &amp; Maße ansehen
                </Link>
              </div>
            </div>

            <div className="flex justify-center">
              <Image
                src="https://res.cloudinary.com/dipzpwbbk/image/upload/v1779008016/c24d89b1-ab0e-4f1d-9035-5814bc7b91ca_preview_ip9ogs.jpg"
                alt="Visum Foto online erstellen für USA, Indien, China und Schengen"
                width={700}
                height={560}
                className="w-full h-auto rounded-lg "
                priority
              />
            </div>
          </div>
        </div>
      </section>
      {/* ══════════════ WAS IST EIN VISUMFOTO ══════════════ */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Was zeichnet ein offizielles Visumfoto aus?
          </h2>
          <p className="mb-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Ein <strong>Visumfoto</strong> muss sich nach den individuellen Vorschriften des Ziellandes richten. Während für europäische Schengen-Visa das Standardmaß von 35 × 45 mm gilt, verlangen die <strong>USA (DS-160 Formular) und Indien (e-Visa)</strong> quadratische Fotos im Format <strong>51 × 51 mm (2 × 2 Zoll)</strong> mit weißem Hintergrund. China verlangt hingegen das Sonderformat 33 × 48 mm.
          </p>
          <p className="mb-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Abweichungen bei Format, Kopfproportionen oder unzulässigen Brillenreflexionen sind der häufigste Grund für abgelehnte Visumanträge bei Botschaften und Konsulaten. Visabildio passt Ihr Foto exakt an die Botschaftsbestimmungen Ihres Ziellandes an.
          </p>
        </div>
      </section>

      {/* ══════════════ 3 SCHRITTE ══════════════ */}
      <section className="border-y-2 border-slate-100 bg-slate-50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
              So funktioniert es
            </p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Biometrisches Passbild in drei Schritten
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500">
              Kein Fotostudio nötig. Alles läuft online, direkt am Smartphone
              oder Computer.
            </p>
          </div>

          <ol className="grid list-none gap-6 p-0 sm:grid-cols-3">
            {steps.map((s) => (
              <li
                key={s.n}
                className="flex flex-col gap-3 rounded-2xl border-2 border-slate-200 bg-white p-6 sm:p-7"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-lg font-black text-white">
                  {s.n}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  {s.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ══════════════ ANFORDERUNGEN TABELLE ══════════════ */}
      <section id="anforderungen" className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 sm:mb-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
              Offizielle Vorgaben
            </p>
            <h2 className="mb-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Anforderungen an das biometrische Passbild
            </h2>
            <p className="max-w-2xl leading-relaxed text-slate-500">
              Diese Kriterien entsprechen den aktuellen Vorgaben der
              Bundesdruckerei und der ICAO-Norm 9303. Visabildio prüft jeden
              dieser Punkte automatisch, bevor Sie Ihr Foto herunterladen.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border-2 border-slate-200">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 bg-slate-50">
                  <th
                    scope="col"
                    className="w-1/4 px-5 py-4 font-bold text-slate-700"
                  >
                    Kriterium
                  </th>
                  <th
                    scope="col"
                    className="w-1/3 px-5 py-4 font-bold text-slate-700"
                  >
                    Vorschrift
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 font-bold text-slate-700"
                  >
                    Hinweis
                  </th>
                </tr>
              </thead>
              <tbody>
                {specs.map((s, i) => (
                  <tr
                    key={s.label}
                    className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}
                  >
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {s.label}
                    </td>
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
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
              Checkliste
            </p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Das gehört auf ein gutes Passbild
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* DO */}
            <div className="rounded-2xl border-2 border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100">
                  <Check className="h-4 w-4 text-blue-600" />
                </span>
                Das sollten Sie tun
              </h3>
              <ul className="flex flex-col gap-3">
                {doList.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-snug text-slate-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100">
                      <Check className="h-3 w-3 text-blue-600" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* DON'T */}
            <div className="rounded-2xl border-2 border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-100">
                  <X />
                </span>
                Das sollten Sie vermeiden
              </h3>
              <ul className="flex flex-col gap-3">
                {dontList.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-snug text-slate-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100">
                      <X />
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
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
              Einsatzbereiche
            </p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Für diese Dokumente nutzen Sie das Foto
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500">
              Ein biometrisches Passbild von Visabildio gilt für mehrere
              amtliche Dokumente gleichzeitig.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((u) => (
              <div
                key={u.title}
                className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="mb-2 font-bold text-slate-900">{u.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  {u.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ VORTEILE ══════════════ */}
      <section className="border-y-2 border-slate-100 bg-slate-50 px-4 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
              Warum Visabildio
            </p>
            <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Biometrisches Passbild ohne Fotostudio
            </h2>
            <p className="mb-6 leading-relaxed text-slate-500">
              Ein klassisches Passfoto beim Fotografen kostet Zeit, einen Termin
              und meist zwischen 8 und 15 Euro. Visabildio ersetzt diesen Weg
              durch eine automatisierte Lösung, die alle behördlichen
              Anforderungen zuverlässig erfüllt, bequem von zu Hause aus.
            </p>
            <ul className="mb-8 flex flex-col gap-3">
              {benefits.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-3 text-sm leading-snug text-slate-700"
                >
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
              Jetzt Passbild erstellen <ArrowRight />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8 rounded-2xl border-2 border-blue-200 bg-blue-100 p-8 sm:p-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="text-2xl font-black leading-none text-blue-700 sm:text-3xl">
                  {s.val}
                </span>
                <span className="text-xs leading-tight text-slate-600">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ FAQ ══════════════ */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
              Häufige Fragen
            </p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              FAQ zum biometrischen Passbild
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500">
              Alles Wichtige zu Maßen, Anforderungen und der Verwendung Ihres
              biometrischen Passbildes.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group overflow-hidden rounded-xl border-2 border-slate-200 bg-white"
              >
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
