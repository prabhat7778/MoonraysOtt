import { ArrowRight, Check, Layers, ShieldCheck, Sparkles, Tv, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { OttLogo } from "@/components/OttLogos";
import { OTT_PLATFORMS, type OttId, type PlanDurationOption } from "@/data/ottPlans";
import { cn, formatINR } from "@/lib/utils";

interface HeroSectionProps {
  onQuickAdd: (platformId: OttId, plan: PlanDurationOption) => void;
  selectedPlanIds: Set<string>;
}

export function HeroSection({ onQuickAdd, selectedPlanIds }: HeroSectionProps) {
  const [activeOttId, setActiveOttId] = useState<OttId>("netflix");
  const activePlatform =
    OTT_PLATFORMS.find((p) => p.id === activeOttId) ?? OTT_PLATFORMS[0];
  const lowestPlan = [...activePlatform.plans].sort((a, b) => a.price - b.price)[0];
  const isLowestAdded = selectedPlanIds.has(lowestPlan.id);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-10 pb-14 sm:pt-16 sm:pb-20"
    >
      {/* Pure CSS GPU-friendly radial glow & dot grid (zero JS animation lag on mobile) */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.22),rgba(236,72,153,0.08)_45%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200 sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              <span>6 Top OTT Platforms • Starting at ₹79/month</span>
            </div>

            <h1 className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              All Your Favorite OTTs.{" "}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent">
                4K Streaming at Pocket Prices.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Pick from Netflix 4K, Prime Video, YouTube Premium on your mail, Hotstar 4K
              ad-free, Sony LIV, and Z5 Super Plan — built for instant comparison on mobile
              with zero clutter.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#plans"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-white/10 transition-transform hover:bg-zinc-100 active:scale-[0.98]"
              >
                <span>Browse All 6 OTT Plans</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#combo"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
              >
                <Layers className="h-4 w-4 text-violet-300" />
                <span>Build Custom Combo</span>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-2.5">
              {[
                { icon: Tv, text: "Up to 4K Ultra HD" },
                { icon: Zap, text: "Starts at just ₹79" },
                { icon: ShieldCheck, text: "On Your Mail / Number" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-xs text-zinc-300 sm:text-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/[0.06] text-violet-300">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive 21st.dev Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/12 bg-[#0d1019] p-4 shadow-2xl shadow-black/50 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Interactive Quick Preview
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  Tap any OTT
                </span>
              </div>

              {/* 6 OTT Pill Switcher */}
              <div className="grid grid-cols-3 gap-1.5">
                {OTT_PLATFORMS.map((platform) => {
                  const selected = platform.id === activeOttId;
                  return (
                    <button
                      key={platform.id}
                      type="button"
                      onClick={() => setActiveOttId(platform.id)}
                      className={cn(
                        "flex min-h-10 items-center justify-center rounded-xl border px-2 py-2 text-xs font-semibold transition-colors",
                        selected
                          ? cn(platform.accentBorder, platform.accentSoftBg, "text-white")
                          : "border-white/[0.07] bg-white/[0.03] text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200",
                      )}
                    >
                      {platform.shortName}
                    </button>
                  );
                })}
              </div>

              {/* Active OTT Preview Panel */}
              <div
                className={cn(
                  "mt-4 rounded-xl border bg-gradient-to-br p-4 transition-colors",
                  activePlatform.accentBorder,
                  activePlatform.accentGlow,
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <OttLogo id={activePlatform.id} />
                    <div>
                      <h2 className="font-display text-lg font-bold text-white">
                        {activePlatform.name}
                      </h2>
                      <p className="text-xs text-zinc-300">
                        {activePlatform.resolution} • {activePlatform.adsLabel}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[11px] text-zinc-400">Starts at</span>
                    <span className="font-mono text-2xl font-bold text-white">
                      {formatINR(lowestPlan.price)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="rounded-lg border border-white/10 bg-black/30 px-2.5 py-1 text-xs font-medium text-zinc-200">
                    {activePlatform.activationLabel}
                  </span>
                  <span className="rounded-lg border border-white/10 bg-black/30 px-2.5 py-1 text-xs font-medium text-zinc-200">
                    {activePlatform.plans.length} Plan Options
                  </span>
                </div>

                {/* Quick all-durations preview */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {activePlatform.plans.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-black/35 px-3 py-2 text-xs"
                    >
                      <span className="text-zinc-300">
                        {p.label}
                        {p.variantGroup === "shared" ? " (Shared)" : ""}
                      </span>
                      <span className="font-mono font-semibold text-white">
                        {formatINR(p.price)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onQuickAdd(activePlatform.id, lowestPlan)}
                    className={cn(
                      "inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all active:scale-[0.98]",
                      isLowestAdded
                        ? "border border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                        : "bg-white text-zinc-950 hover:bg-zinc-200",
                    )}
                  >
                    {isLowestAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Added {lowestPlan.label}</span>
                      </>
                    ) : (
                      <span>
                        Add {lowestPlan.label} ({formatINR(lowestPlan.price)})
                      </span>
                    )}
                  </button>
                  <a
                    href={`#card-${activePlatform.id}`}
                    className="inline-flex min-h-10 items-center justify-center rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/10"
                  >
                    All Tiers
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
