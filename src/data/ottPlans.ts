import catalog from "./catalog.json";

export type ActivationType = "1-screen" | "personal-mail" | "personal-number" | "shared-or-number";

export type OttId = "netflix" | "prime" | "youtube" | "hotstar" | "sonyliv" | "zee5";

export interface PlanDurationOption {
  id: string;
  months: number;
  label: string;
  price: number;
  variantGroup?: "personal" | "shared";
  variantLabel?: string;
  badge?: string;
}

export interface OttPlatform {
  id: OttId;
  name: string;
  shortName: string;
  tagline: string;
  resolution: string;
  adsLabel: string;
  activationLabel: string;
  activationDetail: string;
  activationType: ActivationType;
  devicesLabel: string;
  is4K: boolean;
  isAdFree: boolean;
  accentColor: string;
  accentSoftBg: string;
  accentBorder: string;
  accentGlow: string;
  accentText: string;
  popularTag?: string;
  highlights: string[];
  plans: PlanDurationOption[];
}

export const OTT_PLATFORMS: OttPlatform[] = catalog.platforms as OttPlatform[];

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  platform: string;
  planLabel: string;
  rating: number;
  quote: string;
  avatarBg: string;
  initials: string;
}

export const TESTIMONIALS_ROW_1: TestimonialItem[] = [
  {
    id: "t1",
    name: "Aarav Sharma",
    city: "Delhi",
    platform: "Netflix 4K",
    planLabel: "12 Months • ₹999",
    rating: 5,
    quote: "Grabbed the 12-month Netflix 4K 1-screen plan for ₹999. Streams smoothly on my 55-inch TV with zero buffering.",
    avatarBg: "bg-red-500/20 text-red-300 border-red-500/30",
    initials: "AS",
  },
  {
    id: "t2",
    name: "Priya Nair",
    city: "Kochi",
    platform: "YouTube Premium",
    planLabel: "12 Months • ₹799",
    rating: 5,
    quote: "Activated right on my personal Gmail! Background play + YT Music without ads at ₹799 a year is unbeatable.",
    avatarBg: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    initials: "PN",
  },
  {
    id: "t3",
    name: "Rohan Verma",
    city: "Pune",
    platform: "Hotstar 4K",
    planLabel: "12 Months • ₹799",
    rating: 5,
    quote: "4K ad-free cricket on my own mobile number! Didn't have to switch accounts or share OTPs repeatedly.",
    avatarBg: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    initials: "RV",
  },
  {
    id: "t4",
    name: "Sneha Patel",
    city: "Ahmedabad",
    platform: "Z5 Super Plan",
    planLabel: "12 Months • ₹399",
    rating: 5,
    quote: "Took the 12-month Z5 plan on my number — connected TV, phone, and tablet cleanly with 5 device support.",
    avatarBg: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    initials: "SP",
  },
];

export const TESTIMONIALS_ROW_2: TestimonialItem[] = [
  {
    id: "t5",
    name: "Karan Malhotra",
    city: "Chandigarh",
    platform: "Prime Video",
    planLabel: "3 Months • ₹215",
    rating: 5,
    quote: "₹215 for 3 months of Prime 4K is crazy value. Super clean storefront, picked my plan in seconds on mobile.",
    avatarBg: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    initials: "KM",
  },
  {
    id: "t6",
    name: "Divya Iyer",
    city: "Bengaluru",
    platform: "Sony LIV",
    planLabel: "12 Months • ₹499",
    rating: 5,
    quote: "Watching Champions League and Shark Tank in 4K directly on my personal number for ₹499/year. Zero complaints!",
    avatarBg: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    initials: "DI",
  },
  {
    id: "t7",
    name: "Vikram Joshi",
    city: "Jaipur",
    platform: "YouTube + Netflix",
    planLabel: "Combo • ₹178/mo",
    rating: 5,
    quote: "Started with ₹79 YouTube 1-month trial and ended up upgrading both Netflix and Hotstar to yearly plans.",
    avatarBg: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    initials: "VJ",
  },
  {
    id: "t8",
    name: "Ananya Das",
    city: "Kolkata",
    platform: "Z5 Shared",
    planLabel: "3 Months • ₹250",
    rating: 5,
    quote: "Love having the choice between the 3-month shared Z5 plan and the 12-month 5-device personal upgrade.",
    avatarBg: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30",
    initials: "AD",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do 'On Your Mail' and 'On Your Number' plans work?",
    answer:
      "YouTube Premium activates directly on your personal Gmail address so you keep all subscriptions and playlists. Hotstar (4K Ad-Free), Sony LIV (4K), and Z5 Super Plan (12M) activate directly on your own mobile number.",
  },
  {
    question: "What is included in 1-Screen plans like Netflix and Prime Video?",
    answer:
      "Netflix [4K With 1 Screen] and Prime Video [4K With Ad • 1 Screen] give you a dedicated single-screen streaming slot in 4K Ultra HD quality without paying full multi-screen retail pricing.",
  },
  {
    question: "What is the difference between Z5 Personal (12M) and Shared Plans?",
    answer:
      "The Z5 Super 12-Month plan (₹399) activates on your personal mobile number and supports up to 5 connected devices. If you prefer short-term access, Z5 Shared Plans are available for 1 Month (₹99) or 3 Months (₹250).",
  },
  {
    question: "How do UPI payment and UTR verification work?",
    answer:
      "Click Buy on any OTT card or checkout your Combo Bag to generate a dynamic UPI QR code for your exact order amount. Pay via Google Pay, PhonePe, Paytm, or any UPI app, enter your 12-digit UTR number, and send verification on WhatsApp — your subscription activates right after admin verification.",
  },
  {
    question: "Can I buy one OTT directly or combine multiple OTTs in a bag?",
    answer:
      "Yes! Click Buy directly on any single OTT card for instant UPI checkout without creating a bag, or use the Combo Builder to group multiple OTT subscriptions into a Plan Bag.",
  },
];
