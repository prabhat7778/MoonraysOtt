import { ArrowUpRight } from "lucide-react";
import { FluidType } from "@/components/ui/fluid-type";
import { OTT_PLATFORMS } from "@/data/ottPlans";

const FOOTER_FLUID_LINES = ["MOONRAYS"];
const MOONRAYS_MARK = {
  paths: [
    "M 16 -36 C -14 -40 -38 -16 -38 14 C -38 36 -18 46 6 42 C 20 39 31 30 36 18 C 22 25 4 22 -6 10 C -17 -3 -15 -23 -2 -33 C 4 -38 10 -39 16 -36 Z",
  ],
};

export function FooterSection() {
  return (
    <footer className="bg-hero-wash relative overflow-hidden border-t border-[#ece7dd]/12 bg-[#141414] pt-14 text-[#ece7dd]">
      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column matching PendulumWipeHero header logo */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-block text-[18px] leading-none font-semibold tracking-[0.24em] text-[#ece7dd] uppercase transition-opacity hover:opacity-80"
              style={{ fontFamily: "PwhUi, ui-sans-serif, system-ui, sans-serif" }}
            >
              MOONRAYS
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#a6a095]">
              Affordable 4K & ad-free OTT subscriptions across 6 leading streaming platforms,
              built for zero-lag browsing on mobile and desktop.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#ece7dd]/15 bg-[#ece7dd]/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#ece7dd]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Instant UPI QR Payments • WhatsApp Verification
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#ece7dd] uppercase">
                Streaming Plans
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#a6a095]">
                {OTT_PLATFORMS.slice(0, 3).map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#card-${p.id}`}
                      className="transition-colors hover:text-[#ece7dd]"
                    >
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#ece7dd] uppercase">
                More Platforms
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#a6a095]">
                {OTT_PLATFORMS.slice(3).map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#card-${p.id}`}
                      className="transition-colors hover:text-[#ece7dd]"
                    >
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#ece7dd] uppercase">
                Store Sections
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#a6a095]">
                <li>
                  <a href="#plans" className="transition-colors hover:text-[#ece7dd]">
                    OTT Plans
                  </a>
                </li>
                <li>
                  <a href="#combo" className="transition-colors hover:text-[#ece7dd]">
                    Combo Builder
                  </a>
                </li>
                <li>
                  <a href="#compare" className="transition-colors hover:text-[#ece7dd]">
                    Compare Matrix
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="transition-colors hover:text-[#ece7dd]">
                    Customer Reviews
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-[#ece7dd]">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#ece7dd]/10 pt-6 text-xs text-[#8d877d] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} MOONRAYS. All subscription tiers listed in ₹ INR.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-semibold tracking-wider text-[#ece7dd] uppercase transition-opacity hover:opacity-80"
          >
            <span>Back to top</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Liquid-Glass WebGL2 MOONRAYS Footer Showcase (FluidType) */}
      <div
        className="relative h-48 w-full overflow-hidden border-t border-[#ece7dd]/12 bg-[#070709] sm:h-64 lg:h-72"
        style={{ fontFamily: "'Host Grotesk', 'Space Grotesk', sans-serif" }}
      >
        <FluidType
          lines={FOOTER_FLUID_LINES}
          mark={MOONRAYS_MARK}
          aberration={50}
          spill={0.16}
          linger={1}
          swirl={1}
          outline="rgba(236,231,221,0.22)"
          className="font-bold tracking-[-0.04em]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-3 text-center sm:bottom-5">
          <p className="text-xs text-[#ece7dd]/50 sm:text-sm">Move or tap through the letters.</p>
        </div>
      </div>
    </footer>
  );
}
