"use client";

import React, { useRef } from "react";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Glasses, Sun, User, Sparkles } from "lucide-react";
import { ASSETS } from "@/config/assets";
import { FrameCategory } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

interface CollectionCardItem {
  id: string;
  title: string;
  subtitle: string;
  category: FrameCategory | "All";
  image: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  parallaxStart: number;
}

const COLLECTION_CARDS: CollectionCardItem[] = [
  {
    id: "optical-frames",
    title: "Optical Frames",
    subtitle: "Everyday comfort with timeless designs.",
    category: "Premium",
    image: ASSETS.collections.premium,
    icon: Glasses,
    parallaxStart: 40,
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    subtitle: "Style, protection and all-day clarity.",
    category: "Sunglasses",
    image: ASSETS.collections.sunglasses,
    icon: Sun,
    parallaxStart: 85,
  },
  {
    id: "mens-eyewear",
    title: "Men's Eyewear",
    subtitle: "Bold, versatile and refined for every look.",
    category: "Men's",
    image: ASSETS.collections.mens,
    icon: User,
    parallaxStart: 130,
  },
  {
    id: "womens-eyewear",
    title: "Women's Eyewear",
    subtitle: "Elegant, stylish and comfort-first frames.",
    category: "Women's",
    image: ASSETS.collections.womens,
    icon: Sparkles,
    parallaxStart: 175,
  },
];

function CollectionCard({
  col,
  scrollYProgress,
  shouldReduceMotion,
  onSelect,
}: {
  col: CollectionCardItem;
  scrollYProgress: MotionValue<number>;
  shouldReduceMotion: boolean | null;
  onSelect: (category: FrameCategory | "All") => void;
}) {
  const Icon = col.icon;
  // Glides smoothly into level alignment as section pins (0.0 -> 0.72), then briefly holds (0.72 -> 1.0)
  const cardY = useTransform(
    scrollYProgress,
    [0, 0.72, 1],
    shouldReduceMotion ? [0, 0, 0] : [col.parallaxStart, 0, 0]
  );

  return (
    <motion.button
      type="button"
      style={{ y: cardY }}
      onClick={() => onSelect(col.category)}
      className="group text-left rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-sm overflow-hidden border border-[#101C32]/6 shadow-[0_10px_28px_rgba(16,28,50,0.06)] hover:shadow-[0_20px_46px_rgba(16,28,50,0.12)] lg:hover:-translate-y-1 transition-shadow duration-300 cursor-pointer flex flex-col max-lg:!transform-none"
    >
      <div className="relative aspect-[16/10] sm:aspect-[16/9.5] w-full overflow-hidden bg-[#F3EFEB]">
        <img
          src={col.image}
          alt={col.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <Icon
            className="w-4 h-4 text-[#101C32]/75 mb-1.5 sm:mb-2"
            strokeWidth={1.6}
          />
          <h3 className="text-sm sm:text-lg font-semibold text-[#101C32] tracking-tight">
            {col.title}
          </h3>
        </div>

        <div className="mt-1.5 flex items-end justify-between gap-2">
          <p className="text-[11px] sm:text-xs text-[#4E5663] leading-snug">
            {col.subtitle}
          </p>
          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F3EFEB] flex items-center justify-center text-[#101C32] shrink-0 group-hover:bg-[#101C32] group-hover:text-[#FAF7F4] transition-colors duration-300">
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function Collections() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { setSelectedCategory } = useStore();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const bgScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [1, 1, 1] : [1.06, 1.01, 1]
  );

  const handleSelectCollection = (category: FrameCategory | "All") => {
    setSelectedCategory(category);
    const el = document.getElementById("showcase");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="relative z-20 lg:h-[128vh] bg-[#FCF1EB]"
    >
      {/* Sticky 100vh Viewport Stage on Desktop so Collections pauses cleanly on screen */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden flex items-center py-10 sm:py-14 lg:py-0 px-5 sm:px-8 lg:px-12">
        {/* Parallax Background Studio Image */}
        <motion.div
          style={{ scale: bgScale }}
          className="absolute inset-0 z-0 pointer-events-none will-change-transform"
        >
          <img
            src={ASSETS.backgrounds.collectionsBg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-95"
          />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto w-full pt-2 lg:pt-10">
          {/* Compact Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
            <div className="inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-[#4E5663] font-medium">
              <span className="w-10 sm:w-14 h-[1px] bg-[#101C32]/25" />
              <span>Explore Our Collections</span>
              <span className="w-10 sm:w-14 h-[1px] bg-[#101C32]/25" />
            </div>

            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#101C32]">
              <span className="font-serif font-semibold">Eyewear for</span>{" "}
              <span className="font-serif italic font-normal text-[#34622B]">
                Every Style.
              </span>
            </h2>

            <p className="mt-2.5 text-xs sm:text-sm text-[#4E5663] leading-relaxed">
              From timeless classics to modern trends, discover frames that
              match your personality, lifestyle and vision needs.
            </p>
          </div>

          {/* 4 Collection Cards: clean 2x2 grid on mobile, 4-col on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {COLLECTION_CARDS.map((col) => (
              <CollectionCard
                key={col.id}
                col={col}
                scrollYProgress={scrollYProgress}
                shouldReduceMotion={shouldReduceMotion}
                onSelect={handleSelectCollection}
              />
            ))}
          </div>

          {/* Compact Bottom Centered CTA */}
          <div className="mt-7 sm:mt-9 text-center">
            <button
              type="button"
              onClick={() => handleSelectCollection("All")}
              className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#101C32] text-[#FAF7F4] text-xs sm:text-sm font-medium shadow-[0_10px_24px_rgba(16,28,50,0.16)] hover:bg-[#192A48] transition-all duration-300 cursor-pointer"
            >
              <span>View All Collections</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
