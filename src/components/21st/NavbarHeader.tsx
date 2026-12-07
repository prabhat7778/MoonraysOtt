import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn, formatINR } from "@/lib/utils";

interface NavbarHeaderProps {
  bagCount: number;
  bagTotal: number;
  onOpenBag: () => void;
  onlyAfterScroll?: boolean;
}

const NAV_LINKS = [
  { label: "OTT Plans", href: "#plans" },
  { label: "Combo", href: "#combo" },
  { label: "Compare", href: "#compare" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export function NavbarHeader({
  bagCount,
  bagTotal,
  onOpenBag,
  onlyAfterScroll = false,
}: NavbarHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      setPastHero(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const hiddenByHero = onlyAfterScroll && !pastHero;

  return (
    <header
      aria-hidden={hiddenByHero}
      className={cn(
        "z-40 w-full transition-all duration-200",
        onlyAfterScroll ? "fixed inset-x-0 top-0" : "sticky top-0",
        hiddenByHero
          ? "pointer-events-none -translate-y-full opacity-0"
          : "translate-y-0 opacity-100",
        scrolled || onlyAfterScroll
          ? "border-b border-[#ece7dd]/12 bg-[#141414]/90 backdrop-blur-md"
          : "border-b border-transparent bg-[#141414]/70 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand Wordmark matching PendulumWipeHero header */}
        <a
          href="#top"
          className="text-[16px] leading-none font-semibold tracking-[0.24em] text-[#ece7dd] uppercase transition-opacity hover:opacity-80 focus:outline-none sm:text-[17px]"
          style={{ fontFamily: "PwhUi, ui-sans-serif, system-ui, sans-serif" }}
          aria-label="Moonrays Home"
        >
          MOONRAYS
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[#ece7dd]/12 bg-[#ece7dd]/[0.03] px-2 py-1 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-[#c5bfb4] transition-colors hover:bg-[#ece7dd]/10 hover:text-[#ece7dd]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#ece7dd]/15 bg-[#ece7dd]/[0.06] px-3.5 py-2 text-sm font-semibold text-[#ece7dd] transition-all hover:border-[#ece7dd]/40 hover:bg-[#ece7dd]/12 active:scale-[0.98]"
            aria-label={`Open Plan Bag (${bagCount} items)`}
          >
            <ShoppingBag className="h-4 w-4 text-[#ece7dd]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ece7dd] px-2 py-0.5 font-mono text-xs font-semibold text-[#141414]">
              {bagCount}
              {bagCount > 0 && <span className="hidden sm:inline">• {formatINR(bagTotal)}</span>}
            </span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ece7dd]/15 bg-[#ece7dd]/[0.05] text-[#ece7dd] transition-colors hover:bg-[#ece7dd]/12 md:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      {mobileOpen && (
        <div className="border-t border-[#ece7dd]/12 bg-[#141414] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#ece7dd] transition-colors hover:bg-[#ece7dd]/10"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#a6a095]">→</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
