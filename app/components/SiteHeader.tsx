"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

const links = [
  ["/passport-photo-online", "Passbild-Editor"],
  ["/passport-photo-checker", "Kostenloser Check"],
  ["/passport-photo-sizes", "Fotoformate"],
  ["/passport-photos", "Passbild-Guides"],
  ["/visa-photo", "Visum-Guides"],
  ["/#how-it-works", "So funktioniert's"],
  ["/#pricing", "Preise"],
  ["/faq", "FAQ"],
  ["/contact", "Support"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <>
      {/* Top Value & Trust Bar */}
      <div className="site-support-bar">
        <span className="trust-pill">
          <ShieldCheck size={13} /> 99,8 % Akzeptanz-Garantie
        </span>
        <span className="hidden sm:inline">
          BMI &amp; ICAO Doc 9303 Biometrie-Konform &bull; Sofort 300 DPI &amp; 4&times;6&Prime; Druckvorlage
        </span>
        <Link href="/passport-photo-checker">
          <Sparkles size={12} /> Foto kostenlos prüfen &rarr;
        </Link>
      </div>

      <header className="site-header">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <nav aria-label="Main navigation" className="site-nav">
          <Link
            prefetch={false}
            href="/"
            className="site-wordmark"
            onClick={() => setOpen(false)}
            aria-label="Visabildio Home"
          >
            <Logo size="md" showTagline />
          </Link>

          <div className="site-desktop-links">
            {links.map(([href, label]) => (
              <Link prefetch={false} href={href} key={href}>
                {label}
              </Link>
            ))}
          </div>

          <div className="site-desktop-actions">
            <LanguageSwitcher />
            {session && (
              <Link prefetch={false} href="/dashboard" className="text-slate-700 font-semibold text-xs">
                Meine Fotos
              </Link>
            )}
            <Link prefetch={false} className="site-start" href="/passport-photo-online">
              Passbild erstellen <ArrowUpRight size={15} />
            </Link>
          </div>

          <button
            className="site-menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>

          {open && (
            <div
              className="site-mobile-menu"
              id="mobile-navigation"
              onKeyDown={(e) => {
                if (e.key === "Escape") setOpen(false);
              }}
            >
              {links.map(([href, label]) => (
                <Link
                  prefetch={false}
                  href={href}
                  key={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <div className="py-2 border-t border-slate-100 flex items-center justify-between">
                <LanguageSwitcher />
                {session && (
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="text-xs text-rose-600 font-semibold"
                  >
                    Sign out
                  </button>
                )}
              </div>
              <Link
                prefetch={false}
                className="site-start"
                href="/passport-photo-online"
                onClick={() => setOpen(false)}
              >
                Create My Photo <ArrowUpRight size={16} />
              </Link>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
