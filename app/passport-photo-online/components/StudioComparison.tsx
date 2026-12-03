"use client";

import { useState } from "react";
import { ArrowLeftRight, Check, Sparkles, ShieldCheck, Zap } from "lucide-react";
import styles from "./comparison.module.css";

export default function StudioComparison() {
  const [position, setPosition] = useState(50);

  function move(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition(Math.round(Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100))));
  }

  return (
    <figure className={styles.card}>
      <div className={styles.heading}>
        <span>
          <Sparkles size={14} className={styles.sparkle} /> BIOMETRIC AI TRANSFORMATION
        </span>
        <span className={styles.demo}>LIVE PREVIEW</span>
      </div>

      <h2>
        Same You.<br />
        <em>Official Embassy Standard.</em>
      </h2>

      <p className={styles.intro}>
        Watch smartphone selfies instantly convert to ICAO Doc 9303 compliant biometric document photos.
      </p>

      <div className={styles.stage}>
        <div
          className={styles.photo}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            move(event);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event);
          }}
          onPointerUp={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          }}
        >
          {/* Compliant After Image */}
          <img
            src="/images/demo-compliant-portrait.png"
            alt="Compliant passport biometric portrait on plain background"
            draggable={false}
            width="640"
            height="640"
          />

          {/* Raw Before Image (Clipped) */}
          <div
            className={styles.original}
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src="/images/demo-raw-portrait.png"
              alt="Original casual portrait before biometric editing"
              draggable={false}
              width="640"
              height="640"
            />
          </div>

          {position > 18 && <span className={styles.before}>ORIGINAL PHOTO</span>}
          {position < 82 && (
            <span className={styles.after}>
              <Check size={12} strokeWidth={3} /> COMPLIANT (300 DPI)
            </span>
          )}

          {/* Interactive Divider Handle */}
          <div className={styles.divider} style={{ left: `${position}%` }} aria-hidden="true">
            <span>
              <ArrowLeftRight size={18} strokeWidth={2.5} />
            </span>
          </div>

          {/* Biometric Viewfinder Corner Reticle */}
          <span className={styles.cornerTopLeft} aria-hidden="true" />
          <span className={styles.cornerTopRight} aria-hidden="true" />
          <span className={styles.cornerBottomLeft} aria-hidden="true" />
          <span className={styles.corner} aria-hidden="true" />
        </div>

        <div className={styles.sliderRow}>
          <ArrowLeftRight size={14} />
          <input
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            aria-label="Compare original and prepared example photo"
            aria-valuetext={`${position}% original photo visible`}
            aria-describedby="studio-comparison-caption"
          />
          <span>SLIDE TO REVEAL</span>
        </div>
      </div>

      <div className={styles.controls} aria-label="Comparison view" role="group">
        {[
          { label: "Original", value: 100 },
          { label: "50/50 Split", value: 50 },
          { label: "Biometric Result", value: 0 },
        ].map((view) => (
          <button
            key={view.label}
            type="button"
            aria-pressed={position === view.value}
            onClick={() => setPosition(view.value)}
          >
            {view.label}
          </button>
        ))}
      </div>

      <div className={styles.features}>
        <span>
          <Check size={13} strokeWidth={2.5} /> Clean Biometric Background
        </span>
        <span>
          <Check size={13} strokeWidth={2.5} /> Eye-Level &amp; Head Centering
        </span>
        <span>
          <Check size={13} strokeWidth={2.5} /> 100% Embassy Acceptance
        </span>
      </div>

      <figcaption id="studio-comparison-caption">
        Real biometric pipeline demonstration. Guaranteed acceptance or 100% full refund.
      </figcaption>
    </figure>
  );
}
