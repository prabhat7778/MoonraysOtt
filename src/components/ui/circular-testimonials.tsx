"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface CircularTestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface Colors {
  name?: string;
  designation?: string;
  testimony?: string;
  arrowBackground?: string;
  arrowForeground?: string;
  arrowHoverBackground?: string;
  arrowHoverForeground?: string;
}

interface FontSizes {
  name?: string;
  designation?: string;
  quote?: string;
}

export interface CircularTestimonialsProps {
  testimonials: CircularTestimonialItem[];
  autoplay?: boolean;
  colors?: Colors;
  fontSizes?: FontSizes;
}

const css = `
.mct-root{width:100%;max-width:64rem;margin:0 auto;padding:1rem 0;outline:none}
.mct-grid{display:grid;gap:2.5rem;align-items:center}
.mct-images{position:relative;width:100%;height:19rem;perspective:1000px;overflow:visible}
.mct-card{position:absolute;top:0;left:12%;width:76%;height:100%;object-fit:cover;border-radius:1.25rem;box-shadow:0 14px 34px rgba(0,0,0,.45);border:1px solid rgba(236,231,221,.14);cursor:pointer;will-change:transform,opacity}
.mct-content{display:flex;flex-direction:column;justify-content:space-between;min-height:14rem}
.mct-name{font-weight:700;margin:0 0 .25rem;line-height:1.2}
.mct-desig{margin:0 0 1.25rem;line-height:1.4}
.mct-quote{margin:0;line-height:1.65}
.mct-arrows{display:flex;gap:1rem;padding-top:1.75rem}
.mct-btn{width:2.75rem;height:2.75rem;border-radius:9999px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;border:1px solid rgba(236,231,221,.2);transition:background-color .22s ease,color .22s ease,transform .15s ease}
.mct-btn:active{transform:scale(.95)}
@media (min-width:768px){
  .mct-grid{grid-template-columns:1fr 1.05fr;gap:4rem}
  .mct-images{height:22.5rem}
  .mct-card{left:9%;width:82%}
  .mct-content{min-height:19rem}
  .mct-arrows{padding-top:2rem}
}
`;

function calculateGap(width: number) {
  if (width < 460) return Math.max(24, width * 0.09);
  if (width < 768) return Math.max(36, width * 0.11);
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 52;
  const maxGap = 76;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth) {
    return Math.max(minGap, maxGap + 0.05 * (width - maxWidth));
  }
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export const CircularTestimonials = ({
  testimonials,
  autoplay = true,
  colors = {},
  fontSizes = {},
}: CircularTestimonialsProps) => {
  const colorName = colors.name ?? "#ece7dd";
  const colorDesignation = colors.designation ?? "#a6a095";
  const colorTestimony = colors.testimony ?? "#c5bfb4";
  const colorArrowBg = colors.arrowBackground ?? "#1f1f1f";
  const colorArrowFg = colors.arrowForeground ?? "#ece7dd";
  const colorArrowHoverBg = colors.arrowHoverBackground ?? "#ece7dd";
  const colorArrowHoverFg = colors.arrowHoverForeground ?? "#141414";

  const fontSizeName = fontSizes.name ?? "clamp(1.25rem, 2.2vw, 1.625rem)";
  const fontSizeDesignation = fontSizes.designation ?? "0.875rem";
  const fontSizeQuote = fontSizes.quote ?? "clamp(1rem, 1.5vw, 1.15rem)";

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [containerWidth, setContainerWidth] = useState(520);

  const imageContainerRef = useRef<HTMLDivElement>(null);
  const autoplayIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const testimonialsLength = testimonials.length;
  const activeTestimonial = useMemo(
    () => testimonials[activeIndex],
    [activeIndex, testimonials],
  );

  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!autoplay || testimonialsLength <= 1) return;
    autoplayIntervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsLength);
    }, 5500);
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, testimonialsLength, activeIndex]);

  const handleNext = useCallback(() => {
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    setActiveIndex((prev) => (prev + 1) % testimonialsLength);
  }, [testimonialsLength]);

  const handlePrev = useCallback(() => {
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    setActiveIndex((prev) => (prev - 1 + testimonialsLength) % testimonialsLength);
  }, [testimonialsLength]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  function getImageStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.55;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + testimonialsLength) % testimonialsLength === index;
    const isRight = (activeIndex + 1) % testimonialsLength === index;

    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: "auto",
        transform: "translate3d(0, 0, 0) scale(1) rotateY(0deg)",
        transition: "transform 0.65s cubic-bezier(.22,1,.36,1), opacity 0.45s ease",
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 0.78,
        pointerEvents: "auto",
        transform: `translate3d(-${gap}px, -${maxStickUp}px, 0) scale(0.85) rotateY(14deg)`,
        transition: "transform 0.65s cubic-bezier(.22,1,.36,1), opacity 0.45s ease",
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 0.78,
        pointerEvents: "auto",
        transform: `translate3d(${gap}px, -${maxStickUp}px, 0) scale(0.85) rotateY(-14deg)`,
        transition: "transform 0.65s cubic-bezier(.22,1,.36,1), opacity 0.45s ease",
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transform: "translate3d(0, 0, 0) scale(0.8)",
      transition: "transform 0.5s ease, opacity 0.4s ease",
    };
  }

  return (
    <div
      className="mct-root"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Member spotlight carousel"
    >
      <style>{css}</style>
      <div className="mct-grid">
        <div className="mct-images" ref={imageContainerRef}>
          {testimonials.map((testimonial, index) => (
            <img
              key={testimonial.src + index}
              src={testimonial.src}
              alt={testimonial.name}
              loading="lazy"
              onClick={() => setActiveIndex(index)}
              className="mct-card"
              data-index={index}
              style={getImageStyle(index)}
            />
          ))}
        </div>

        <div className="mct-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <h3
                className="mct-name font-display"
                style={{ color: colorName, fontSize: fontSizeName }}
              >
                {activeTestimonial.name}
              </h3>
              <p
                className="mct-desig"
                style={{ color: colorDesignation, fontSize: fontSizeDesignation }}
              >
                {activeTestimonial.designation}
              </p>
              <p
                className="mct-quote"
                style={{ color: colorTestimony, fontSize: fontSizeQuote }}
              >
                {activeTestimonial.quote.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.2,
                      ease: "easeOut",
                      delay: 0.02 * i,
                    }}
                    style={{ display: "inline-block" }}
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mct-arrows">
            <button
              type="button"
              className="mct-btn"
              onClick={handlePrev}
              style={{
                backgroundColor: hoverPrev ? colorArrowHoverBg : colorArrowBg,
                color: hoverPrev ? colorArrowHoverFg : colorArrowFg,
              }}
              onMouseEnter={() => setHoverPrev(true)}
              onMouseLeave={() => setHoverPrev(false)}
              aria-label="Previous member review"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="mct-btn"
              onClick={handleNext}
              style={{
                backgroundColor: hoverNext ? colorArrowHoverBg : colorArrowBg,
                color: hoverNext ? colorArrowHoverFg : colorArrowFg,
              }}
              onMouseEnter={() => setHoverNext(true)}
              onMouseLeave={() => setHoverNext(false)}
              aria-label="Next member review"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircularTestimonials;
