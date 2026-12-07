import { Mail, MonitorSmartphone, Phone, Sparkles } from "lucide-react";

const STEPS = [
  {
    icon: MonitorSmartphone,
    badge: "1-Screen 4K Plans",
    title: "Netflix & Prime Video",
    description:
      "Get dedicated single-screen 4K Ultra HD access with zero account bloat — enjoy premium cinema and Originals at ₹99/mo or less on longer terms.",
    platforms: ["Netflix 4K (1 Screen)", "Prime Video 4K (1 Screen)"],
  },
  {
    icon: Mail,
    badge: "On Your Mail",
    title: "YouTube Premium",
    description:
      "Activated directly on your personal Gmail ID. Keep your existing channels, recommendations, playlists, background play, and YouTube Music.",
    platforms: ["Ad-Free Videos", "Background Play + YT Music"],
  },
  {
    icon: Phone,
    badge: "On Your Personal Number",
    title: "Hotstar, Sony LIV & Z5",
    description:
      "Activated on your own mobile number! Hotstar streams 4K Ad-Free, Sony LIV gives 4K sports & shows, and Z5 12M connects up to 5 devices.",
    platforms: ["Hotstar 4K Ad-Free", "Sony LIV 4K", "Z5 (5 Devices / Shared)"],
  },
];

export function HowItWorksSection() {
  return (
    <section className="border-t border-[#ece7dd]/10 bg-[#181818] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ece7dd]/15 bg-[#ece7dd]/[0.06] px-3 py-1 text-xs font-semibold text-[#ece7dd]">
            <Sparkles className="h-3.5 w-3.5" />
            Simple Activation Types
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#ece7dd] sm:text-4xl">
            How Your Subscriptions Work
          </h2>
          <p className="mt-2 text-sm text-[#a6a095] sm:text-base">
            Transparent setup rules for every OTT platform — know exactly whether a plan runs
            on your mail, your phone number, or a 1-screen slot.
          </p>
        </div>

        {/* 21st.dev Bento Grid */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="flex flex-col justify-between rounded-2xl border border-[#ece7dd]/12 bg-[#141414] p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ece7dd]/15 bg-[#ece7dd]/[0.06] text-[#ece7dd]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#ece7dd]/15 bg-[#1b1b1b] px-2.5 py-1 text-[11px] font-medium text-[#c5bfb4]">
                      {step.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-[#ece7dd]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a6a095]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#ece7dd]/10 pt-4">
                  {step.platforms.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#ece7dd]/10 bg-[#1a1a1a] px-2.5 py-1 text-[11px] font-medium text-[#dcd6cb]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
