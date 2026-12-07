import { Star } from "lucide-react";
import ThreeDTestimonialsMarquee from "@/components/ui/3d-testimonails-demo";
import {
  type DesignTestimonialItem,
  Testimonial as DesignTestimonial,
} from "@/components/ui/design-testimonial";

const EDITORIAL_REVIEWS: DesignTestimonialItem[] = [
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
    quote: "Sony LIV 4K yearly at ₹499 covers Champions League and Shark Tank.",
    author: "Divya Iyer",
    role: "Bengaluru • 12 Months (₹499)",
    company: "Sony LIV • Personal Number",
  },
  {
    quote: "Z5 Super 12M connected 5 devices on my own number for ₹399.",
    author: "Sneha Patel",
    role: "Ahmedabad • 12 Months (₹399)",
    company: "Z5 Super • 5 Devices",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-t border-[#ece7dd]/10 bg-[#141414] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ece7dd]/15 bg-[#ece7dd]/[0.05] px-3 py-1 text-xs font-semibold text-[#ece7dd]">
            <Star className="h-3.5 w-3.5 fill-current" />
            Moonrays Reviews
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#ece7dd] sm:text-4xl">
            Loved by Binge-Watchers Across India
          </h2>
          <p className="mt-2 text-sm text-[#a6a095] sm:text-base">
            Real feedback from subscribers streaming 4K movies, live cricket, and ad-free
            YouTube at Moonrays prices.
          </p>
        </div>

        {/* 21st.dev Design Testimonial (Editorial Spotlight) */}
        <div className="mt-4">
          <DesignTestimonial items={EDITORIAL_REVIEWS} />
        </div>

        {/* 21st.dev 3D Vertical Marquee Testimonials (blank default avatars, zero DPs) */}
        <div className="mt-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs tracking-[0.2em] text-[#a6a095] uppercase">
              Live Subscriber Wall
            </span>
            <span className="text-xs text-[#8d877d]">Hover or tap to pause</span>
          </div>
          <ThreeDTestimonialsMarquee />
        </div>
      </div>
    </section>
  );
}
