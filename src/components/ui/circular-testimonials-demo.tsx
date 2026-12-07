import { CircularTestimonials } from "@/components/ui/circular-testimonials";

const demoTestimonials = [
  {
    quote:
      "Switched my Netflix 4K 1-screen plan to Moonrays at ₹99/month. Streams cleanly on TV with zero lag and saves a huge chunk every year.",
    name: "Aarav Sharma",
    designation: "Netflix 4K • 12 Months (₹999)",
    src: "https://cdn.21st.dev/assets/mirror/bb/bb5e69602eca31b29b15db66d5f95f5d6e1534037d1cc2c06e8cbb22cafb3a8f.jpg",
  },
  {
    quote:
      "YouTube Premium was activated right on my own Gmail for ₹79. Background play and ad-free music work across all my devices seamlessly.",
    name: "Priya Nair",
    designation: "YouTube Premium • On Your Mail (₹79/mo)",
    src: "https://cdn.21st.dev/assets/mirror/02/0204be31ac91de05dc9a78ea3438dda481ff3deaaffa40cb28e3bc1822ba3650.jpg",
  },
  {
    quote:
      "Got Hotstar 4K Ad-Free directly on my mobile number for ₹799/year and Z5 Super Plan on 5 devices. Crisp quality during live cricket matches.",
    name: "Divya Iyer",
    designation: "Hotstar 4K Ad-Free • On Your Number",
    src: "https://cdn.21st.dev/assets/mirror/b1/b1e3120d49307c1e99ec979e6d05e79f67d7ecea727b27eb716a2b7bff5fe0bb.jpg",
  },
];

export const CircularTestimonialsDemo = () => (
  <section className="rounded-2xl bg-[#141414] p-6 sm:p-12">
    <CircularTestimonials testimonials={demoTestimonials} autoplay />
  </section>
);
