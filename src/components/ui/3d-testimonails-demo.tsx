import { Marquee } from "@/components/ui/3d-testimonails";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export interface MarqueeReview {
  name: string;
  username: string;
  body: string;
  plan: string;
}

export const OTT_MARQUEE_REVIEWS: MarqueeReview[] = [
  {
    name: "Aarav Sharma",
    username: "@aarav • Delhi",
    body: "Netflix 4K 1-screen at ₹99/mo runs crisp on my TV with zero lag!",
    plan: "Netflix 4K",
  },
  {
    name: "Priya Nair",
    username: "@priya • Kochi",
    body: "YouTube Premium activated right on my own Gmail for ₹79. Worth it!",
    plan: "YouTube ₹79",
  },
  {
    name: "Rohan Verma",
    username: "@rohan • Pune",
    body: "Hotstar 4K Ad-Free on my personal number for ₹799/year is unreal.",
    plan: "Hotstar 4K",
  },
  {
    name: "Karan Malhotra",
    username: "@karan • Chandigarh",
    body: "Prime Video 3 months at ₹215—super smooth mobile storefront.",
    plan: "Prime Video",
  },
  {
    name: "Divya Iyer",
    username: "@divya • Bengaluru",
    body: "Sony LIV 4K yearly at ₹499 covers Champions League and Shark Tank!",
    plan: "Sony LIV",
  },
  {
    name: "Sneha Patel",
    username: "@sneha • Ahmedabad",
    body: "Z5 Super 12M connected 5 devices on my number for just ₹399.",
    plan: "Z5 5-Device",
  },
  {
    name: "Vikram Joshi",
    username: "@vikram • Jaipur",
    body: "Started with ₹79 YouTube trial and added Netflix + Hotstar combos.",
    plan: "Combo Stack",
  },
  {
    name: "Ananya Das",
    username: "@ananya • Kolkata",
    body: "Love having both Z5 shared (₹99/1M) and personal 5-device options.",
    plan: "Z5 Shared",
  },
];

function TestimonialCard({ name, username, body, plan }: MarqueeReview) {
  return (
    <Card className="w-48 border-[#ece7dd]/14 bg-[#191919] shadow-none sm:w-52">
      <CardContent className="p-4">
        <div className="flex items-center gap-2.5">
          <Avatar className="size-8 border border-[#ece7dd]/15 bg-[#242424]">
            <AvatarFallback className="bg-[#242424]" />
          </Avatar>
          <div className="min-w-0 flex-1">
            <figcaption className="truncate text-xs font-semibold text-[#ece7dd] sm:text-sm">
              {name}
            </figcaption>
            <p className="truncate text-[11px] font-medium text-[#a6a095]">{username}</p>
          </div>
        </div>
        <blockquote className="mt-3 text-xs leading-relaxed text-[#c5bfb4] sm:text-sm">
          {body}
        </blockquote>
        <span className="mt-2.5 inline-block rounded-full border border-[#ece7dd]/14 bg-[#141414] px-2 py-0.5 font-mono text-[10px] text-[#ece7dd]">
          {plan}
        </span>
      </CardContent>
    </Card>
  );
}

export default function DemoOne() {
  return (
    <div className="relative flex h-[23rem] w-full flex-row items-center justify-center gap-1.5 overflow-hidden rounded-2xl border border-[#ece7dd]/14 bg-[#141414] [perspective:320px] sm:h-96">
      <div
        className="flex flex-row items-center gap-3 sm:gap-4"
        style={{
          transform:
            "translateX(-28px) translateY(0px) translateZ(-90px) rotateX(18deg) rotateY(-10deg) rotateZ(18deg)",
        }}
      >
        {/* Vertical Marquee 1 (downwards) */}
        <Marquee vertical pauseOnHover repeat={3} className="[--duration:34s]">
          {OTT_MARQUEE_REVIEWS.map((review) => (
            <TestimonialCard key={`c1-${review.username}`} {...review} />
          ))}
        </Marquee>

        {/* Vertical Marquee 2 (upwards) */}
        <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:36s]">
          {OTT_MARQUEE_REVIEWS.map((review) => (
            <TestimonialCard key={`c2-${review.username}`} {...review} />
          ))}
        </Marquee>

        {/* Vertical Marquee 3 (downwards - sm+) */}
        <Marquee vertical pauseOnHover repeat={3} className="hidden [--duration:38s] sm:flex">
          {OTT_MARQUEE_REVIEWS.map((review) => (
            <TestimonialCard key={`c3-${review.username}`} {...review} />
          ))}
        </Marquee>

        {/* Vertical Marquee 4 (upwards - md+) */}
        <Marquee
          vertical
          pauseOnHover
          reverse
          repeat={3}
          className="hidden [--duration:35s] md:flex"
        >
          {OTT_MARQUEE_REVIEWS.map((review) => (
            <TestimonialCard key={`c4-${review.username}`} {...review} />
          ))}
        </Marquee>
      </div>

      {/* Gradient overlays for seamless edge fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#141414]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#141414]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[#141414]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[#141414]" />
    </div>
  );
}
