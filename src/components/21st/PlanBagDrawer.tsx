import { ArrowLeft, ArrowRight, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { OttLogo } from "@/components/OttLogos";
import type { BagItem } from "@/components/21st/OttStoreSection";
import { UpiCheckoutPanel } from "@/components/21st/UpiCheckoutPanel";
import { OTT_PLATFORMS, type OttId, type PlanDurationOption } from "@/data/ottPlans";
import { cn, formatINR } from "@/lib/utils";

interface PlanBagDrawerProps {
  open: boolean;
  onClose: () => void;
  bag: BagItem[];
  onChangePlan: (platformId: OttId, plan: PlanDurationOption) => void;
  onRemoveItem: (platformId: OttId) => void;
  onClearBag: () => void;
}

export function PlanBagDrawer({
  open,
  onClose,
  bag,
  onChangePlan,
  onRemoveItem,
  onClearBag,
}: PlanBagDrawerProps) {
  const [checkoutActive, setCheckoutActive] = useState(false);

  useEffect(() => {
    if (!open) {
      setCheckoutActive(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (bag.length === 0) setCheckoutActive(false);
  }, [bag.length]);

  if (!open) return null;

  const resolvedItems = bag
    .map((entry) => {
      const platform = OTT_PLATFORMS.find((p) => p.id === entry.platformId);
      const plan = platform?.plans.find((pl) => pl.id === entry.planId);
      if (!platform || !plan) return null;
      return { platform, plan };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const totalAmount = resolvedItems.reduce((sum, item) => sum + item.plan.price, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-stretch sm:justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Selected OTT Combo Bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close Plan Bag"
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
      />

      {/* Bottom Sheet on Mobile / Right Drawer on Desktop */}
      <div className="relative flex max-h-[92vh] w-full flex-col rounded-t-2xl border-t border-[#ece7dd]/20 bg-[#141414]/95 shadow-2xl backdrop-blur-md sm:h-full sm:max-h-full sm:max-w-lg sm:rounded-t-none sm:rounded-l-2xl sm:border-t-0 sm:border-l">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#ece7dd]/12 px-5 py-4">
          <div className="flex items-center gap-2.5">
            {checkoutActive ? (
              <button
                type="button"
                onClick={() => setCheckoutActive(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ece7dd]/15 bg-[#1c1c1c] text-[#ece7dd] hover:bg-[#ece7dd]/15"
                aria-label="Back to Combo Bag"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ece7dd]/15 bg-[#ece7dd]/10 text-[#ece7dd]">
                <ShoppingBag className="h-4 w-4" />
              </span>
            )}
            <div>
              <h2 className="font-display text-base font-bold text-[#ece7dd]">
                {checkoutActive ? "Combo UPI Checkout" : "Your Combo Bag"}
              </h2>
              <p className="text-xs text-[#a6a095]">
                {resolvedItems.length} OTT{resolvedItems.length === 1 ? "" : "s"} •{" "}
                {formatINR(totalAmount)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!checkoutActive && resolvedItems.length > 0 && (
              <button
                type="button"
                onClick={onClearBag}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#a6a095] transition-colors hover:bg-[#ece7dd]/10 hover:text-[#ece7dd]"
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ece7dd]/15 bg-[#1c1c1c] text-[#ece7dd] hover:bg-[#ece7dd]/15"
              aria-label="Close drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#ece7dd]/15 bg-[#1a1a1a] text-[#a6a095]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="font-display mt-4 text-base font-semibold text-[#ece7dd]">
                Your Combo Bag is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#a6a095]">
                Select multiple OTTs in the Combo Builder to create a bag, or click Buy directly
                on any individual plan above.
              </p>
              <a
                href="#combo"
                onClick={onClose}
                className="mt-5 rounded-full bg-[#ece7dd] px-5 py-2.5 text-xs font-semibold text-[#141414]"
              >
                Open Combo Builder
              </a>
            </div>
          ) : checkoutActive ? (
            <UpiCheckoutPanel items={bag} />
          ) : (
            <div className="space-y-3">
              {resolvedItems.map(({ platform, plan }) => (
                <div
                  key={platform.id}
                  className="rounded-xl border border-[#ece7dd]/12 bg-[#1a1a1a] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <OttLogo id={platform.id} className="h-9 w-9 rounded-lg" />
                      <div>
                        <h3 className="text-sm font-bold text-[#ece7dd]">{platform.name}</h3>
                        <p className="text-[11px] text-[#a6a095]">
                          {plan.variantLabel ?? platform.activationLabel} • {platform.resolution}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-bold text-[#ece7dd]">
                        {formatINR(plan.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(platform.id)}
                        className="rounded-lg p-1.5 text-[#8d877d] transition-colors hover:bg-[#ece7dd]/10 hover:text-[#ece7dd]"
                        aria-label={`Remove ${platform.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Quick duration switcher inside bag */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {platform.plans.map((opt) => {
                      const active = opt.id === plan.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangePlan(platform.id, opt)}
                          className={cn(
                            "rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors",
                            active
                              ? "border-[#ece7dd] bg-[#ece7dd] text-[#141414]"
                              : "border-[#ece7dd]/12 bg-[#141414] text-[#c5bfb4] hover:border-[#ece7dd]/30 hover:text-[#ece7dd]",
                          )}
                        >
                          {opt.label.replace(" Months", "M").replace(" Month", "M")}
                          {opt.variantGroup === "shared" ? " Shared" : ""} • {formatINR(opt.price)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Buy Now Bar */}
        {!checkoutActive && resolvedItems.length > 0 && (
          <div className="border-t border-[#ece7dd]/12 bg-[#111111] px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#a6a095]">Total Combo Amount</span>
              <span className="font-mono text-2xl font-bold text-[#ece7dd]">
                {formatINR(totalAmount)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setCheckoutActive(true)}
              className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ece7dd] px-5 py-3 text-sm font-bold text-[#141414] transition-colors hover:bg-[#f5f1ea] active:scale-[0.98]"
            >
              <span>Buy Now • {formatINR(totalAmount)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
