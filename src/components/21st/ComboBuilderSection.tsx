import { Check, Layers } from "lucide-react";
import { useState } from "react";
import { OttLogo } from "@/components/OttLogos";
import { OTT_PLATFORMS, type OttId, type PlanDurationOption } from "@/data/ottPlans";
import { cn, formatINR } from "@/lib/utils";

interface ComboBuilderSectionProps {
  onApplyCombo: (selections: { platformId: OttId; plan: PlanDurationOption }[]) => void;
}

export function ComboBuilderSection({ onApplyCombo }: ComboBuilderSectionProps) {
  const [selectedIds, setSelectedIds] = useState<OttId[]>(["netflix", "youtube", "hotstar"]);
  const [durationPref, setDurationPref] = useState<"lowest" | "annual">("lowest");
  const [applied, setApplied] = useState(false);

  const toggleOtt = (id: OttId) => {
    setApplied(false);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const pickPlanForPref = (platformId: OttId): PlanDurationOption => {
    const platform = OTT_PLATFORMS.find((p) => p.id === platformId)!;
    const sorted = [...platform.plans].sort((a, b) => a.price - b.price);
    if (durationPref === "lowest") return sorted[0];
    return [...platform.plans].sort((a, b) => b.months - a.months)[0];
  };

  const comboEntries = selectedIds.map((id) => ({
    platform: OTT_PLATFORMS.find((p) => p.id === id)!,
    plan: pickPlanForPref(id),
  }));

  const comboTotal = comboEntries.reduce((sum, entry) => sum + entry.plan.price, 0);

  const handleLoadIntoBag = () => {
    if (comboEntries.length === 0) return;
    onApplyCombo(
      comboEntries.map((e) => ({
        platformId: e.platform.id,
        plan: e.plan,
      })),
    );
    setApplied(true);
  };

  return (
    <section
      id="combo"
      className="border-y border-[#ece7dd]/10 bg-[#181818] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Side */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ece7dd]/15 bg-[#ece7dd]/[0.06] px-3 py-1 text-xs font-semibold text-[#ece7dd]">
              <Layers className="h-3.5 w-3.5" />
              Interactive Combo Builder
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#ece7dd] sm:text-4xl">
              Mix & Match Your Custom OTT Stack
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#a6a095] sm:text-base">
              Tap the subscriptions you want below and switch between lowest starter prices
              or maximum-duration best value plans.
            </p>

            {/* Preference Switch */}
            <div className="mt-5 inline-flex rounded-full border border-[#ece7dd]/15 bg-[#121212] p-1">
              <button
                type="button"
                onClick={() => {
                  setDurationPref("lowest");
                  setApplied(false);
                }}
                className={cn(
                  "min-h-9 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                  durationPref === "lowest"
                    ? "bg-[#ece7dd] text-[#141414]"
                    : "text-[#a6a095] hover:text-[#ece7dd]",
                )}
              >
                Starter Prices (1M)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDurationPref("annual");
                  setApplied(false);
                }}
                className={cn(
                  "min-h-9 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                  durationPref === "annual"
                    ? "bg-[#ece7dd] text-[#141414]"
                    : "text-[#a6a095] hover:text-[#ece7dd]",
                )}
              >
                Max Duration (6M / 12M)
              </button>
            </div>

            {/* 6 Selectable Tiles */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {OTT_PLATFORMS.map((platform) => {
                const isSelected = selectedIds.includes(platform.id);
                const previewPlan = pickPlanForPref(platform.id);
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => toggleOtt(platform.id)}
                    className={cn(
                      "flex flex-col items-start rounded-2xl border p-3.5 text-left transition-colors active:scale-[0.99]",
                      isSelected
                        ? "border-[#ece7dd]/55 bg-[#222222]"
                        : "border-[#ece7dd]/12 bg-[#141414] hover:border-[#ece7dd]/30",
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <OttLogo id={platform.id} className="h-9 w-9" />
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full border",
                          isSelected
                            ? "border-[#ece7dd] bg-[#ece7dd] text-[#141414]"
                            : "border-[#ece7dd]/25 bg-transparent",
                        )}
                      >
                        {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                    </div>
                    <span className="font-display mt-3 text-sm font-bold text-[#ece7dd]">
                      {platform.name}
                    </span>
                    <span className="mt-0.5 font-mono text-xs text-[#c5bfb4]">
                      {previewPlan.label} • {formatINR(previewPlan.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side Live Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#ece7dd]/15 bg-[#141414] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[#ece7dd]/10 pb-4">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#a6a095] uppercase">
                    Your Custom Bundle
                  </span>
                  <h3 className="font-display mt-0.5 text-xl font-bold text-[#ece7dd]">
                    {comboEntries.length} OTT{comboEntries.length === 1 ? "" : "s"} Selected
                  </h3>
                </div>
                <span className="rounded-full border border-[#ece7dd]/15 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#ece7dd] uppercase">
                  Moonrays
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {comboEntries.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#a6a095]">
                    Tap any OTT on the left to build your combo stack.
                  </p>
                ) : (
                  comboEntries.map(({ platform, plan }) => (
                    <div
                      key={platform.id}
                      className="flex items-center justify-between rounded-xl border border-[#ece7dd]/10 bg-[#1a1a1a] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <OttLogo id={platform.id} className="h-8 w-8 rounded-lg" />
                        <div>
                          <p className="text-xs font-semibold text-[#ece7dd]">{platform.name}</p>
                          <p className="text-[11px] text-[#a6a095]">
                            {plan.label}
                            {plan.variantGroup === "shared" ? " (Shared)" : ""}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#ece7dd]">
                        {formatINR(plan.price)}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-[#ece7dd]/10 pt-4">
                <span className="text-sm font-medium text-[#c5bfb4]">Estimated Combo Total</span>
                <span className="font-mono text-3xl font-bold text-[#ece7dd]">
                  {formatINR(comboTotal)}
                </span>
              </div>

              <button
                type="button"
                disabled={comboEntries.length === 0}
                onClick={handleLoadIntoBag}
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ece7dd] px-5 py-3 text-sm font-semibold text-[#141414] transition-all hover:bg-[#f5f1ea] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {applied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Combo Added to Bag!</span>
                  </>
                ) : (
                  <span>Load Selected Combo into Bag</span>
                )}
              </button>
              <p className="mt-2.5 text-center text-[11px] text-[#8d877d]">
                You can adjust individual OTT durations inside the Plan Bag anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
