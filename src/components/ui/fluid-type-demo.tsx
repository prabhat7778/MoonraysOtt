"use client";

import type { ReactNode } from "react";
import { FluidType } from "@/components/ui/fluid-type";

const settings = {
  aberration: 50,
  spill: 0.16,
  linger: 1,
  swirl: 1,
};

const moonMark =
  "M 16 -36 C -14 -40 -38 -16 -38 14 C -38 36 -18 46 6 42 C 20 39 31 30 36 18 C 22 25 4 22 -6 10 C -17 -3 -15 -23 -2 -33 C 4 -38 10 -39 16 -36 Z";

function Rise({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{ animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both` }}
    >
      <style>
        {`@keyframes rh-rise { from { opacity: 0; transform: translateY(28px); } } @media (prefers-reduced-motion: reduce) { @keyframes rh-rise { from { opacity: 0; } } }`}
      </style>
      {children}
    </div>
  );
}

function DemoContent(props: Partial<typeof settings> = {}) {
  const v = { ...settings, ...props };
  return (
    <main
      className="relative h-svh overflow-hidden bg-black text-white"
      style={{ fontFamily: "'Host Grotesk', sans-serif" }}
    >
      <FluidType
        lines={["MOONRAYS"]}
        mark={{ paths: [moonMark] }}
        aberration={Number(v.aberration)}
        spill={Number(v.spill)}
        linger={Number(v.linger)}
        swirl={Number(v.swirl)}
        className="font-bold tracking-[-0.04em]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-[7svh] text-center">
        <Rise delay={0.4}>
          <p className="text-[15px] text-white/60">Move through the letters.</p>
        </Rise>
      </div>
    </main>
  );
}

export default function Demo(props: Partial<typeof settings> = {}) {
  return (
    <div className="min-h-svh w-full" style={{ background: "#000000" }}>
      <DemoContent {...props} />
    </div>
  );
}
