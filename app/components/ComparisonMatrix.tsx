import React from "react";
import Link from "next/link";
import { Check, X, ArrowUpRight, Zap, ShieldCheck } from "lucide-react";

export default function ComparisonMatrix() {
  const comparisonRows = [
    {
      feature: "Price per photo set",
      Visabildio: "$4.99 (one-time)",
      pharmacy: "$16.99 – $21.99",
      booth: "$15.00",
    },
    {
      feature: "Time required",
      Visabildio: "Under 30 seconds (at home)",
      pharmacy: "1 – 2 hours (travel & queue)",
      booth: "30 – 45 min travel",
    },
    {
      feature: "AI 68-Point Biometric Validation",
      Visabildio: true,
      pharmacy: false,
      booth: false,
    },
    {
      feature: "Automatic ICAO Background Removal",
      Visabildio: true,
      pharmacy: false,
      booth: false,
    },
    {
      feature: "300 DPI Digital JPEG Included",
      Visabildio: true,
      pharmacy: false, // CVS/Walgreens charge extra $19.99 or don't provide
      booth: false,
    },
    {
      feature: "4×6″ Printable Template Sheet",
      Visabildio: true,
      pharmacy: false,
      booth: false,
    },
    {
      feature: "Unlimited Free Retakes",
      Visabildio: true,
      pharmacy: false,
      booth: false,
    },
    {
      feature: "100% Government Acceptance Guarantee",
      Visabildio: true,
      pharmacy: false,
      booth: false,
    },
  ];

  return (
    <section className="studio-wrap studio-section" aria-labelledby="comparison-matrix-title">
      <div className="studio-section-heading">
        <div>
          <p className="studio-eyebrow">
            <span></span> WHY TRAVELERS CHOOSE Visabildio
          </p>
          <h2 id="comparison-matrix-title">
            Visabildio vs. Drugstore &amp; Photo Booths.
          </h2>
        </div>
        <p>
          Save 75% of the cost and 100% of the travel. Get official digital files and printable layouts guaranteed to pass consular inspection.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left border-collapse min-w-[620px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80">
              <th className="p-4 sm:p-5 text-sm font-bold text-slate-900 w-2/5">
                Feature &amp; Benefit
              </th>
              <th className="p-4 sm:p-5 text-sm font-bold text-[#FF5722] bg-orange-50/70 border-x border-orange-100 text-center w-1/5">
                <div className="inline-flex items-center gap-1.5 font-extrabold text-base">
                  <Zap size={18} className="fill-[#FF5722] text-[#FF5722]" /> Visabildio
                </div>
                <span className="block text-[11px] font-bold text-orange-600 mt-0.5">
                  Online AI Studio
                </span>
              </th>
              <th className="p-4 sm:p-5 text-sm font-semibold text-slate-700 text-center w-1/5">
                CVS / Walgreens / Post Office
              </th>
              <th className="p-4 sm:p-5 text-sm font-semibold text-slate-700 text-center w-1/5">
                Mall Photo Booth
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {comparisonRows.map((row, idx) => (
              <tr
                key={row.feature}
                className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/40"}
              >
                <td className="p-4 sm:p-5 font-medium text-slate-800">
                  {row.feature}
                </td>
                <td className="p-4 sm:p-5 bg-orange-50/30 border-x border-orange-100 text-center font-bold text-orange-950">
                  {typeof row.Visabildio === "boolean" ? (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 mx-auto">
                      <Check size={16} strokeWidth={2.5} />
                    </span>
                  ) : (
                    row.Visabildio
                  )}
                </td>
                <td className="p-4 sm:p-5 text-center text-slate-600">
                  {typeof row.pharmacy === "boolean" ? (
                    row.pharmacy ? (
                      <Check size={18} className="text-emerald-600 mx-auto" />
                    ) : (
                      <X size={18} className="text-slate-300 mx-auto" />
                    )
                  ) : (
                    row.pharmacy
                  )}
                </td>
                <td className="p-4 sm:p-5 text-center text-slate-600">
                  {typeof row.booth === "boolean" ? (
                    row.booth ? (
                      <Check size={18} className="text-emerald-600 mx-auto" />
                    ) : (
                      <X size={18} className="text-slate-300 mx-auto" />
                    )
                  ) : (
                    row.booth
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50 to-indigo-50 border border-orange-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF5722] to-[#F97316] text-white flex items-center justify-center shrink-0 shadow-md">
            <ShieldCheck size={26} />
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 text-base sm:text-lg">
              Backed by our 100% Embassy Acceptance Guarantee
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              If your photo is ever rejected by an embassy or passport agency, we issue a 100% immediate refund without questions.
            </p>
          </div>
        </div>
        <Link
          href="/passport-photo-online"
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF5722] to-[#F97316] hover:from-[#F4511E] hover:to-[#EA580C] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          Create Photo Now <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
