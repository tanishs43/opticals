"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ASSETS } from "@/config/assets";

const TICKER_PHRASE = "Clearer  ·  Sharper  ·  Wider  ·  ";

function TickerTrack({ magnified = false }: { magnified?: boolean }) {
  return (
    <div
      className="flex w-max items-center whitespace-nowrap animate-vistara-ticker select-none"
      aria-hidden="true"
    >
      {[0, 1].map((dup) => (
        <div key={dup} className="flex items-center">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={
                magnified
                  ? "inline-block px-5 sm:px-7 text-[28px] sm:text-[42px] md:text-[52px] font-bold tracking-[-0.02em] text-[#101C32]"
                  : "inline-block px-4 sm:px-6 text-[18px] sm:text-[24px] md:text-[28px] font-semibold tracking-[-0.01em] text-[#101C32]/55"
              }
            >
              {TICKER_PHRASE}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const frameY = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : 28]);
  const bgScale = useTransform(scrollY, [0, 600], [1, shouldReduceMotion ? 1 : 1.05]);

  return (
    <section
      id="home"
      className="relative min-h-[88vh] sm:min-h-[94vh] pt-24 sm:pt-28 pb-12 sm:pb-16 flex flex-col items-center justify-between overflow-hidden bg-[#FAF7F4]"
    >
      {/* Background Studio Pedestal & Botanical Light */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src={ASSETS.backgrounds.heroStudio}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-bottom opacity-95"
        />
        {/* Soft warm cream top fade so typography has effortless contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F4] via-[#FAF7F4]/45 to-transparent h-[55%]" />
      </motion.div>

      {/* Top Center Headline & Subtitle */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-3xl mx-auto px-5 text-center mt-2 sm:mt-4"
      >
        <h1 className="text-4xl sm:text-6xl md:text-[72px] leading-[1.05] tracking-[-0.03em] text-[#101C32]">
          <span className="font-light">See</span>{" "}
          <span className="font-bold">Beyond</span>
        </h1>
        <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-[#4E5663] max-w-xl mx-auto leading-relaxed font-normal">
          Experience a clearer, sharper and wider world with the right eyewear.
        </p>
      </motion.div>

      {/* Centerpiece: Layered Eyewear + Lens Magnification Effect */}
      <div className="relative z-10 w-full my-6 sm:my-8 flex items-center justify-center">
        {/* Layer 1: Full-width blurred background ticker behind the frame */}
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden pointer-events-none"
          style={{ filter: "blur(1.8px)" }}
        >
          <TickerTrack magnified={false} />
        </div>

        {/* Eyewear Container (1024:375 aspect ratio matching hero-frame.png) */}
        <motion.div
          style={{ y: frameY }}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[94vw] max-w-[820px] aspect-[1024/375] mx-auto select-none"
        >
          {/* SVG ClipPath Definitions in objectBoundingBox coordinates (0..1) */}
          <svg className="absolute w-0 h-0" aria-hidden="true">
            <defs>
              {/* Left Lens Opening (matched to front-facing hero-frame.png) */}
              <clipPath id="vistara-left-lens" clipPathUnits="objectBoundingBox">
                <path d="M 0.106 0.340 C 0.115 0.175, 0.185 0.138, 0.265 0.140 C 0.355 0.142, 0.415 0.215, 0.421 0.380 C 0.425 0.620, 0.375 0.905, 0.255 0.907 C 0.145 0.909, 0.100 0.650, 0.106 0.340 Z" />
              </clipPath>
              {/* Right Lens Opening (matched to front-facing hero-frame.png) */}
              <clipPath id="vistara-right-lens" clipPathUnits="objectBoundingBox">
                <path d="M 0.579 0.380 C 0.585 0.215, 0.645 0.142, 0.735 0.140 C 0.815 0.138, 0.885 0.175, 0.894 0.340 C 0.900 0.650, 0.855 0.909, 0.745 0.907 C 0.625 0.905, 0.575 0.620, 0.579 0.380 Z" />
              </clipPath>
            </defs>
          </svg>

          {/* Pedestal Contact Shadow */}
          <div
            aria-hidden="true"
            className="absolute left-[14%] right-[14%] -bottom-[6%] h-[12%] rounded-full bg-[#101C32]/18 blur-xl pointer-events-none"
          />

          {/* Layer 2A: Magnified & Sharp Text clipped strictly to Left Lens */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: "url(#vistara-left-lens)" }}
          >
            {/* Luminous optical glass backing masks out the blurred background ticker */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 42% 35%, rgba(255,255,255,0.96) 0%, rgba(247,242,236,0.97) 65%, rgba(236,229,220,0.98) 100%)",
              }}
            />
            <div className="relative z-10 h-full flex items-center">
              <TickerTrack magnified />
            </div>
          </div>

          {/* Layer 2B: Magnified & Sharp Text clipped strictly to Right Lens */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: "url(#vistara-right-lens)" }}
          >
            {/* Luminous optical glass backing masks out the blurred background ticker */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 42% 35%, rgba(255,255,255,0.96) 0%, rgba(247,242,236,0.97) 65%, rgba(236,229,220,0.98) 100%)",
              }}
            />
            <div className="relative z-10 h-full flex items-center">
              <TickerTrack magnified />
            </div>
          </div>

          {/* Layer 3: Realistic Modern Black Wayfarer/Rectangular Frame & Lens Reflections */}
          {ASSETS.hero.customFrameImage ? (
            <img
              src={ASSETS.hero.customFrameImage}
              alt="Vistara Opticals modern black optical frame"
              className="relative z-10 w-full h-full object-contain pointer-events-none drop-shadow-[0_18px_28px_rgba(16,28,50,0.22)]"
            />
          ) : (
            <svg
              viewBox="0 0 780 310"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Modern black rectangular Wayfarer optical frame"
              className="relative z-10 w-full h-full pointer-events-none drop-shadow-[0_18px_24px_rgba(16,28,50,0.22)]"
            >
              <defs>
                {/* Studio-lit Black Acetate Gradient */}
                <linearGradient id="acetate-frame" x1="0" y1="0" x2="780" y2="310" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1D222B" />
                  <stop offset="35%" stopColor="#0E1117" />
                  <stop offset="65%" stopColor="#1A1F28" />
                  <stop offset="100%" stopColor="#0B0D12" />
                </linearGradient>

                {/* Top Brow Specular Highlight */}
                <linearGradient id="brow-highlight" x1="90" y1="30" x2="690" y2="60" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.25" />
                </linearGradient>

                {/* Brushed Champagne Gold Hinge Accent */}
                <linearGradient id="hinge-metal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E6D5B8" />
                  <stop offset="50%" stopColor="#B89F78" />
                  <stop offset="100%" stopColor="#8C7350" />
                </linearGradient>

                {/* Realistic Diagonal Glass Reflection */}
                <linearGradient id="glass-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
                  <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.10" />
                  <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.0" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
                </linearGradient>
              </defs>

              {/* Subtle receding temple arms behind frame front */}
              <path
                d="M72 62 L185 178 C192 185, 186 196, 175 190 L66 84 Z"
                fill="#141820"
                opacity="0.72"
              />
              <path
                d="M708 62 L595 178 C588 185, 594 196, 605 190 L714 84 Z"
                fill="#141820"
                opacity="0.72"
              />

              {/* Outer Frame Silhouette with Cutout Lens Openings (evenodd) */}
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="
                  M 58 58
                  C 58 40, 88 30, 218 30
                  C 305 30, 342 42, 355 56
                  C 374 49, 406 49, 425 56
                  C 438 42, 475 30, 562 30
                  C 692 30, 722 40, 722 58
                  L 714 95
                  C 708 98, 702 108, 699 132
                  C 693 195, 678 264, 564 266
                  C 456 268, 434 210, 424 134
                  C 418 96, 404 86, 390 86
                  C 376 86, 362 96, 356 134
                  C 346 210, 324 268, 216 266
                  C 102 264, 87 195, 81 132
                  C 78 108, 72 98, 66 95
                  Z

                  M 100 61
                  C 100 45, 129 40, 222 41
                  C 308 42, 339 54, 337 96
                  C 334 174, 316 245, 222 246
                  C 131 248, 101 192, 100 61
                  Z

                  M 443 96
                  C 441 54, 472 42, 558 41
                  C 651 40, 680 45, 680 61
                  C 679 192, 649 248, 558 246
                  C 464 245, 446 174, 443 96
                  Z
                "
                fill="url(#acetate-frame)"
              />

              {/* Subtle Top Brow Specular Rim */}
              <path
                d="M 72 44 C 120 33, 275 33, 338 48 M 442 48 C 505 33, 660 33, 708 44"
                stroke="url(#brow-highlight)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Inner Lens Bevel Highlight */}
              <path
                d="M 100 61 C 100 45, 129 40, 222 41 C 308 42, 339 54, 337 96 C 334 174, 316 245, 222 246 C 131 248, 101 192, 100 61 Z"
                stroke="#FFFFFF"
                strokeOpacity="0.16"
                strokeWidth="1.5"
              />
              <path
                d="M 443 96 C 441 54, 472 42, 558 41 C 651 40, 680 45, 680 61 C 679 192, 649 248, 558 246 C 464 245, 446 174, 443 96 Z"
                stroke="#FFFFFF"
                strokeOpacity="0.16"
                strokeWidth="1.5"
              />

              {/* Diagonal Studio Glass Reflections */}
              <path
                d="M 128 48 L 198 46 L 142 232 L 106 205 Z"
                fill="url(#glass-sheen)"
              />
              <path
                d="M 472 48 L 542 46 L 486 232 L 450 205 Z"
                fill="url(#glass-sheen)"
              />

              {/* Metallic Temple Hinge Pins */}
              <rect x="64" y="64" width="22" height="7" rx="3.5" fill="url(#hinge-metal)" />
              <rect x="694" y="64" width="22" height="7" rx="3.5" fill="url(#hinge-metal)" />
            </svg>
          )}
        </motion.div>
      </div>

      {/* Bottom Center CTA */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="relative z-20"
      >
        <a
          href="#collections"
          className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-sm font-medium shadow-[0_10px_28px_rgba(16,28,50,0.18)] hover:bg-[#192A48] hover:shadow-[0_14px_34px_rgba(16,28,50,0.24)] transition-all duration-300"
        >
          <span>Explore Collections</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </motion.div>
    </section>
  );
}
