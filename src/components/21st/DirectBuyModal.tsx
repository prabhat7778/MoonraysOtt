import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { type CheckoutItemInput, UpiCheckoutPanel } from "@/components/21st/UpiCheckoutPanel";
import type { OttPlatform } from "@/data/ottPlans";
import { formatINR } from "@/lib/utils";

interface DirectBuyModalProps {
  platform: OttPlatform | null;
  initialPlanId: string | null;
  onClose: () => void;
}

export function DirectBuyModal({
  platform,
  initialPlanId,
  onClose,
}: DirectBuyModalProps) {
  useEffect(() => {
    if (!platform) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [platform, onClose]);

  const selectedPlan = useMemo(() => {
    if (!platform) return null;
    return platform.plans.find((p) => p.id === initialPlanId) ?? platform.plans[0];
  }, [platform, initialPlanId]);

  const checkoutItems: CheckoutItemInput[] = useMemo(() => {
    if (!platform || !selectedPlan) return [];
    return [{ platformId: platform.id, planId: selectedPlan.id }];
  }, [platform, selectedPlan]);

  return (
    <AnimatePresence>
      {platform && selectedPlan && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Pay for ${platform.name}`}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Close payment modal"
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal / Mobile Bottom Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border border-[#ece7dd]/20 bg-[#141414]/95 shadow-2xl backdrop-blur-md sm:rounded-2xl"
          >
            {/* Compact Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#ece7dd]/12 px-5 py-3.5">
              <div>
                <h2 className="font-display text-base font-bold text-[#ece7dd]">
                  {platform.name} • {selectedPlan.label}
                </h2>
                <p className="font-mono text-xs font-semibold text-[#a6a095]">
                  Pay {formatINR(selectedPlan.price)}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ece7dd]/15 bg-[#1c1c1c] text-[#ece7dd] hover:bg-[#ece7dd]/15"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Clean Body: Only QR, UPI ID & UTR */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <UpiCheckoutPanel items={checkoutItems} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
