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
    sm: { box: 28, radius: 8, stroke: 1.8, fontSize: "text-lg", tagSize: "text-[9px]" },
    md: { box: 36, radius: 10, stroke: 2, fontSize: "text-xl", tagSize: "text-[10px]" },
    lg: { box: 44, radius: 12, stroke: 2.2, fontSize: "text-2xl", tagSize: "text-xs" },
  }[size];

  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Sleek Biometric Shield Icon */}
      <div
        className="relative flex items-center justify-center shrink-0 shadow-md transition-transform duration-200 hover:scale-105"
        style={{
          width: iconDimensions.box,
          height: iconDimensions.box,
          borderRadius: iconDimensions.radius,
          background: "linear-gradient(135deg, #090D16 0%, #1E1B4B 100%)",
          border: isLight ? "1.5px solid rgba(255,255,255,0.25)" : "1.5px solid rgba(79,70,229,0.45)",
          boxShadow: isLight
            ? "0 4px 12px rgba(0,0,0,0.3)"
            : "0 4px 14px rgba(79,70,229,0.2)",
        }}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="w-4/5 h-4/5"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Laser Corner Viewfinder Brackets */}
          <path
            d="M7 11V8A1 1 0 0 1 8 7H11"
            stroke="#06B6D4"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M25 11V8A1 1 0 0 0 24 7H21"
            stroke="#06B6D4"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M7 21V24A1 1 0 0 0 8 25H11"
            stroke="#06B6D4"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M25 21V24A1 1 0 0 1 24 25H21"
            stroke="#06B6D4"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Biometric Face Silhouette */}
          <circle cx="16" cy="13.5" r="3.2" fill="#FFFFFF" />
          <path
            d="M11 22C11 18.5 13.5 17.5 16 17.5C18.5 17.5 21 18.5 21 22"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Radiant Sunset Tangerine Verified Dot */}
          <circle cx="23" cy="23" r="3.8" fill="#FF5722" />
          <path
            d="M21.2 23L22.4 24.2L24.8 21.8"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Brand Name Text */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-black tracking-tight ${iconDimensions.fontSize} ${
            isLight ? "text-white" : "text-slate-900"
          }`}
        >
          Abhi<span className="text-[#FF5722]">Visa</span>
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
