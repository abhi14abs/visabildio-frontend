import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, ShieldCheck, Sparkles, BookOpen } from "lucide-react";

export interface SeoTableRow {
  label: string;
  value: string;
  note?: string;
}

export interface SeoSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  numbered?: string[];
  table?: {
    headers: [string, string, string?];
    rows: SeoTableRow[];
  };
}

export interface SeoFaq {
  q: string;
  a: string;
}

export interface SeoReference {
  label: string;
  url: string;
}

export interface SeoPageConfig {
  slug: string;
  keyword: string;
  badge: string;
  h1: string;
  lead: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  image: {
    src: string;
    alt: string;
    caption: string;
  };
  secondaryImage?: {
    src: string;
    alt: string;
    caption: string;
  };
  highlights: string[];
  sections: SeoSection[];
  steps: { title: string; text: string }[];
  faqs: SeoFaq[];
  references: SeoReference[];
  relatedLinks: { label: string; href: string }[];
  datePublished: string;
  dateModified: string;
}

export default function SeoKeywordLanding({ config }: { config: SeoPageConfig }) {
  const canonicalUrl = `https://visabildio.de/de/${config.slug}`;
  const ogImageUrl = `https://visabildio.de${config.image.src}`;
  const publishedIso = config.datePublished.includes("T") ? config.datePublished : `${config.datePublished}T09:00:00+01:00`;
  const modifiedIso = config.dateModified.includes("T") ? config.dateModified : `${config.dateModified}T09:00:00+01:00`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: config.h1,
        description: config.lead,
        image: [ogImageUrl],
        inLanguage: "de-DE",
        keywords: config.keyword,
        datePublished: publishedIso,
        dateModified: modifiedIso,
        author: {
          "@type": "Organization",
          name: "Visabildio Redaktion",
          url: "https://visabildio.de",
        },
        publisher: {
          "@type": "Organization",
          name: "Visabildio",
          url: "https://visabildio.de",
          logo: {
            "@type": "ImageObject",
            url: "https://visabildio.de/logo.svg",
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://visabildio.de/" },
          { "@type": "ListItem", position: 2, name: "Deutschland", item: "https://visabildio.de/de" },
          { "@type": "ListItem", position: 3, name: config.keyword, item: canonicalUrl },
        ],
      },
      {
        "@type": "HowTo",
        name: `${config.keyword} – Schritt-für-Schritt-Anleitung`,
        description: config.lead,
        totalTime: "PT1M",
        step: config.steps.map((s, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: s.title,
          text: s.text,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: config.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div lang="de" className="bg-slate-50 text-slate-900 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="bg-[#0f172a] text-white py-14 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-5">
              <Link href="/" className="hover:text-white">Startseite</Link>
              <span>/</span>
              <Link href="/de/biometrisches-passbild" className="hover:text-white">Passbild</Link>
              <span>/</span>
              <span className="text-amber-400 font-medium">{config.keyword}</span>
            </nav>

            <span className="inline-flex items-center gap-2 bg-amber-500/15 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-5">
              <ShieldCheck className="w-4 h-4" />
              {config.badge}
            </span>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12] mb-5">
              {config.h1}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-7 max-w-2xl">
              {config.lead}
            </p>

            <div className="flex flex-wrap gap-3 mb-7">
              <Link
                href={config.ctaHref}
                className="inline-flex items-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold px-6 py-3.5 rounded-xl transition-colors"
              >
                {config.ctaLabel} <ArrowRight className="w-4 h-4" />
              </Link>
              {config.secondaryCtaLabel && config.secondaryCtaHref && (
                <Link
                  href={config.secondaryCtaHref}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3.5 rounded-xl border border-white/15 transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  {config.secondaryCtaLabel}
                </Link>
              )}
            </div>

            <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-slate-300">
              {config.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <figure className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <Image
                src={config.image.src}
                alt={config.image.alt}
                width={600}
                height={420}
                priority
                className="w-full h-auto rounded-xl object-cover"
              />
              <figcaption className="text-xs text-slate-400 mt-3 text-center">
                {config.image.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Main Content + TOC */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-12 gap-10">
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sticky top-24">
            <h2 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#1e3a5f]" />
              Inhaltsverzeichnis
            </h2>
            <nav aria-label="Inhaltsverzeichnis" className="flex flex-col gap-2.5 text-sm">
              {config.sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="text-slate-600 hover:text-[#1e3a5f] font-medium">
                  → {s.heading}
                </a>
              ))}
              <a href="#anleitung" className="text-slate-600 hover:text-[#1e3a5f] font-medium">
                → Schritt-für-Schritt-Anleitung
              </a>
              <a href="#faq" className="text-slate-600 hover:text-[#1e3a5f] font-medium">
                → Häufige Fragen (FAQ)
              </a>
            </nav>

            <div className="mt-6 pt-5 border-t border-slate-100">
              <p className="text-xs text-slate-500 mb-3">
                Stand: <time dateTime={config.dateModified}>{config.dateModified}</time> · Visabildio Redaktion
              </p>
              <Link
                href={config.ctaHref}
                className="block text-center bg-[#1e3a5f] hover:bg-[#152a45] text-white font-bold text-sm py-3 px-4 rounded-xl transition-colors"
              >
                {config.ctaLabel}
              </Link>
            </div>
          </div>
        </aside>

        <article className="lg:col-span-8 space-y-10">
          {config.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-4">{sec.heading}</h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {sec.bullets && (
                <ul className="mt-5 space-y-2.5">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-slate-700 text-sm sm:text-base">
                      <Check className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.numbered && (
                <ol className="mt-5 space-y-2.5 list-decimal list-inside text-slate-700 text-sm sm:text-base">
                  {sec.numbered.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ol>
              )}

              {sec.table && (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-100 text-slate-900">
                        <th className="p-3 font-bold border border-slate-200">{sec.table.headers[0]}</th>
                        <th className="p-3 font-bold border border-slate-200">{sec.table.headers[1]}</th>
                        {sec.table.headers[2] && (
                          <th className="p-3 font-bold border border-slate-200">{sec.table.headers[2]}</th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row) => (
                        <tr key={row.label} className="even:bg-slate-50">
                          <td className="p-3 font-semibold text-slate-900 border border-slate-200">{row.label}</td>
                          <td className="p-3 text-slate-700 border border-slate-200">{row.value}</td>
                          {sec.table?.headers[2] && (
                            <td className="p-3 text-slate-600 border border-slate-200">{row.note || "—"}</td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {config.secondaryImage && (
            <figure className="bg-white border border-slate-200 rounded-2xl p-6">
              <Image
                src={config.secondaryImage.src}
                alt={config.secondaryImage.alt}
                width={800}
                height={480}
                className="w-full h-auto rounded-xl object-cover"
              />
              <figcaption className="text-xs text-slate-500 mt-3 text-center">
                {config.secondaryImage.caption}
              </figcaption>
            </figure>
          )}

          {/* Steps */}
          <section id="anleitung" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              In {config.steps.length} Schritten zum perfekten Ergebnis
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {config.steps.map((step, i) => (
                <div key={step.title} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1e3a5f] text-white font-bold text-sm mb-3">
                    {i + 1}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Häufig gestellte Fragen</h2>
            <div className="space-y-3">
              {config.faqs.map((faq) => (
                <details key={faq.q} className="group border border-slate-200 rounded-xl overflow-hidden">
                  <summary className="flex justify-between items-center px-5 py-4 cursor-pointer list-none font-bold text-slate-900 text-sm sm:text-base">
                    <span>{faq.q}</span>
                    <span className="text-[#1e3a5f] text-xl font-light group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="px-5 pb-4 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* References & Internal Links */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 mb-3">Offizielle Quellen &amp; Richtlinien</h2>
              <ul className="space-y-2 text-sm">
                {config.references.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#1e3a5f] hover:underline font-medium"
                    >
                      {ref.label} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-100">
              <h2 className="text-lg font-extrabold text-slate-900 mb-3">Weiterführende Seiten auf Visabildio</h2>
              <div className="flex flex-wrap gap-2.5">
                {config.relatedLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="text-xs sm:text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3.5 py-2 rounded-lg transition-colors"
                  >
                    {lnk.label} →
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 bg-slate-50 rounded-xl p-4 text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-900 block mb-1">Redaktionelle Prüfung &amp; Unabhängigkeit (E-E-A-T)</strong>
              Dieser Leitfaden wurde von der Visabildio Redaktion auf Basis amtlicher Vorgaben (BMI, Bundesdruckerei, ICAO Doc 9303) geprüft (Stand: <time dateTime={modifiedIso}>{config.dateModified}</time>). Visabildio ist ein unabhängiger Online-Fotodienst und keine staatliche Behörde.{" "}
              <Link href="/editorial-methodology" className="text-[#1e3a5f] underline font-medium">
                Prüfmethodik ansehen
              </Link>{" "}
              ·{" "}
              <Link href="/contact" className="text-[#1e3a5f] underline font-medium">
                Kontakt &amp; Support
              </Link>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
