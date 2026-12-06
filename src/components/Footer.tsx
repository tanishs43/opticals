import React from "react";
import { Mail, Phone, MapPin, Clock, ArrowRight, Glasses } from "lucide-react";
import { ASSETS } from "@/config/assets";
import { NAV_LINKS } from "@/data/catalog";

function SocialIcon({ name }: { name: "instagram" | "facebook" | "linkedin" }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const COLLECTION_LINKS = [
  { label: "Optical Frames", href: "#collections" },
  { label: "Sunglasses", href: "#collections" },
  { label: "Men's Eyewear", href: "#collections" },
  { label: "Women's Eyewear", href: "#collections" },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative z-20 overflow-hidden bg-[#FAF7F4] border-t border-[#101C32]/8 pt-12 sm:pt-20 pb-8 sm:pb-10 px-4 sm:px-8 lg:px-12"
    >
      {/* Subtle Botanical Studio Background matching Collections & About */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={ASSETS.backgrounds.collectionsBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-bottom opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F4]/85 via-[#FAF7F4]/55 to-[#FAF7F4]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Editorial Invitation Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-8 sm:pb-12">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#4E5663] font-medium">
              <span>Vistara Opticals</span>
              <span className="w-10 h-[1px] bg-[#101C32]/25" />
            </div>
            <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-[-0.02em] text-[#101C32]">
              <span className="font-serif font-semibold">See the World in</span>{" "}
              <span className="font-serif italic font-normal text-[#34622B]">
                Finer Detail.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href="#showroom"
              className="group inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-full bg-[#101C32] text-[#FAF7F4] text-xs sm:text-sm font-medium shadow-[0_10px_24px_rgba(16,28,50,0.14)] hover:bg-[#192A48] transition-all duration-300"
            >
              <span>Visit Showroom</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#collections"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-full bg-[#F3EFEB] border border-[#101C32]/12 text-[#101C32] text-xs sm:text-sm font-medium hover:bg-white transition-colors"
            >
              <span>Explore Frames</span>
            </a>
          </div>
        </div>

        {/* Main Cream & Ivory Glass Card */}
        <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-[#101C32]/8 shadow-[0_16px_44px_rgba(16,28,50,0.05)] p-5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 pb-5 sm:pb-0 border-b sm:border-b-0 border-[#101C32]/8">
              <a
                href="#home"
                className="inline-flex items-center gap-2.5 text-lg sm:text-xl tracking-tight text-[#101C32]"
              >
                <span className="w-9 h-9 rounded-xl bg-[#F3EFEB] border border-[#101C32]/8 flex items-center justify-center text-[#34622B]">
                  <Glasses className="w-5 h-5" strokeWidth={1.7} />
                </span>
                <span>
                  <span className="font-bold">Vistara</span>{" "}
                  <span className="font-normal">Opticals</span>
                </span>
              </a>
              <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-[#4E5663] leading-relaxed max-w-xs">
                Experience a clearer, sharper and wider world with precision
                lenses and thoughtfully sculpted eyewear.
              </p>

              <div className="mt-4 sm:mt-6 flex items-center gap-2.5">
                {(
                  [
                    { name: "instagram", label: "Instagram", href: "#footer" },
                    { name: "facebook", label: "Facebook", href: "#footer" },
                    { name: "linkedin", label: "LinkedIn", href: "#footer" },
                  ] as const
                ).map(({ name, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-9 h-9 rounded-full bg-[#F3EFEB] border border-[#101C32]/10 flex items-center justify-center text-[#101C32] hover:bg-[#101C32] hover:text-[#FAF7F4] transition-colors duration-300"
                  >
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation & Collections side-by-side 2-column on mobile, unpacked on sm+ */}
            <div className="grid grid-cols-2 gap-6 sm:contents">
              {/* Navigation */}
              <div className="lg:col-span-2">
                <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#101C32]">
                  Navigation
                </h3>
                <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5">
                  {NAV_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-xs sm:text-sm text-[#4E5663] hover:text-[#101C32] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Collections */}
              <div className="lg:col-span-3">
                <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#101C32]">
                  Collections
                </h3>
                <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5">
                  {COLLECTION_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-xs sm:text-sm text-[#4E5663] hover:text-[#101C32] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Showroom & Contact */}
            <div className="lg:col-span-3 pt-5 sm:pt-0 border-t sm:border-t-0 border-[#101C32]/8">
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#101C32]">
                Showroom &amp; Care
              </h3>
              <ul className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-[#4E5663]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#34622B] shrink-0 mt-0.5" />
                  <span>
                    420 Heritage Arcade, Design District, Suite 12
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#34622B] shrink-0" />
                  <span>Mon – Sat · 10:00 AM – 8:00 PM</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#34622B] shrink-0" />
                  <span>+1 (555) 234-8910</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#34622B] shrink-0" />
                  <span>care@vistaraopticals.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-[#4E5663] text-center sm:text-left">
          <p>&copy; 2026 Vistara Opticals. All rights reserved.</p>
          <div className="flex items-center gap-5 sm:gap-6">
            <a href="#collections" className="hover:text-[#101C32] transition-colors">
              Collections
            </a>
            <a href="#about" className="hover:text-[#101C32] transition-colors">
              About
            </a>
            <a
              href="/admin"
              className="hover:text-[#101C32] transition-colors font-medium text-[#101C32]"
            >
              Admin Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
