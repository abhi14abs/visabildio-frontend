import Link from "next/link";
import { ArrowUpRight, Check, ScanFace, Globe2, ShieldCheck, Sparkles, Zap, Award } from "lucide-react";
import BeforeAfter from "./BeforeAfter";

export default function HomeHero() {
  return (
    <section className="studio-hero studio-wrap studio-hero-with-comparison" aria-labelledby="hero-title">
      <div className="studio-hero-copy">
        <p className="studio-eyebrow">
          <span /> KI-GESTÜTZTES BIOMETRISCHES PASSBILD-STUDIO
        </p>
        
        <h1 id="hero-title">
          Biometrisches Passbild &amp; Visum-Foto Online.<br />
          <span>Präzise kalibriert für Deutschland &amp; 70+ Länder.</span><br />
          <em>Garantiert behördenkonform.</em>
        </h1>
        
        <p className="studio-lead">
          Verwandeln Sie jedes Smartphone-Porträt in 30 Sekunden in ein offizielles Pass-, Personalausweis- oder Visum-Foto.
          Automatische Hintergrundentfernung, 35&times;45&nbsp;mm Biometrie-Zuschnitt, 300&nbsp;DPI &amp; druckfertige 4&times;6&Prime;-Vorlage.
        </p>
        
        <div className="studio-actions">
          <Link href="/passport-photo-online" className="studio-button">
            Passbild jetzt erstellen <ArrowUpRight size={19} />
          </Link>
          <Link href="/passport-photo-checker" className="studio-text-link">
            Kostenloser Biometrie-Check <ScanFace size={18} />
          </Link>
        </div>

        {/* Trust & Guarantee Badges */}
        <div className="studio-perks">
          <span><Check size={16} /> Kostenlose Vorschau &amp; Prüfung</span>
          <span><Check size={16} /> 100 % DSGVO-konform &amp; sofortige Löschung</span>
          <span><Check size={16} /> Fester Einmalpreis (6,99 &euro;)</span>
          <span><Check size={16} /> Keine App-Installation nötig</span>
        </div>

        {/* Consular note */}
        <div className="hero-document-note">
          <Globe2 size={20} />
          <div>
            <strong>Kalibriert nach offiziellen Behördenstandards</strong>
            <span>Entspricht Bundesdruckerei / BMI-Vorgaben (35&times;45&nbsp;mm), ICAO Doc 9303, Schengen-Visum, US-Visum (DS-160) &amp; UK HMPO.</span>
          </div>
        </div>

        {/* Social Proof Mini Bar */}
        <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-4 text-xs text-slate-600">
          <div className="flex -space-x-1.5">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold border-2 border-white shadow-xs">🇩🇪</span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold border-2 border-white shadow-xs">🇪🇺</span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-100 text-orange-800 text-[11px] font-bold border-2 border-white shadow-xs">🇺🇸</span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-bold border-2 border-white shadow-xs">🇬🇧</span>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-100 text-red-800 text-[11px] font-bold border-2 border-white shadow-xs">🇨🇭</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-amber-500 font-bold">★★★★★</span>
              <strong className="text-slate-900 font-extrabold">4,9 / 5,0</strong>
            </div>
            <span className="text-slate-500 text-[11.5px]">Über 14.200 zufriedene Nutzer &bull; Akzeptanz-Garantie</span>
          </div>
        </div>
      </div>

      <div className="hero-comparison-scene">
        <BeforeAfter />
      </div>
    </section>
  );
}
