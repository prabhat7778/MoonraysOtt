import { ArrowRight, Check, Filter, Search, Shield, Sparkles, Tv } from "lucide-react";
import { type RefObject, useMemo, useState } from "react";
import { OttLogo } from "@/components/OttLogos";
import {
  OTT_PLATFORMS,
  type OttId,
  type OttPlatform,
  type PlanDurationOption,
} from "@/data/ottPlans";
import { cn, formatINR } from "@/lib/utils";

export interface BagItem {
  platformId: OttId;
  planId: string;
}

interface OttStoreSectionProps {
  onBuyDirect: (platformId: OttId, plan: PlanDurationOption) => void;
  searchInputRef?: RefObject<HTMLInputElement | null>;
}

type FilterKey = "all" | "4k" | "ad-free" | "personal" | "under-100";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All 6 OTTs" },
  { key: "4k", label: "4K Ultra HD" },
  { key: "ad-free", label: "Ad-Free" },
  { key: "personal", label: "On Mail / Number" },
  { key: "under-100", label: "Starts ≤ ₹99" },
];

export function OttStoreSection({ onBuyDirect, searchInputRef }: OttStoreSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");

  const filteredPlatforms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OTT_PLATFORMS.filter((p) => {
      if (activeFilter === "4k" && !p.is4K) return false;
      if (activeFilter === "ad-free" && !p.isAdFree) return false;
      if (
        activeFilter === "personal" &&
        p.activationType !== "personal-mail" &&
        p.activationType !== "personal-number" &&
        p.activationType !== "shared-or-number"
      ) {
        return false;
      }
      if (activeFilter === "under-100" && !p.plans.some((pl) => pl.price <= 99)) {
        return false;
      }

      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.activationLabel.toLowerCase().includes(q) ||
        p.resolution.toLowerCase().includes(q) ||
        p.plans.some(
          (pl) =>
            pl.label.toLowerCase().includes(q) ||
            String(pl.price).includes(q) ||
            (pl.variantLabel?.toLowerCase().includes(q) ?? false),
        )
      );
    });
  }, [activeFilter, query]);

  return (
    <section id="plans" className="bg-hero-wash relative border-t border-[#ece7dd]/10 bg-[#141414] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ece7dd]/15 bg-[#ece7dd]/[0.05] px-3 py-1 text-xs font-semibold text-[#ece7dd]">
              <Sparkles className="h-3.5 w-3.5" />
              Moonrays OTT Catalog
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#ece7dd] sm:text-4xl">
              Choose Your OTT & Duration
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#a6a095] sm:text-base">
              Pick any duration to buy directly in seconds — or mix multiple OTTs into a
              custom bag using the Combo Builder below.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8d877d]" />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search OTT, 4K, mail, shared..."
              className="h-11 w-full rounded-full border border-[#ece7dd]/15 bg-[#1b1b1b] pr-4 pl-10 text-sm text-[#ece7dd] placeholder:text-[#7e786f] focus:border-[#ece7dd]/50 focus:outline-none"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#a6a095]">
            <Filter className="h-3.5 w-3.5" />
            Filter:
          </span>
          {FILTERS.map((f) => {
            const active = f.key === activeFilter;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                className={cn(
                  "min-h-9 shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-[#ece7dd] bg-[#ece7dd] text-[#141414]"
                    : "border-[#ece7dd]/15 bg-[#1a1a1a] text-[#c5bfb4] hover:border-[#ece7dd]/30 hover:text-[#ece7dd]",
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* 6 OTT Grid */}
        {filteredPlatforms.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#ece7dd]/12 bg-[#1a1a1a] p-10 text-center">
            <p className="text-sm text-[#a6a095]">
              No OTT plans matched "{query}". Try clearing your search or filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("all");
                setQuery("");
              }}
              className="mt-4 rounded-full bg-[#ece7dd] px-5 py-2 text-xs font-semibold text-[#141414] hover:bg-[#f5f1ea]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredPlatforms.map((platform) => (
              <OttPlanCard
                key={platform.id}
                platform={platform}
                onBuyDirect={onBuyDirect}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface OttPlanCardProps {
  platform: OttPlatform;
  onBuyDirect: (platformId: OttId, plan: PlanDurationOption) => void;
}

function OttPlanCard({ platform, onBuyDirect }: OttPlanCardProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(platform.plans[0].id);

  const hasVariantGroups = platform.plans.some((p) => Boolean(p.variantGroup));
  const selectedPlan =
    platform.plans.find((p) => p.id === selectedPlanId) ?? platform.plans[0];

  const activeVariantGroup = selectedPlan.variantGroup;
  const visiblePlans = hasVariantGroups
    ? platform.plans.filter((p) => p.variantGroup === activeVariantGroup)
    : platform.plans;

  const perMonth = Math.round(selectedPlan.price / selectedPlan.months);

  const handleVariantSwitch = (group: "personal" | "shared") => {
    const firstInGroup = platform.plans.find((p) => p.variantGroup === group);
    if (firstInGroup) setSelectedPlanId(firstInGroup.id);
  };

  return (
    <article
      id={`card-${platform.id}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ece7dd]/12 bg-[#191919] p-5 transition-colors duration-200 hover:border-[#ece7dd]/28"
    >
      <div className="relative">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <OttLogo id={platform.id} />
            <div>
              <h3 className="font-display text-lg font-bold text-[#ece7dd]">{platform.name}</h3>
              <p className="text-xs font-medium text-[#a6a095]">
                {platform.resolution} • {platform.adsLabel}
              </p>
            </div>
          </div>

          {platform.popularTag && (
            <span className="shrink-0 rounded-full border border-[#ece7dd]/20 bg-[#ece7dd]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#ece7dd]">
              {platform.popularTag}
            </span>
          )}
        </div>

        {/* Spec Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-lg border border-[#ece7dd]/12 bg-[#121212] px-2.5 py-1 text-[11px] font-medium text-[#dcd6cb]">
            <Tv className="h-3 w-3 text-[#a6a095]" />
            {selectedPlan.variantGroup === "shared"
              ? "Shared Account"
              : platform.devicesLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg border border-[#ece7dd]/12 bg-[#121212] px-2.5 py-1 text-[11px] font-medium text-[#dcd6cb]">
            <Shield className="h-3 w-3 text-[#a6a095]" />
            {selectedPlan.variantLabel ?? platform.activationLabel}
          </span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#a6a095]">{platform.tagline}</p>

        {/* Z5 Personal vs Shared Mode Toggle */}
        {hasVariantGroups && (
          <div className="mt-4 rounded-xl border border-[#ece7dd]/12 bg-[#111111] p-1">
            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => handleVariantSwitch("personal")}
                className={cn(
                  "min-h-9 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors",
                  activeVariantGroup === "personal"
                    ? "bg-[#ece7dd] text-[#141414]"
                    : "text-[#a6a095] hover:text-[#ece7dd]",
                )}
              >
                On Your Number (5 Devices)
              </button>
              <button
                type="button"
                onClick={() => handleVariantSwitch("shared")}
                className={cn(
                  "min-h-9 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors",
                  activeVariantGroup === "shared"
                    ? "bg-[#ece7dd] text-[#141414]"
                    : "text-[#a6a095] hover:text-[#ece7dd]",
                )}
              >
                Shared Plans
              </button>
            </div>
          </div>
        )}

        {/* Active Price Display */}
        <div className="mt-4 flex items-baseline justify-between rounded-xl border border-[#ece7dd]/10 bg-[#121212] px-3.5 py-3">
          <div>
            <span className="block text-[11px] font-medium text-[#a6a095]">
              {selectedPlan.label}
              {selectedPlan.variantGroup === "shared" ? " • Shared" : ""}
              {selectedPlan.variantGroup === "personal" ? " • On Your Number" : ""}
            </span>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-[#ece7dd]">
                {formatINR(selectedPlan.price)}
              </span>
              {selectedPlan.months > 1 && (
                <span className="font-mono text-xs text-[#a6a095]">~₹{perMonth}/mo</span>
              )}
            </div>
          </div>
          {selectedPlan.badge && (
            <span className="rounded-md border border-[#ece7dd]/20 bg-[#ece7dd]/10 px-2 py-1 font-mono text-[11px] font-semibold text-[#ece7dd]">
              {selectedPlan.badge}
            </span>
          )}
        </div>

        {/* Interactive Duration Selector */}
        <div className="mt-3">
          <div
            className={cn(
              "grid gap-1.5",
              visiblePlans.length === 1
                ? "grid-cols-1"
                : visiblePlans.length === 2
                  ? "grid-cols-2"
                  : visiblePlans.length === 3
                    ? "grid-cols-3"
                    : "grid-cols-2 sm:grid-cols-4",
            )}
          >
            {visiblePlans.map((plan) => {
              const active = plan.id === selectedPlan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={cn(
                    "flex min-h-11 flex-col items-center justify-center rounded-xl border px-2 py-1.5 text-center transition-colors",
                    active
                      ? "border-[#ece7dd] bg-[#ece7dd] text-[#141414]"
                      : "border-[#ece7dd]/12 bg-[#141414] text-[#c5bfb4] hover:border-[#ece7dd]/30 hover:text-[#ece7dd]",
                  )}
                >
                  <span className="text-[11px] font-semibold leading-tight">
                    {plan.label.replace(" Months", "M").replace(" Month", "M")}
                  </span>
                  <span className="font-mono text-xs font-bold">
                    {formatINR(plan.price)}
                  </span>
                </button>
              );
            })}
          </div>

          {hasVariantGroups && (
            <p className="mt-2 text-[11px] text-[#8d877d]">
              {activeVariantGroup === "personal"
                ? "Also available in Shared Plans: 1 Month ₹99 • 3 Months ₹250"
                : "Also available On Your Number (5 Devices): 12 Months ₹399"}
            </p>
          )}
        </div>

        {/* Highlights */}
        <ul className="mt-4 space-y-1.5 border-t border-[#ece7dd]/10 pt-3.5">
          {platform.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-xs text-[#c5bfb4]">
              <Check className="h-3.5 w-3.5 shrink-0 text-[#ece7dd]" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Card Footer CTA — Direct Buy (no bag creation) */}
      <div className="relative mt-5">
        <button
          type="button"
          onClick={() => onBuyDirect(platform.id, selectedPlan)}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#ece7dd] px-4 py-2.5 text-sm font-semibold text-[#141414] transition-all hover:bg-[#f5f1ea] active:scale-[0.98]"
        >
          <span>Buy • {formatINR(selectedPlan.price)}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
