import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";
import { FAQ_ITEMS } from "@/data/ottPlans";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[#ece7dd]/10 bg-[#181818] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ece7dd]/15 bg-[#ece7dd]/[0.05] px-3 py-1 text-xs font-semibold text-[#ece7dd]">
            <HelpCircle className="h-3.5 w-3.5" />
            Quick Answers
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#ece7dd] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-[#a6a095] sm:text-base">
            Everything you should know about plan activation, device limits, and upcoming
            checkout options.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-colors",
                  isOpen
                    ? "border-[#ece7dd]/35 bg-[#1f1f1f]"
                    : "border-[#ece7dd]/12 bg-[#141414] hover:border-[#ece7dd]/25",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-sm font-semibold text-[#ece7dd] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#a6a095] transition-transform duration-200",
                      isOpen && "rotate-180 text-[#ece7dd]",
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#ece7dd]/10 px-5 pt-3 pb-4 text-sm leading-relaxed text-[#c5bfb4]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
