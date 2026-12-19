import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

/* ─── Metadata ─── */
export const metadata: Metadata = {
  title: "Krankenkassenkarte Foto selber machen | TK, Barmer, DAK, hkk, AOK",
  description:
    "Foto für Krankenkassenkarte (eGK) mit dem Handy selber machen: 35×45 mm passgenau für hkk.de/foto-übermitteln, dak.de/bildupload, tk.de/passbild, Barmer & AOK. Kostenlos prüfen!",
  keywords: [
    "foto für krankenkassenkarte",
    "bild für gesundheitskarte selber machen",
    "foto für krankenkassenkarte selber machen",
    "foto für gesundheitskarte",
    "foto tk karte",
    "tk bild hochladen",
    "wie muss das foto für die gesundheitskarte aussehen",
    "aok bild hochladen",
    "foto für krankenkassenkarte mit handy",
    "hkk lichtbild",
    "kkh lichtbild",
    "gesundheitskarte foto",
    "egk foto",
    "krankenkasse passbild",
    "passbild für gesundheitskarte selber machen",
  ],
  alternates: {
    canonical: "https://visabildio.de/de/gesundheitskarte-foto",
    languages: {
      de: "https://visabildio.de/de/gesundheitskarte-foto",
      "x-default": "https://visabildio.de/de/gesundheitskarte-foto",
    },
  },
  openGraph: {
    title: "Foto für Krankenkassenkarte & Gesundheitskarte selber machen | Visabildio",
    description:
      "Foto für die elektronische Gesundheitskarte (eGK) & Krankenkassenkarte online selber machen. 35×45 mm passgenau für TK, AOK, Barmer, DAK & alle GKV.",
    url: "https://visabildio.de/de/gesundheitskarte-foto",
    siteName: "Visabildio",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "https://visabildio.de/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Foto für Krankenkassenkarte & Gesundheitskarte Selber Machen - Visabildio",
      },
    ],
  },
};

/* ─── Constants ─── */
const ctaHref = "/de/passbild-online?type=germany-health-insurance";

/* ─── Icons ─── */
const ArrowRight = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);
const Check = ({ cls = "w-3.5 h-3.5 text-blue-600" }: { cls?: string }) => (
  <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);
const Cross = () => (
  <svg className="w-3.5 h-3.5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

/* ─── Data ─── */
const steps = [
  {
    n: "1",
    title: "Foto mit dem Smartphone aufnehmen",
    desc: "Stellen Sie sich vor eine helle Wand. Nutzen Sie Tageslicht aus einem Fenster. Halten Sie das Smartphone auf Augenhöhe und schauen Sie frontal in die Kamera.",
  },
  {
    n: "2",
    title: "Automatisch auf 35 × 45 mm zuschneiden",
    desc: "Unsere KI prüft Kopfposition, Hintergrund und Belichtung. Das Bild wird exakt auf das eGK-Format zugeschnitten und optimiert.",
  },
  {
    n: "3",
    title: "Download & direkt bei der Kasse einreichen",
    desc: "Laden Sie das fertige JPEG herunter und übermitteln Sie es über das Online-Portal Ihrer Krankenkasse – binnen Sekunden.",
  },
];

const specs = [
  {
    krit: "Format",
    vorschrift: "35 × 45 mm",
    hinweis: "Hochformat ohne Rand – entspricht dem gängigen Passfoto-Standard (AOK)",
  },
  {
    krit: "Kopfgröße",
    vorschrift: "70–80 % der Bildfläche",
    hinweis: "Kopf mittig, vollständig sichtbar von Scheitel bis Kinn",
  },
  {
    krit: "Blickrichtung",
    vorschrift: "Frontal, gerade",
    hinweis: "Direkt in die Kamera, keine Drehung oder Neigung",
  },
  {
    krit: "Hintergrund",
    vorschrift: "Neutral, hell",
    hinweis: "Kein Muster, keine Schatten, klarer Kontrast zur Kleidung",
  },
  {
    krit: "Augen",
    vorschrift: "Geöffnet, sichtbar",
    hinweis: "Auch bei Brillenträgern müssen die Augen klar erkennbar sein",
  },
  {
    krit: "Dateiformat",
    vorschrift: "JPEG oder PNG",
    hinweis: "Max. 5 MB beim digitalen Upload (VIACTIV); JPEG wird von allen Kassen akzeptiert",
  },
  {
    krit: "Kopfbedeckung",
    vorschrift: "Grundsätzlich verboten",
    hinweis: "Ausnahme: religiöse Gründe – Gesicht muss vollständig sichtbar bleiben",
  },
  {
    krit: "Alter des Fotos",
    vorschrift: "Max. 6 Monate",
    hinweis: "Wichtig: Sie müssen gut wiedererkennbar sein (AOK)",
  },
];

const kassen = [
  { name: "Techniker Krankenkasse (TK)", portal: "Meine TK App & tk.de", pfad: "Versichertenkarte → Foto für TK Karte hochladen" },
  { name: "AOK (alle Bundesländer)", portal: "Meine AOK App & aok.de", pfad: "Gesundheitskarte → AOK Bild hochladen" },
  { name: "Barmer", portal: "Barmer-App & barmer.de", pfad: "Meine Gesundheitskarte → Foto einreichen" },
  { name: "DAK-Gesundheit", portal: "Meine DAK App & dak.de", pfad: "eGK → Bild hochladen" },
  { name: "hkk Krankenkasse", portal: "hkk.de / foto-übermitteln", pfad: "hkk Lichtbild online übermitteln" },
  { name: "KKH Kaufmännische Krankenkasse", portal: "kkh.de Lichtbild-Service", pfad: "Lichtbild KKH digital übermitteln" },
  { name: "VIACTIV Krankenkasse", portal: "viactiv.de Online-Portal", pfad: "VIACTIV Bild hochladen (max. 5 MB)" },
  { name: "IKK / BKK & alle weiteren GKV", portal: "Jeweiliges Online-Portal", pfad: "Versichertenbereich → Lichtbild erfassen" },
];

const doList = [
  "Frontale Aufnahme, Kopf gerade und mittig positionieren",
  "Neutraler Gesichtsausdruck mit geschlossenem Mund",
  "Heller, einfarbiger Hintergrund ohne Muster oder Objekte",
  "Augen geöffnet und für den Betrachter klar erkennbar",
  "Gleichmäßige Beleuchtung ohne harte Schatten oder Gegenlicht",
  "Aktuelles Foto, das Ihr heutiges Erscheinungsbild zeigt",
];

const dontList = [
  "Sonnenbrillen oder stark getönte Brillengläser tragen",
  "Mützen, Caps oder Hüte aufsetzen (außer religiöse Kopfbedeckungen)",
  "Starke Schatten im Gesicht oder auf dem Hintergrund erzeugen",
  "Filter, Weichzeichner oder Bildbearbeitungseffekte anwenden",
  "Gemusterte Hintergründe oder andere Personen im Bild zeigen",
  "Veraltete Aufnahmen verwenden, die Ihr Aussehen nicht mehr widerspiegeln",
];

const faqs = [
  {
    q: "Wie muss das Foto für die Gesundheitskarte und Krankenkasse aussehen?",
    a: "Das Foto für die elektronische Gesundheitskarte (eGK) entspricht dem Standard-Passbildformat: 35 × 45 mm, frontale Aufnahme, Kopf füllt ca. 70 bis 80 Prozent der Bildhöhe aus. Der Hintergrund sollte neutral und hell sein (weiß oder hellgrau). Die Augen müssen geöffnet und gut erkennbar sein. Streng biometrische Kriterien wie beim Reisepass sind nicht zwingend vorgeschrieben – ein freundlicher, neutraler Blick genügt.",
  },
  {
    q: "Kann man das Foto für die Krankenkassenkarte selber machen mit dem Handy?",
    a: "Ja, absolut. Sie können das Foto ganz einfach mit Ihrem Smartphone aufnehmen. Stellen Sie sich vor eine helle Wand bei gutem Tageslicht. Halten Sie das Handy auf Augenhöhe (oder bitten Sie jemanden um ein Foto) und schauen Sie frontal in die Kamera. Visabildio schneidet Ihr Bild anschließend automatisch auf 35 × 45 mm zu, optimiert den Hintergrund und liefert ein sofort hochladbares JPEG.",
  },
  {
    q: "Werden selbstgemachte Passbilder von der Krankenkasse angenommen?",
    a: "Ja. Gesetzliche Krankenkassen wie Techniker Krankenkasse (TK), AOK, Barmer, DAK, hkk und KKH akzeptieren selbstgemachte Passbilder, solange das Foto scharf, gut ausgeleuchtet und unverzerrt ist. Entscheidend ist die Bildqualität und die Einhaltung der Maße (35 × 45 mm), nicht wo das Foto geschossen wurde.",
  },
  {
    q: "Wie lade ich mein Foto bei der Techniker Krankenkasse (TK) hoch?",
    a: "Bei der TK können Sie Ihr Lichtbild entweder über die 'Meine TK'-App oder direkt über den TK-Upload-Service auf tk.de hochladen. Sie geben dort Ihre Versichertennummer sowie die Vorgangsnummer aus Ihrem Benachrichtigungsschreiben ein und laden das fertige 35×45 mm JPEG-Bild hoch.",
  },
  {
    q: "Wie funktioniert der Bild-Upload bei AOK, Barmer, DAK, hkk und KKH?",
    a: "Jede Krankenkasse bietet einen bequemen Online-Service: Bei der AOK nutzen Sie das Portal 'Meine AOK', bei Barmer die 'Barmer-App', bei der DAK den eGK-Fotoservice und bei der hkk die Seite hkk.de/foto-uebermitteln. Laden Sie dort einfach das von Visabildio generierte Foto hoch – es wird von den automatischen Prüfsystemen der Kassen direkt akzeptiert.",
  },
  {
    q: "Wie alt darf das Foto für die Krankenkasse sein?",
    a: "Das Foto sollte idealerweise nicht älter als sechs Monate sein, damit Ihr aktuelles Aussehen zuverlässig wiedererkannt wird. Krankenkassen speichern das digitale Lichtbild maximal zehn Jahre im System. Danach werden Sie automatisch aufgefordert, ein neues Foto einzureichen.",
  },
  {
    q: "Muss das Foto für die Krankenkassenkarte biometrisch sein?",
    a: "Nein, ein streng biometrisches Passbild nach ICAO-Norm (wie für den Reisepass) ist gesetzlich für die eGK nicht zwingend vorgeschrieben. Es genügt ein klares, gut erkennbares Passfoto mit frontalem Blick und einfarbigem Hintergrund. Ein leichtes, natürliches Lächeln wird von den meisten Kassen problemlos akzeptiert.",
  },
  {
    q: "Ist das Foto auf der Gesundheitskarte gesetzliche Pflicht?",
    a: "Ja. Nach § 291 SGB V ist die elektronische Gesundheitskarte ab dem 15. Lebensjahr verpflichtend mit einem Lichtbild auszustatten. Es dient der Identitätsprüfung beim Arztbesuch. Kinder unter 15 Jahren und pflegebedürftige Personen, die kein Foto erstellen können, sind davon ausgenommen.",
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
      name: "Foto für Krankenkassenkarte & Gesundheitskarte mit dem Handy selber machen",
      description: "Schritt-für-Schritt Anleitung, um ein passendes 35x45 mm Foto für TK, AOK, Barmer, DAK und alle Krankenkassen mit dem Smartphone aufzunehmen.",
      totalTime: "PT1M",
      step: [
        {
          "@type": "HowToStep",
          name: "Foto mit dem Smartphone aufnehmen",
          text: "Stellen Sie sich vor eine helle Wand bei Tageslicht und schauen Sie frontal in die Handykamera.",
          position: 1,
        },
        {
          "@type": "HowToStep",
          name: "Auf 35x45 mm zuschneiden und prüfen",
          text: "Laden Sie das Foto bei Visabildio hoch: Die KI schneidet das Bild automatisch zu und optimiert den Hintergrund.",
          position: 2,
        },
        {
          "@type": "HowToStep",
          name: "Im Krankenkassen-Portal hochladen",
          text: "Laden Sie das fertige Foto im Online-Portal oder der App Ihrer Krankenkasse (TK, AOK, Barmer, DAK) hoch.",
          position: 3,
        },
      ],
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
          name: "Krankenkassenkarte & Gesundheitskarte Foto",
          item: "https://visabildio.de/de/gesundheitskarte-foto",
        },
      ],
    },
    {
      "@type": "Service",
      name: "Foto für Krankenkassenkarte & Gesundheitskarte (eGK) Online Erstellen",
      provider: {
        "@type": "Organization",
        name: "Visabildio",
        url: "https://visabildio.de/de",
      },
      areaServed: "DE",
      serviceType: "Health Insurance Card Photo Generator",
    },
  ],
};

/* ─── Page ─── */
export default function GesundheitskarteFotoPage() {
  return (
    <div className="bg-white text-slate-900 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ══════════════ HERO 60/40 SPLIT ══════════════ */}
        <div className="h-1 bg-blue-700 w-full" />

      <section className=" pt-16 pb-20 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 items-center">
          {/* Left: 60% */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full w-fit">
              Für TK · AOK · Barmer · DAK · hkk · KKH · alle GKV
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.07] text-slate-900">
              Foto für{" "}
              <span className="text-blue-600">Krankenkassenkarte &amp; Gesundheitskarte</span>{" "}
              selber machen
            </h1>

            <p className="max-w-xl text-lg text-slate-600 leading-relaxed">
              Erstellen &amp; prüfen Sie Ihr Foto für die <strong>elektronische Gesundheitskarte (eGK)</strong> und Krankenkassenkarte direkt mit dem Smartphone. Automatische Anpassung auf 35 × 45 mm, neutraler Hintergrund und sofort passend für den Online-Upload bei <strong>TK, AOK, Barmer, DAK, hkk &amp; KKH</strong> – in unter 30 Sekunden, ohne Fotostudio.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-1">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-lg px-7 py-3  shadow-blue-500/20 transition-colors"
              >
                Foto für eGK erstellen <ArrowRight />
              </Link>
              <Link
                href="#anforderungen"
                className="inline-flex items-center gap-2 border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold text-base px-6 py-4  bg-white transition-colors"
              >
                Alle Anforderungen ansehen
              </Link>
            </div>
          </div>

          {/* Right: 40% */}
          <div className="lg:col-span-2">
            <div className=" overflow-hidden">
              <Image
                src="https://res.cloudinary.com/dipzpwbbk/image/upload/v1779008016/c24d89b1-ab0e-4f1d-9035-5814bc7b91ca_preview_ip9ogs.jpg"
                alt="Foto für die elektronische Gesundheitskarte online erstellen – 35x45mm, für alle gesetzlichen Krankenkassen"
                width={480}
                height={640}
                priority
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ WIE MUSS DAS FOTO AUSSEHEN? ══════════════ */}
      <section id="anforderungen" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Offizielle Vorgaben</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-4">
            Wie muss das Foto für die Gesundheitskarte aussehen?
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Das Foto für die <strong>elektronische Gesundheitskarte (eGK)</strong> folgt dem gängigen Passbild-Standard. Die Krankenkasse benötigt ein Frontalbild im Format <strong>35 × 45 mm</strong>. Ihr Kopf füllt 70 bis 80 Prozent der Bildfläche aus. Sie schauen direkt in die Kamera, der Kopf sitzt mittig und ist nicht geneigt.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Der Hintergrund bleibt neutral und hell. Ein weißer oder hellgrauer Hintergrund ohne Muster, Schatten oder störende Elemente ist ideal. Ihre Augen sind geöffnet und klar erkennbar – auch als Brillenträger. Ein neutraler Gesichtsausdruck mit geschlossenem Mund ist ausreichend. Streng biometrische Vorgaben wie beim Reisepass verlangt die Krankenkasse nicht.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            Kopfbedeckungen sind grundsätzlich untersagt. Ausnahmen gelten aus religiösen Gründen, sofern das Gesicht vollständig sichtbar bleibt. Die Kassen akzeptieren digitale Uploads meist als JPEG oder PNG mit maximal 5 MB Dateigröße. Die Kosten für die Bildaufnahme tragen Sie selbst – die Herstellung der Karte ist kostenlos.
          </p>
        </div>
      </section>

      {/* ══════════════ SELBER MACHEN ══════════════ */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Ohne Fotostudio</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-4">
            Kann man ein Foto für die Krankenkassenkarte selber machen?
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Ja, Sie können das Foto für Ihre Krankenkassenkarte selbst erstellen. Ein Smartphone oder eine Digitalkamera reicht vollkommen aus. Sie benötigen kein teures Fotostudio und keinen Termin. Die Aufnahme gelingt am besten bei Tageslicht vor einem neutralen Hintergrund.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Stellen Sie sich vor eine helle Wand oder hängen ein einfarbiges Tuch auf. Tageslicht aus einem Fenster sorgt für eine gleichmäßige Ausleuchtung ohne harte Schatten. Halten Sie die Kamera auf Augenhöhe und schauen Sie frontal hinein. Beide Wangen müssen gleichermaßen sichtbar sein. Vermeiden Sie Gegenlicht und starke Schatten im Gesicht.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            Mit einem Online-Tool wie Visabildio schneiden Sie das Bild anschließend automatisch auf das korrekte Format zu. Die KI korrigiert Hintergrund, Belichtung und Kopfposition. So erhalten Sie ein konformes eGK-Foto in weniger als 30 Sekunden.
          </p>
        </div>
      </section>

      {/* ══════════════ SELBSTEMACHTE PASSBILDER ══════════════ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Annahme & Qualität</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-4">
            Werden selbstgemachte Passbilder angenommen?
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Selbstgemachte Passbilder werden von den Krankenkassen angenommen, sofern sie die offiziellen Vorgaben erfüllen. Die AOK, Techniker Krankenkasse, Barmer, DAK und alle anderen gesetzlichen Kassen akzeptieren selbst aufgenommene Fotos, wenn diese die Qualitätskriterien treffen.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Entscheidend ist nicht, wer das Foto aufnimmt, sondern ob das Ergebnis den Anforderungen entspricht. Das Bild muss scharf, gut belichtet und frei von Bildbearbeitungseffekten sein. Filter, Weichzeichner oder künstliche Effekte führen zur Ablehnung. Auch ein gemusterter Hintergrund oder andere Personen im Bild verhindern die Annahme.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            Wenn Sie das Foto über das Online-Portal Ihrer Kasse hochladen, prüft das System meist automatisch die grundlegenden Merkmale. Bei Visabildio validieren wir das Bild bereits vor dem Download auf Format, Hintergrund und Kopfgröße. So vermeiden Sie Ablehnungen und sparen Zeit.
          </p>
        </div>
      </section>

      {/* ══════════════ ALTER DES FOTOS ══════════════ */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Gültigkeit & Aktualisierung</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-4">
            Wie alt darf das Foto für die Krankenkasse sein?
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Das Foto für die elektronische Gesundheitskarte sollte idealerweise <strong>nicht älter als sechs Monate</strong> sein. Wichtig ist, dass Sie auf dem Bild gut wiederzuerkennen sind. Die Krankenkasse nutzt das Lichtbild zur Identifizierung bei Arztbesuchen. Ein veraltetes Foto erschwert diesen Prozess und kann zur Anforderung eines neuen Bildes führen.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg mb-4">
            Die gesetzlichen Krankenkassen dürfen Ihr Lichtbild maximal zehn Jahre speichern. Nach Ablauf dieser Frist oder bei deutlichen Änderungen Ihres Erscheinungsbildes erhalten Sie automatisch Post mit der Aufforderung, ein aktuelles Foto einzureichen. Das in Papierform eingereichte Foto wird nach der Übernahme in den Datenbestand datenschutzkonform vernichtet.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            Kinder unter 15 Jahren benötigen übrigens kein Foto auf der eGK. Erst mit Vollendung des 15. Lebensjahres wird ein Lichtbild verpflichtend. Die Kasse nimmt rechtzeitig zuvor Kontakt auf, um ein aktuelles Bild anzufordern.
          </p>
        </div>
      </section>

      {/* ══════════════ 3 SCHRITTE ══════════════ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">So einfach geht&apos;s</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Gesundheitskarte Foto in 3 Schritten
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              Vom Selfie zum hochladbaren Foto für Ihre Krankenkasse – direkt am Smartphone,
              ohne Termin.
            </p>
          </div>

          <ol className="grid sm:grid-cols-3 gap-6 list-none p-0">
            {steps.map((s) => (
              <li key={s.n} className="bg-white border border-slate-200 rounded-2xl p-7 flex flex-col gap-3">
                <span className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black text-lg flex items-center justify-center  shadow-blue-500/20">
                  {s.n}
                </span>
                <h3 className="font-bold text-lg text-slate-900">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ══════════════ ANFORDERUNGEN TABELLE ══════════════ */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Offizielle Vorgaben (AOK, Barmer, VIACTIV)</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-3">
              Foto-Anforderungen für die eGK
            </h2>
            <p className="text-slate-500 leading-relaxed max-w-2xl">
              Die Anforderungen basieren auf den Vorgaben der gesetzlichen Krankenkassen sowie § 291 SGB V. Alle Punkte werden von Visabildio automatisch geprüft und angepasst.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200  bg-white">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-5 py-4 font-bold text-slate-700 w-1/4">Kriterium</th>
                  <th className="px-5 py-4 font-bold text-slate-700 w-1/3">Vorschrift</th>
                  <th className="px-5 py-4 font-bold text-slate-700">Hinweis</th>
                </tr>
              </thead>
              <tbody>
                {specs.map((s, i) => (
                  <tr key={s.krit} className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                    <td className="px-5 py-4 font-semibold text-slate-800">{s.krit}</td>
                    <td className="px-5 py-4">
                      <span className="inline-block bg-blue-50/70 text-blue-700 font-semibold px-2.5 py-0.5 rounded-md text-xs">
                        {s.vorschrift}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-500">{s.hinweis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Hinweis: Streng biometrische Anforderungen wie beim Reisepass (ICAO 9303) sind für
            die eGK nicht erforderlich – ein gut erkennbares Frontalfoto genügt (AOK).
          </p>
        </div>
      </section>

      {/* ══════════════ KRANKENKASSE UPLOAD TABELLE ══════════════ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Foto einreichen</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-3">
              Foto hochladen: So geht&apos;s bei Ihrer Krankenkasse
            </h2>
            <p className="text-slate-500 leading-relaxed max-w-2xl">
              Nach dem Download bei Visabildio übermitteln Sie das Foto direkt im Online-Portal
              Ihrer Kasse. Sie benötigen in der Regel Ihre Versichertennummer und
              die Auftragsnummer aus dem Benachrichtigungsschreiben.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200  bg-white">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-5 py-4 font-bold text-slate-700 w-1/3">Krankenkasse</th>
                  <th className="px-5 py-4 font-bold text-slate-700 w-1/3">Portal / App</th>
                  <th className="px-5 py-4 font-bold text-slate-700">Upload-Pfad</th>
                </tr>
              </thead>
              <tbody>
                {kassen.map((k, i) => (
                  <tr key={k.name} className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                    <td className="px-5 py-4 font-semibold text-slate-800">{k.name}</td>
                    <td className="px-5 py-4 text-slate-600">{k.portal}</td>
                    <td className="px-5 py-4 text-slate-500">{k.pfad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Alternativ ist bei allen Kassen der Postweg möglich. Papierabzüge werden vor
            der Kartenproduktion digitalisiert und nach Druck datenschutzgerecht vernichtet
            (Barmer/VIACTIV). Die Karte selbst ist für Versicherte kostenlos.
          </p>
        </div>
      </section>

      {/* ══════════════ DO / DON'T ══════════════ */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Checkliste</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Dos &amp; Don&apos;ts für das Gesundheitskarte Foto
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-7">
              <h3 className="font-bold text-lg text-slate-900 mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Check cls="w-4 h-4 text-blue-600" />
                </span>
                Das sollten Sie tun
              </h3>
              <ul className="flex flex-col gap-3">
                {doList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700 leading-snug">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                      <Check />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-7">
              <h3 className="font-bold text-lg text-slate-900 mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center">
                  <Cross />
                </span>
                Das sollten Sie vermeiden
              </h3>
              <ul className="flex flex-col gap-3">
                {dontList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700 leading-snug">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                      <Cross />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ VORTEILE ══════════════ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Warum Visabildio</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-4">
              Gesundheitskarte Foto – ohne Aufwand
            </h2>
            <p className="text-slate-500 leading-relaxed mb-6">
              Viele Versicherte werden unvorbereitet vom Schreiben ihrer Krankenkasse
              überrascht. Visabildio erstellt das Foto sofort, vollautomatisch und
              konform mit den Anforderungen aller gesetzlichen Krankenkassen.
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {[
                "Automatischer Zuschnitt auf 35×45 mm",
                "Hintergrundkorrektur auf Weiß/Hellgrau",
                "KI-Belichtungs- und Kontrastanpassung",
                "Sofort-Download als JPEG – direkt für den Upload",
                "Kompatibel mit allen GKV-Portalen (AOK, TK, Barmer, DAK …)",
                "Auch für Kinder ab 15 Jahren geeignet",
                "100 % datenschutzkonform – keine Speicherung Ihrer Fotos",
                "Alternative zum Fotostudio: schneller, günstiger, bequemer",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-slate-700 text-sm leading-snug">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <Check />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-xl  shadow-blue-500/20 transition-colors"
            >
              Jetzt eGK Foto erstellen <ArrowRight />
            </Link>
          </div>

          <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-10 grid grid-cols-2 gap-8">
            {[
              { val: "35×45 mm", label: "Offizielles Fotoformat (eGK)" },
              { val: "< 30 Sek", label: "Bis zum fertigen Upload-Foto" },
              { val: "§ 291 SGB V", label: "Gesetzliche Grundlage" },
              { val: "10 Jahre", label: "Max. Speicherdauer bei der Kasse" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="text-3xl font-black text-blue-700 leading-none">{s.val}</span>
                <span className="text-slate-600 text-xs leading-tight">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ FAQ ══════════════ */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">Häufige Fragen</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              FAQ – Gesundheitskarte &amp; Krankenkassen-Upload
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              Antworten auf die häufigsten Fragen zum Foto für die eGK – inklusive direkter Upload-Hinweise für TK (tk.de/passbild), hkk (hkk.de/foto-übermitteln), DAK (dak.de/bildupload), Barmer, AOK &amp; KKH.
            </p>
          </div>

          <div className="mb-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "TK (Techniker Krankenkasse)", portal: "tk.de/passbild / TK-App", spec: "JPEG, 35×45 mm, max. 10 MB, heller Hintergrund" },
              { name: "hkk Krankenkasse", portal: "hkk.de/foto-übermitteln", spec: "JPEG/PNG, 35×45 mm, aktuelles Frontalporträt" },
              { name: "DAK-Gesundheit", portal: "dak.de/bildupload / DAK-App", spec: "JPEG, Hochformat 35×45 mm, guter Kontrast" },
              { name: "BARMER", portal: "barmer.de/lichtbild / BARMER-App", spec: "JPEG, 35×45 mm, neutraler Hintergrund" },
              { name: "AOK (alle Landesverbände)", portal: "Meine AOK / aokbild.de", spec: "JPEG, 35×45 mm, Kopf 70–80 % der Bildhöhe" },
              { name: "KKH Kaufmännische", portal: "kkh.de / Lichtbild-Upload", spec: "JPEG, 35×45 mm, ohne Rand & Schatten" },
            ].map((k) => (
              <div key={k.name} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                <h3 className="font-bold text-slate-900 text-sm">{k.name}</h3>
                <p className="text-xs font-semibold text-blue-700 mt-1">{k.portal}</p>
                <p className="text-xs text-slate-600 mt-1">{k.spec}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-white border border-slate-200 rounded-xl overflow-hidden">
                <summary className="flex justify-between items-center px-6 py-5 cursor-pointer list-none select-none">
                  <h3 className="font-bold text-slate-900 text-base pr-4">{f.q}</h3>
                  <span className="text-blue-600 text-2xl font-light shrink-0 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed border-t border-slate-100 pt-4">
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