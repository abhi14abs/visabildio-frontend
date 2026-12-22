import PageDirectory from "./PageDirectory";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
const groups = [
  {
    label: "DIREKT STARTEN",
    links: [
      ["Passbild erstellen", "/passport-photo-online"],
      ["35×45 mm Passbild", "/germany-passport-photo-editor"],
      ["Biometrie-Prüfer", "/passport-photo-checker"],
      ["Visum-Foto-Validator", "/visa-photo-validator"],
      ["Alle Fotoformate", "/passport-photo-sizes"],
      ["Druckvorlagen (4×6)", "/passport-photo-print-template-generator"],
    ],
  },
  {
    label: "BELIEBTE LÄNDER-GUIDES",
    links: [
      ["Deutschland Passbild", "/germany-passport-photo-editor"],
      ["Schengen-Visum Foto", "/schengen-visa-photo-editor"],
      ["US-Reisepass & DS-160", "/us-passport-photo-editor"],
      ["UK Reisepass Foto", "/uk-passport-size-photo-maker"],
      ["Schweiz & Österreich", "/austria-passport-photo-editor"],
      ["Frankreich ANTS", "/france-passport-photo-editor"],
    ],
  },
  {
    label: "HILFE & RECHTLICHES",
    links: [
      ["Passbild-Übersicht", "/passport-photos"],
      ["Visum-Übersicht", "/visa-photo"],
      ["Foto-Checkliste", "/passport-photo-checklist"],
      ["Ratgeber & Blog", "/blog"],
      ["Alle Tools & Sitemap", "/site-map"],
      ["Kontakt & Support", "/contact"],
    ],
  },
];
export default async function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-support-banner">
        <div>
          <strong>Fragen zum Passbild? Wir helfen Ihnen gerne.</strong>
          <span>
            24/7 E-Mail-Support · Hilfe zu Format, Zahlung &amp; Download
          </span>
        </div>
        <Link href="/contact#contact-form">
          Kontakt aufnehmen <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link prefetch={false} href="/" className="site-wordmark">
            <Logo size="md" variant="light" />
          </Link>
          <p>
            Ein kleines Foto.
            <br />
            Weltweit akzeptiert.
          </p>
          <a href="mailto:support@visabildio.de">
            support@visabildio.de <ArrowUpRight size={14} />
          </a>
        </div>
        {groups.map((g) => (
          <div key={g.label}>
            <h2>{g.label}</h2>
            {g.links.map(([text, href]) => (
              <Link prefetch={false} href={href} key={href}>
                {text}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div
        style={{
          maxWidth: "1240px",
          margin: "28px auto 0",
          padding: "0 24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <a
          href="https://findly.tools/visabildio?utm_source=visabildio&utm_medium=badge"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://findly.tools/badges/findly-tools-badge-dark.svg"
            alt="Featured on Findly.tools"
            width={175}
            height={55}
            loading="lazy"
            data-no-fallback="true"
          />
        </a>
        <a
          href="https://dailypings.com/p/visabildio-de-biometrisches-passbild-visum"
          target="_blank"
          rel="noopener"
          title="Featured on DailyPings"
        >
          <img
            src="/api/dailypings-badge"
            alt="Featured on DailyPings"
            width="179"
            height="32"
          />
        </a>
        <a
          href="https://twelve.tools"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://twelve.tools/badge2-dark.svg"
            alt="Featured on Twelve Tools"
            width="148"
            height="40"
          />
        </a>
        <a
          href="https://www.showmysites.com"
          target="_blank"
          rel="noopener"
        >
          <img
            src="https://www.showmysites.com/static/backlink/gray_border.webp"
            alt="ShowMySites Badge"
            width="200"
            height="60"
          />
        </a>
        <a
          href="https://theonestartup.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://theonestartup.com/badages-awards.svg"
            alt="Featured on The One Startup"
            style={{ height: "54px", width: "auto" }}
          />
        </a>
        <a
          href="https://soproduct.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://soproduct.com/badages-awards.svg"
            alt="Featured on So Product"
            style={{ height: "54px", width: "auto" }}
          />
        </a>
        <a
          href="https://tools.cafe"
          target="_blank"
          rel="noopener"
        >
          <img
            src="https://tools.cafe/b/dark.svg"
            alt="Featured on tools.cafe"
            width="256"
            height="80"
          />
        </a>
        <a
          href="https://saascity.io"
          target="_blank"
          rel="noopener"
        >
          <img
            src="https://saascity.io/badges/featured-dark.svg"
            alt="Featured on SaaSCity"
            width="150"
            height="54"
          />
        </a>
        <a
          href="https://evershipped.com/p/visabildio-de?utm_source=evershipped_badge&utm_medium=badge&utm_campaign=light"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://evershipped.com/badge/visabildio-de.svg?variant=compact&theme=light"
            alt="visabildio.de on Evershipped"
            height="48"
          />
        </a>
        <a
          href="https://launchit.fast"
          target="_blank"
          rel="noopener"
        >
          <img
            src="https://launchit.fast/img/launching.svg"
            alt="Featured on LaunchIt"
            style={{ height: "48px", width: "auto" }}
          />
        </a>
      </div>
      <section id="all-photo-guides" className="footer-directory">
        <div className="footer-directory-heading">
          <div>
            <h2>Alle Foto-Tools &amp; Länder-Guides entdecken</h2>
            <p>
              Wählen Sie eine Kategorie für Ihr Land, Dokument oder Ihren
              nächsten Schritt.
            </p>
          </div>
          <Link prefetch={false} href="/site-map">
            Alle Seiten ansehen ↗
          </Link>
        </div>
        <PageDirectory />
      </section>
      <div className="site-footer-bottom">
        <span>
          © {new Date().getFullYear()} visabildio.de · Unabhängiger
          Passbild-Service für Deutschland &amp; weltweit.
        </span>
        <div>
          <Link prefetch={false} href="/" hrefLang="de" lang="de">
            Deutsch
          </Link>
          <Link prefetch={false} href="/en" hrefLang="en" lang="en">
            English
          </Link>
          <Link prefetch={false} href="/fr" hrefLang="fr" lang="fr">
            Français
          </Link>
          <Link prefetch={false} href="/privacy-policy">
            Datenschutz
          </Link>
          <Link prefetch={false} href="/terms">
            AGB
          </Link>
          <Link prefetch={false} href="/refund-policy">
            Widerruf
          </Link>
        </div>
      </div>
    </footer>
  );
}
