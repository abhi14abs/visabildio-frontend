import SupportCard from "./SupportCard";
import HomeNextSteps from "./HomeNextSteps";
import Link from "next/link";
import { ArrowUpRight, Upload, ScanFace, Download, Globe2, Check, FileImage, Printer, Star } from "lucide-react";
import PriceDisplay from "./PriceDisplay";
import HomeProofSections from "./HomeProofSections";
import { HomePhotoRequirements, HomeCaptureGuide, HomeOutputGuide } from "./HomePhotoGuide";
import ComparisonMatrix from "./ComparisonMatrix";
import Reviews from "./Reviews";
import "../home.css";

const destinations = [
  { code: "US", country: "United States", detail: "2×2 in · Passport & DS-160 Visa", href: "/us-passport-photo-editor" },
  { code: "EU", country: "Schengen Area", detail: "35×45 mm · All European Embassies", href: "/schengen-visa-photo-checker" },
  { code: "IN", country: "India", detail: "51×51 mm & 35×35 mm · Passport, OCI & Visa", href: "/indian-passport-size-photo-maker" },
  { code: "UK", country: "United Kingdom", detail: "35×45 mm · HMPO Digital & Print", href: "/uk-passport-size-photo-maker" },
  { code: "CA", country: "Canada", detail: "50×70 mm · IRCC Passport & PR Card", href: "/ca/canada-passport-photo-requirements" },
  { code: "AU", country: "Australia", detail: "35×45 mm · Australian Passport & Visa", href: "/australian-passport-photo-checker" },
  { code: "DE", country: "Germany", detail: "35×45 mm · Biometrisches Passbild", href: "/germany-passport-photo-editor" },
  { code: "FR", country: "France", detail: "35×45 mm · Photo d'identité ANTS", href: "/france-passport-photo-editor" },
  { code: "AE", country: "United Arab Emirates", detail: "40×60 mm · Dubai Tourist & Residence", href: "/uae-visa-photo" },
  { code: "JP", country: "Japan", detail: "45×35 mm · Consular Visa & Passport", href: "/japan-visa-photo" },
];

export default function HomeSections({ basePrice = 4.99 }: { basePrice?: number; [key: string]: unknown }) {
  return (
    <div className="studio-sections">
      {/* Format value strip */}
      <div className="studio-format-strip">
        <div className="studio-wrap">
          <span>EIN FOTO. ALLE OFFIZIELLEN FORMATE.</span>
          <span><FileImage size={18} /> Hochauflösend (300 DPI)</span>
          <span><Printer size={18} /> Druckfertige 4×6″-Vorlage</span>
          <span><Globe2 size={18} /> 70+ Länder-Standards</span>
        </div>
      </div>

      <HomeNextSteps />

      {/* Comparison Matrix: Visabildio vs Pharmacy & Photo Booth */}
      <ComparisonMatrix />

      <HomeProofSections />

      {/* 3 Simple Steps */}
      <section className="studio-wrap studio-section" id="how-it-works">
        <div className="studio-section-heading">
          <div>
            <p className="studio-eyebrow">
              <span></span> SCHNELL &amp; UNKOMPLIZIERT
            </p>
            <h2>So erstellen Sie Ihr<br />biometrisches Passbild.</h2>
          </div>
          <p>
            Kein Weg zum Fotostudio. Keine Wartezeit. In drei einfachen Schritten bequem von zu Hause.
          </p>
        </div>
        <div className="studio-steps">
          {[
            {
              icon: Upload,
              title: "1. Dokument wählen & hochladen",
              body: "Wählen Sie Ihr Zielland aus über 70 Standards (z. B. Deutschland 35×45 mm). Nehmen Sie ein Foto auf oder laden Sie ein Porträt hoch."
            },
            {
              icon: ScanFace,
              title: "2. Automatische KI-Prüfung",
              body: "Unsere KI entfernt den Hintergrund, richtet die Augenlinie aus, prüft die 70–80 % Gesichtshöhe und validiert alle Biometrie-Regeln."
            },
            {
              icon: Download,
              title: "3. Vorschau & sofortiger Download",
              body: "Prüfen Sie Ihr fertiges Passbild kostenlos in der Vorschau. Laden Sie anschließend das hochauflösende JPEG und die 4×6″-Druckvorlage herunter."
            },
          ].map(({ icon: Icon, title, body }, i) => (
            <article key={title} className="studio-step">
              <div className="studio-step-top">
                <Icon size={28} strokeWidth={1.8} />
                <span>0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <HomePhotoRequirements />

      {/* Country Destinations Directory */}
      <section className="studio-destinations">
        <div className="studio-wrap studio-section">
          <div className="studio-section-heading">
            <div>
              <p className="studio-eyebrow">
                <span></span> GLOBAL CONSULAR SPECS
              </p>
              <h2>Passport and visa photo guides by country.</h2>
            </div>
            <Link prefetch={false} href="/passport-photo-sizes" className="studio-text-link">
              Explore all 70+ photo sizes <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="studio-country-grid">
            {destinations.map((d) => (
              <Link prefetch={false} key={d.code} href={d.href} className="studio-country">
                <div>
                  <span className="studio-country-code">{d.code}</span>
                  <ArrowUpRight size={18} className="text-slate-400" />
                </div>
                <h3>{d.country}</h3>
                <p>{d.detail}</p>
              </Link>
            ))}
          </div>
          <div className="studio-more-links">
            <Link prefetch={false} href="/passport-photos">
              All passport photo guides &rarr;
            </Link>
            <Link prefetch={false} href="/visa-photo">
              All visa photo guides &rarr;
            </Link>
          </div>
        </div>
      </section>

      <HomeCaptureGuide />

      {/* Tools Section */}
      <section className="studio-wrap studio-section studio-tools">
        <div>
          <p className="studio-eyebrow">
            <span></span> SPECIALIZED BIOMETRIC TOOLS
          </p>
          <h2>Start with the<br />right tool.</h2>
          <p className="studio-muted">
            Check an existing photo, validate against DS-160 rules, or prepare a 4×6 print sheet. Select your tool below.
          </p>
        </div>
        <div className="studio-tool-list">
          {[
            ["01", "Passport photo checker", "Scan common compliance issues before you submit.", "/passport-photo-checker"],
            ["02", "DV lottery photo checker", "Validate your photo against official Green Card lottery specs.", "/diversity-visa-lottery-photo-checker"],
            ["03", "2×2 picture editor", "Crop and resize official 2×2 inch photos for US passport, DS-160, and green card.", "/2x2-picture-editor"],
            ["04", "Passport photo print template", "Arrange photo copies on a standard 4×6″ or A4 printable sheet.", "/passport-photo-print-template-generator"],
            ["05", "Visa photo validator", "Check eye level, face ratio, and lighting compliance.", "/visa-photo-validator"],
          ].map(([n, title, desc, href]) => (
            <Link prefetch={false} href={href} key={href}>
              <span>{n}</span>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </div>
      </section>

      <HomeOutputGuide />

      {/* Transparent Pricing Section */}
      <section className="studio-wrap studio-price-section" id="pricing">
        <div className="studio-price-card">
          <div>
            <p className="studio-eyebrow">
              TRANSPARENT ONE-TIME PRICING &bull; NO SUBSCRIPTION
            </p>
            <h2>Single download &amp;<br />print template pricing.</h2>
            <p>
              Free real-time automated validation and previews. A single fixed one-time payment unlocks the high-resolution, watermark-free 300 DPI image and printable template.
            </p>
            <Link prefetch={false} href="/passport-photo-online" className="studio-button studio-button-lime">
              Create My Photo Now <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="studio-price-detail">
            <span>COMPLETE PHOTO PACKAGE</span>
            <strong><PriceDisplay basePrice={basePrice} /></strong>
            <p>One-time payment &bull; No recurring billing &bull; Instant delivery</p>
            <p className="mt-2 text-xs text-slate-300">
              Optional expert manual review: <strong><PriceDisplay basePrice={6.99} isExpert /></strong>
            </p>
            <ul>
              <li><Check size={18} /> 300 DPI high-resolution digital JPEG</li>
              <li><Check size={18} /> 4×6″ multi-photo printable layout sheet</li>
              <li><Check size={18} /> 100% embassy acceptance guarantee</li>
              <li><Check size={18} /> Free unlimited retakes before purchase</li>
            </ul>
            <Link prefetch={false} href="/refund-policy">
              Read our 100% money-back refund policy &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="studio-wrap studio-section" id="reviews">
        <div className="studio-section-heading">
          <div>
            <p className="studio-eyebrow">
              <span></span> VERIFIED TRAVELER FEEDBACK
            </p>
            <h2>Trusted by 14,200+ applicants worldwide.</h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-current" />
              ))}
            </div>
            <strong className="text-slate-900 font-bold">4.9 / 5</strong>
            <span>(1,480+ verified reviews)</span>
          </div>
        </div>
        <Reviews />
      </section>

      <SupportCard />

      <aside className="studio-wrap studio-authority-note">
        <Globe2 size={22} />
        <p>
          <strong>Consular Authority Independence:</strong> visabildio.de is an independent photo preparation and biometric compliance service. Automated checks provide biometric guidance based on official regulations. Final acceptance is determined by your destination’s consular authority. Follow official capture standards. <a href="https://travel.state.gov/content/travel/en/passports/how-apply/photos.html" target="_blank" rel="noopener noreferrer">US State Department ↗</a> &bull; <a href="https://www.gov.uk/photos-for-passports" target="_blank" rel="noopener noreferrer">UK HMPO ↗</a> &bull; <a href="https://www.icao.int/publications/doc-series/doc-9303" target="_blank" rel="noopener noreferrer">ICAO Doc 9303 ↗</a>
        </p>
      </aside>
    </div>
  );
}
