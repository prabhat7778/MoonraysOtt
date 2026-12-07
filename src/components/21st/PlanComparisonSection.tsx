import { ArrowUpRight, Check, Minus } from "lucide-react";
import { OttLogo } from "@/components/OttLogos";
import { OTT_PLATFORMS } from "@/data/ottPlans";
import { formatINR } from "@/lib/utils";

const MATRIX_ROWS = [
  { label: "1 Month", months: 1 },
  { label: "3 Months", months: 3 },
  { label: "6 Months", months: 6 },
  { label: "12 Months", months: 12 },
];

export function PlanComparisonSection() {
  return (
    <section id="compare" className="bg-[#141414] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-[#ece7dd]/15 bg-[#ece7dd]/[0.05] px-3 py-1 text-xs font-semibold text-[#ece7dd]">
            Side-by-Side Specs & Pricing
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#ece7dd] sm:text-4xl">
            Compare All 6 OTT Plans at a Glance
          </h2>
          <p className="mt-2 text-sm text-[#a6a095] sm:text-base">
            Every resolution, ad policy, activation method, and duration price across our
            catalog.
          </p>
        </div>

        {/* Mobile Compact Cards */}
        <div className="mt-8 grid gap-3 md:hidden">
          {OTT_PLATFORMS.map((p) => (
            <a
              key={p.id}
              href={`#card-${p.id}`}
              className="block rounded-2xl border border-[#ece7dd]/12 bg-[#191919] p-4 transition-colors hover:border-[#ece7dd]/30"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <OttLogo id={p.id} className="h-9 w-9 rounded-lg" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#ece7dd]">{p.name}</h3>
                    <p className="text-[11px] text-[#a6a095]">
                      {p.resolution} • {p.adsLabel} • {p.activationLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#a6a095]" />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#ece7dd]/10 pt-3 text-xs">
                {p.plans.map((pl) => (
                  <div key={pl.id} className="flex items-center justify-between text-[#c5bfb4]">
                    <span>
                      {pl.label}
                      {pl.variantGroup === "shared" ? " (Shared)" : ""}
                    </span>
                    <span className="font-mono font-semibold text-[#ece7dd]">
                      {formatINR(pl.price)}
                    </span>
                  </div>
                ))}
              </div>
            </a>
          ))}
        </div>

        {/* Desktop Clean Table */}
        <div className="mt-8 hidden overflow-hidden rounded-2xl border border-[#ece7dd]/12 bg-[#191919] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ece7dd]/10 bg-[#121212] text-xs font-semibold tracking-wide text-[#a6a095] uppercase">
                <th className="px-5 py-4">Platform</th>
                <th className="px-4 py-4">Quality & Ads</th>
                <th className="px-4 py-4">Activation</th>
                {MATRIX_ROWS.map((col) => (
                  <th key={col.months} className="px-4 py-4 text-right">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ece7dd]/10">
              {OTT_PLATFORMS.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-[#ece7dd]/[0.03]">
                  <td className="px-5 py-4">
                    <a href={`#card-${p.id}`} className="group flex items-center gap-3">
                      <OttLogo id={p.id} className="h-9 w-9 rounded-lg" />
                      <div>
                        <span className="font-display font-bold text-[#ece7dd] group-hover:underline">
                          {p.name}
                        </span>
                        <span className="block text-xs text-[#a6a095]">{p.devicesLabel}</span>
                      </div>
                    </a>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#dcd6cb]">
                      {p.isAdFree && <Check className="h-3.5 w-3.5 text-[#ece7dd]" />}
                      {p.resolution} • {p.adsLabel}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-xs text-[#c5bfb4]">{p.activationLabel}</td>
                  {MATRIX_ROWS.map((col) => {
                    const match = p.plans.find((pl) => pl.months === col.months);
                    return (
                      <td key={col.months} className="px-4 py-4 text-right font-mono">
                        {match ? (
                          <div>
                            <span className="font-semibold text-[#ece7dd]">
                              {formatINR(match.price)}
                            </span>
                            {match.variantGroup === "shared" && (
                              <span className="block font-sans text-[10px] text-[#a6a095]">
                                Shared
                              </span>
                            )}
                            {match.variantGroup === "personal" && (
                              <span className="block font-sans text-[10px] text-[#dcd6cb]">
                                5 Devices
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="inline-flex justify-end text-[#5a5650]">
                            <Minus className="h-4 w-4" />
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
