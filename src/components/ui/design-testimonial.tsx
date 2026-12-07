"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface DesignTestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const DEFAULT_TESTIMONIALS: DesignTestimonialItem[] = [
  {
    quote: "Netflix 4K single screen at ₹99 a month runs smooth on my TV.",
    author: "Aarav Sharma",
    role: "Delhi • 12 Months (₹999)",
    company: "Netflix 4K • 1 Screen",
  },
  {
    quote: "YouTube Premium activated right on my own mail for just ₹79.",
    author: "Priya Nair",
    role: "Kochi • 12 Months (₹799)",
    company: "YouTube Premium • On Mail",
  },
  {
    quote: "4K ad-free live cricket on my personal number at half the price.",
    author: "Rohan Verma",
    role: "Pune • 12 Months (₹799)",
    company: "Hotstar • 4K Ad-Free",
  },
  {
    quote: "Prime Video 4K 3-month pack at ₹215 is unbeatable weekend value.",
    author: "Karan Malhotra",
    role: "Chandigarh • 3 Months (₹215)",
    company: "Prime Video • 4K",
  },
  {
    quote: "Z5 Super 12M connected 5 devices on my own number for ₹399.",
    author: "Sneha Patel",
    role: "Ahmedabad • 12 Months (₹399)",
    company: "Z5 Super • 5 Devices",
  },
];

interface TestimonialProps {
  items?: DesignTestimonialItem[];
}

export function Testimonial({ items = DEFAULT_TESTIMONIALS }: TestimonialProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const numberX = useTransform(x, [-200, 200], [-18, 18]);
  const numberY = useTransform(y, [-200, 200], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    }
  };

  const goNext = () => setActiveIndex((prev) => (prev + 1) % items.length);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [items.length, activeIndex]);

  const current = items[activeIndex];
  const tickerText = items.map((t) => t.company).join(" • ") + " • ";

  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden bg-background py-10 sm:py-16">
      <div
        ref={containerRef}
        className="relative w-full max-w-5xl"
        onMouseMove={handleMouseMove}
      >
        {/* Oversized magnetic index number */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 select-none text-[11rem] leading-none font-bold tracking-tighter text-foreground/[0.04] sm:-left-8 sm:text-[20rem] lg:text-[26rem]"
          style={{ x: numberX, y: numberY }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {String(activeIndex + 1).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Main asymmetric layout */}
        <div className="relative flex flex-col md:flex-row">
          {/* Mobile top progress indicator */}
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-4 md:hidden">
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Testimonials
            </span>
            <div className="relative h-px flex-1 bg-border">
              <motion.div
                className="absolute top-0 left-0 h-full bg-foreground"
                animate={{
                  width: `${((activeIndex + 1) / items.length) * 100}%`,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className="font-mono text-xs text-foreground">
              {String(activeIndex + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
            </span>
          </div>

          {/* Desktop left column - vertical text + progress */}
          <div className="hidden flex-col items-center justify-center border-r border-border pr-12 md:flex lg:pr-16">
            <motion.span
              className="font-mono text-xs tracking-widest text-muted-foreground uppercase"
              style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Testimonials
            </motion.span>

            <div className="relative mt-8 h-32 w-px bg-border">
              <motion.div
                className="absolute top-0 left-0 w-full origin-top bg-foreground"
                animate={{
                  height: `${((activeIndex + 1) / items.length) * 100}%`,
                }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          {/* Center - main content */}
          <div className="flex-1 py-2 md:py-10 md:pl-12 lg:pl-16">
            {/* OTT Plan Badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.32 }}
                className="mb-6 sm:mb-8"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-[#1a1a1a] px-3.5 py-1.5 font-mono text-xs text-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {current.company}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Quote with clean word reveal */}
            <div className="relative mb-8 min-h-[115px] sm:mb-12 sm:min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={activeIndex}
                  className="font-display text-2xl leading-[1.18] font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {current.quote.split(" ").map((word, i) => (
                    <motion.span
                      key={i}
                      className="mr-[0.28em] inline-block"
                      variants={{
                        hidden: { opacity: 0, y: 14 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.38,
                            delay: i * 0.035,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                        exit: {
                          opacity: 0,
                          y: -8,
                          transition: { duration: 0.16, delay: i * 0.012 },
                        },
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Author row & Controls */}
            <div className="flex items-end justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.3, delay: 0.12 }}
                  className="flex items-center gap-3.5 sm:gap-4"
                >
                  <motion.div
                    className="h-px w-6 bg-foreground sm:w-8"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.45, delay: 0.18 }}
                    style={{ originX: 0 }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-foreground sm:text-base">
                      {current.author}
                    </p>
                    <p className="text-xs text-muted-foreground sm:text-sm">{current.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                  className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-border bg-[#1a1a1a] text-foreground transition-colors hover:bg-foreground hover:text-background active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-border bg-[#1a1a1a] text-foreground transition-colors hover:bg-foreground hover:text-background active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom subtle GPU ticker */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-10 overflow-hidden border-t border-border/60 pt-5 opacity-[0.14] select-none"
        >
          <div className="animate-marquee-left whitespace-nowrap text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            <span className="pr-8">{tickerText}</span>
            <span className="pr-8">{tickerText}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonial;
