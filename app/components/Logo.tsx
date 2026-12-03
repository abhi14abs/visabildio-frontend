import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
  showTagline?: boolean;
}

export default function Logo({
  className = "",
  size = "md",
  variant = "dark",
  showTagline = false,
}: LogoProps) {
  const iconDimensions = {
    sm: { box: 28, radius: 8, fontSize: "text-[17px]", tagSize: "text-[8.5px]" },
    md: { box: 36, radius: 10, fontSize: "text-[19px]", tagSize: "text-[9.5px]" },
    lg: { box: 44, radius: 12, fontSize: "text-2xl", tagSize: "text-[11px]" },
  }[size];

  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap ${className}`}>
      {/* Biometric Viewfinder Studio Emblem */}
      <div
        className="relative flex items-center justify-center shrink-0 shadow-md transition-transform duration-200 hover:scale-105"
        style={{
          width: iconDimensions.box,
          height: iconDimensions.box,
          borderRadius: iconDimensions.radius,
          background: "linear-gradient(135deg, #090D16 0%, #171C36 100%)",
          border: isLight ? "1.5px solid rgba(255,255,255,0.22)" : "1.5px solid rgba(99,102,241,0.5)",
          boxShadow: isLight
            ? "0 4px 12px rgba(0,0,0,0.3)"
            : "0 4px 14px rgba(79,70,229,0.22)",
        }}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="w-[82%] h-[82%]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Precision Viewfinder Brackets */}
          <path
            d="M11 20V13.5A2.5 2.5 0 0 1 13.5 11H20"
            stroke="#22D3EE"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M53 20V13.5A2.5 2.5 0 0 0 50.5 11H44"
            stroke="#22D3EE"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M11 44V50.5A2.5 2.5 0 0 0 13.5 53H20"
            stroke="#22D3EE"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M53 44V50.5A2.5 2.5 0 0 1 50.5 53H44"
            stroke="#22D3EE"
            strokeWidth="4.2"
            strokeLinecap="round"
          />

          {/* Crisp Biometric Portrait Silhouette */}
          <circle cx="32" cy="24" r="7.5" fill="#FFFFFF" />
          <path
            d="M18.5 46.5C18.5 38.2 24.5 34.5 32 34.5C39.5 34.5 45.5 38.2 45.5 46.5C45.5 47.6 44.6 48.5 43.5 48.5H20.5C19.4 48.5 18.5 47.6 18.5 46.5Z"
            fill="#FFFFFF"
          />

          {/* Sunset Tangerine Acceptance Seal */}
          <circle cx="49" cy="49" r="11" fill="#FF5722" stroke="#090D16" strokeWidth="3.2" />
          <path
            d="M44.5 49L47.5 52L53.8 45.7"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Domain Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-black tracking-tight ${iconDimensions.fontSize} ${
            isLight ? "text-white" : "text-[#090D16]"
          }`}
        >
          visabildio<span className="text-[#FF5722]">.de</span>
        </span>
        {showTagline && (
          <span
            className={`font-bold tracking-wider uppercase mt-1 ${iconDimensions.tagSize} ${
              isLight ? "text-indigo-200" : "text-slate-500"
            }`}
          >
            AI Passport &amp; Visa
          </span>
        )}
      </div>
    </div>
  );
}
