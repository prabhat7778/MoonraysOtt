import { ShoppingBag } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { ComboBuilderSection } from "@/components/21st/ComboBuilderSection";
import { DirectBuyModal } from "@/components/21st/DirectBuyModal";
import { FaqSection } from "@/components/21st/FaqSection";
import { FooterSection } from "@/components/21st/FooterSection";
import { HowItWorksSection } from "@/components/21st/HowItWorksSection";
import { NavbarHeader } from "@/components/21st/NavbarHeader";
import { type BagItem, OttStoreSection } from "@/components/21st/OttStoreSection";
import { PlanBagDrawer } from "@/components/21st/PlanBagDrawer";
import { PlanComparisonSection } from "@/components/21st/PlanComparisonSection";
import { TestimonialsSection } from "@/components/21st/TestimonialsSection";
import { PendulumWipeHero } from "@/components/ui/pendulum-wipe-hero";
import { OTT_PLATFORMS, type OttId, type PlanDurationOption } from "@/data/ottPlans";
import { formatINR } from "@/lib/utils";

const HERO_LINKS = [
  { label: "OTT Plans", href: "#plans" },
  { label: "Combo", href: "#combo" },
  { label: "Compare", href: "#compare" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];
const HERO_QUESTIONS = [
  "PAYING\nFULL MRP?",
  "TIRED OF\nSKIP ADS?",
  "WANT ALL\nSIX OTTS?",
];
const HERO_ANSWERS = [
  "FROM RS 79\nA MONTH.",
  "STREAM IN\nPURE 4K.",
  "MOONRAYS\nSAVES BIG.",
];

export function App() {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [buyTarget, setBuyTarget] = useState<{ platformId: OttId; planId: string } | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const bagTotal = useMemo(() => {
    return bag.reduce((sum, entry) => {
      const platform = OTT_PLATFORMS.find((p) => p.id === entry.platformId);
      const plan = platform?.plans.find((pl) => pl.id === entry.planId);
      return sum + (plan?.price ?? 0);
    }, 0);
  }, [bag]);

  const directBuyPlatform = useMemo(
    () => (buyTarget ? OTT_PLATFORMS.find((p) => p.id === buyTarget.platformId) ?? null : null),
    [buyTarget],
  );

  const handleBuyDirect = (platformId: OttId, plan: PlanDurationOption) => {
    setBuyTarget({ platformId, planId: plan.id });
  };

  const handleChangePlanInBag = (platformId: OttId, plan: PlanDurationOption) => {
    setBag((prev) =>
      prev.map((item) =>
        item.platformId === platformId ? { platformId, planId: plan.id } : item,
      ),
    );
  };

  const handleRemoveFromBag = (platformId: OttId) => {
    setBag((prev) => prev.filter((item) => item.platformId !== platformId));
  };

  const handleApplyCombo = (selections: { platformId: OttId; plan: PlanDurationOption }[]) => {
    setBag((prev) => {
      const next = [...prev];
      for (const sel of selections) {
        const idx = next.findIndex((item) => item.platformId === sel.platformId);
        if (idx >= 0) {
          next[idx] = { platformId: sel.platformId, planId: sel.plan.id };
        } else {
          next.push({ platformId: sel.platformId, planId: sel.plan.id });
        }
      }
      return next;
    });
    setBagOpen(true);
  };

  const handleHeroSearch = () => {
    const plansEl = document.getElementById("plans");
    plansEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-[#ece7dd]">
      <NavbarHeader
        bagCount={bag.length}
        bagTotal={bagTotal}
        onOpenBag={() => setBagOpen(true)}
        onlyAfterScroll
      />

      <main className={bag.length > 0 ? "pb-20 sm:pb-0" : undefined}>
        <PendulumWipeHero
          height="clamp(600px, 94svh, 860px)"
          brand="Moonrays"
          links={HERO_LINKS}
          questions={HERO_QUESTIONS}
          answers={HERO_ANSWERS}
          tagline="Netflix 4K, Prime Video, YouTube Premium, Hotstar 4K, Sony LIV & Z5 — starting at ₹79/mo."
          ctaLabel="Explore OTT Plans"
          ctaHref="#plans"
          bagCount={bag.length}
          onBag={() => setBagOpen(true)}
          onSearch={handleHeroSearch}
          charm="/moonrays-charm.svg"
        />
        <OttStoreSection
          onBuyDirect={handleBuyDirect}
          searchInputRef={searchInputRef}
        />
        <ComboBuilderSection onApplyCombo={handleApplyCombo} />
        <PlanComparisonSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FaqSection />
      </main>

      <FooterSection />

      {/* Mobile Sticky Bottom Plan Bar */}
      {bag.length > 0 && !bagOpen && (
        <div className="fixed inset-x-0 bottom-3 z-30 px-4 sm:hidden">
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="flex w-full items-center justify-between rounded-full border border-[#ece7dd]/30 bg-[#1a1a1a]/95 px-4 py-2.5 text-left shadow-xl shadow-black/60 backdrop-blur-md active:scale-[0.99]"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ece7dd] text-[#141414]">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#ece7dd]">
                  {bag.length} OTT{bag.length === 1 ? "" : "s"} in Plan Bag
                </p>
                <p className="font-mono text-xs font-bold text-[#c5bfb4]">
                  Total: {formatINR(bagTotal)}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#ece7dd] px-3.5 py-1.5 text-xs font-semibold text-[#141414]">
              View Bag
            </span>
          </button>
        </div>
      )}

      <DirectBuyModal
        platform={directBuyPlatform}
        initialPlanId={buyTarget?.planId ?? null}
        onClose={() => setBuyTarget(null)}
      />

      <PlanBagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        bag={bag}
        onChangePlan={handleChangePlanInBag}
        onRemoveItem={handleRemoveFromBag}
        onClearBag={() => setBag([])}
      />
    </div>
  );
}

export default App;
