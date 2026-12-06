"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ASSETS } from "@/config/assets";

interface LensSectionConfig {
  id: string;
  step: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  highlights: string[];
  prefix: string;
}

const LENS_SECTIONS: LensSectionConfig[] = [
  {
    id: "lens-anti-glare",
    step: "01",
    eyebrow: "ANTI-GLARE & BLUE-LIGHT",
    titleLead: "Zero Harsh",
    titleAccent: "Reflections.",
    description:
      "Multi-layer anti-reflective coatings eliminate distracting screen glare while selective blue-light filtering keeps eyes relaxed.",
    highlights: ["99.4% Light Clarity", "415nm Blue-Light Filter"],
    prefix: ASSETS.lensSections[0],
  },
  {
    id: "lens-progressive",
    step: "02",
    eyebrow: "PROGRESSIVE OPTICS",
    titleLead: "Focus at",
    titleAccent: "Every Distance.",
    description:
      "Digitally surfaced corridors transition seamlessly from distant horizons to your laptop screen and close-up reading.",
    highlights: ["Far Distance", "Screen Zone", "Near Reading"],
    prefix: ASSETS.lensSections[1],
  },
  {
    id: "lens-high-index",
    step: "03",
    eyebrow: "HIGH-INDEX ENGINEERING",
    titleLead: "Thinner, Lighter,",
    titleAccent: "Effortless.",
    description:
      "Advanced 1.67 and 1.74 high-index materials cut edge thickness and weight dramatically compared to standard lenses.",
    highlights: ["Up to 40% Thinner", "Featherweight Balance"],
    prefix: ASSETS.lensSections[2],
  },
  {
    id: "lens-uv-protection",
    step: "04",
    eyebrow: "UV400 OUTDOOR SHIELD",
    titleLead: "True Color in",
    titleAccent: "Bright Sun.",
    description:
      "Full-spectrum UVA and UVB filtration shields your eyes outdoors while preserving crisp contrast and natural color.",
    highlights: ["100% UVA & UVB Block", "True-Color Contrast"],
    prefix: ASSETS.lensSections[3],
  },
];

const FRAMES_PER_SECTION = 75;
const TOTAL_FRAMES = LENS_SECTIONS.length * FRAMES_PER_SECTION; // 300 frames

function getGlobalFrameUrl(globalIdx: number) {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, globalIdx));
  const secIdx = Math.floor(clamped / FRAMES_PER_SECTION);
  const localIdx = (clamped % FRAMES_PER_SECTION) + 1;
  const num = String(localIdx).padStart(3, "0");
  return `${LENS_SECTIONS[secIdx].prefix}${num}.jpg`;
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = w / h;
  let drawW = w;
  let drawH = h;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawW = w;
    drawH = w / imgRatio;
    offsetY = (h - drawH) / 2;
  } else {
    drawH = h;
    drawW = h * imgRatio;
    offsetX = (w - drawW) / 2;
  }

  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export function LensTechSections() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const preloadedRef = useRef(false);

  const shouldReduceMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const globalFrame = clamped * (TOTAL_FRAMES - 1);
    targetFrameRef.current = globalFrame;

    const sec = Math.min(
      LENS_SECTIONS.length - 1,
      Math.floor(clamped * LENS_SECTIONS.length)
    );
    setActiveIdx(sec);
  });

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imgs = imagesRef.current;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      lastDrawnRef.current = -1;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const loadFrame = (idx: number) => {
      if (imgs[idx]) return;
      const img = new window.Image();
      img.src = getGlobalFrameUrl(idx);
      img.onload = () => {
        imgs[idx] = img;
        if (idx === 0 && lastDrawnRef.current === -1) {
          drawCover(ctx, img, canvas.width, canvas.height);
          lastDrawnRef.current = 0;
        }
      };
    };

    // Load key boundary frames first
    loadFrame(0);
    loadFrame(74);
    loadFrame(75);
    loadFrame(150);
    loadFrame(225);
    loadFrame(TOTAL_FRAMES - 1);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !preloadedRef.current) {
          preloadedRef.current = true;
          for (let i = 0; i < TOTAL_FRAMES; i++) {
            loadFrame(i);
          }
          observer.disconnect();
        }
      },
      { rootMargin: "1200px 0px" }
    );
    observer.observe(stage);

    if (shouldReduceMotion) {
      return () => {
        observer.disconnect();
        window.removeEventListener("resize", resizeCanvas);
      };
    }

    let rafId = 0;
    const tick = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.02) {
        currentFrameRef.current += diff * 0.32;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      const idx = Math.max(
        0,
        Math.min(TOTAL_FRAMES - 1, Math.round(currentFrameRef.current))
      );

      if (idx !== lastDrawnRef.current) {
        const img = imgs[idx];
        if (img && img.complete && img.naturalWidth > 0) {
          drawCover(ctx, img, canvas.width, canvas.height);
          lastDrawnRef.current = idx;
        }
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [shouldReduceMotion]);

  const activeSection = LENS_SECTIONS[activeIdx];

  return (
    <div
      ref={stageRef}
      id="lens-technology"
      className="relative h-[520vh] bg-[#FAF7F4]"
    >
      {/* Unified Sticky 100vh Stage: Zero Hard Cuts, Zero Overlapping Cards */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#FAF7F4] flex flex-col lg:block">
        {/* Mobile/Tablet: Clean 16:9 Canvas Top Half */}
        <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:absolute lg:inset-0 shrink-0 bg-[#FAF7F4]">
          <img
            src={getGlobalFrameUrl(0)}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          />
          {/* Desktop-only left-side readability wash (kept under 38% width so lens stays 100% clear) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-[#FAF7F4]/95 via-[#FAF7F4]/78 to-transparent pointer-events-none z-10"
          />
        </div>

        {/* Editorial Card: Safely confined to left 34% on desktop, stacked cleanly below on mobile */}
        <div className="relative z-20 flex-1 lg:h-full max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 flex items-center">
          <div className="w-full lg:max-w-[360px] xl:max-w-[390px] py-4 lg:py-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#4E5663]">
                  <span className="text-[#101C32] font-semibold">
                    {activeSection.step}
                  </span>
                  <span className="w-7 h-[1px] bg-[#101C32]/30" />
                  <span>04</span>
                  <span className="ml-1 uppercase truncate">
                    {activeSection.eyebrow}
                  </span>
                </div>

                <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[40px] leading-[1.1] tracking-[-0.02em] text-[#101C32]">
                  <span className="font-bold">{activeSection.titleLead}</span>{" "}
                  <span className="font-serif italic font-normal">
                    {activeSection.titleAccent}
                  </span>
                </h2>

                <p className="mt-3 text-xs sm:text-sm text-[#4E5663] leading-relaxed">
                  {activeSection.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeSection.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#F3EFEB] border border-[#101C32]/10 text-[11px] font-medium text-[#101C32]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Chapter Progress Dots + CTA */}
                <div className="mt-6 flex items-center justify-between gap-4">
                  <a
                    href="#showcase"
                    className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-xs font-medium hover:bg-[#192A48] transition-colors"
                  >
                    <span>Explore Frames</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>

                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {LENS_SECTIONS.map((s, i) => (
                      <span
                        key={s.id}
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIdx
                          ? "w-6 bg-[#101C32]"
                          : "w-1.5 bg-[#101C32]/25"
                          }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
