"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Eye,
  Feather,
  Layers,
  ShieldCheck,
} from "lucide-react";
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
                  ? "inline-block px-5 sm:px-7 text-[26px] sm:text-[38px] md:text-[46px] font-bold tracking-[-0.02em] text-[#101C32]"
                  : "inline-block px-4 sm:px-6 text-[17px] sm:text-[22px] md:text-[26px] font-semibold tracking-[-0.01em] text-[#101C32]/50"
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

const DIFFERENCE_SLIDES = [
  {
    eyebrow: "THE VISTARA DIFFERENCE",
    headingLead: "Crafted for",
    headingAccent: "Clarity.",
    subtitle:
      "A perfect balance of style, comfort and advanced vision care for your everyday life.",
    features: [
      {
        icon: Feather,
        title: "Lightweight Comfort",
        desc: "Designed for all-day wear without fatigue.",
      },
      {
        icon: ShieldCheck,
        title: "Durable & Reliable",
        desc: "Premium materials built to last longer.",
      },
      {
        icon: Layers,
        title: "Advanced Lens Options",
        desc: "From blue-light protection to progressive lenses.",
      },
      {
        icon: Eye,
        title: "Personalised Fit",
        desc: "Expert fitting for maximum comfort and clarity.",
      },
    ],
  },
  {
    eyebrow: "OPTICAL PRECISION",
    headingLead: "Sculpted for",
    headingAccent: "Poise.",
    subtitle:
      "Hand-finished bio-acetate and chamfered edges balanced to rest effortlessly on any bridge.",
    features: [
      {
        icon: Feather,
        title: "Balanced Weight",
        desc: "14g average frame mass distributed evenly.",
      },
      {
        icon: ShieldCheck,
        title: "5-Barrel Hinges",
        desc: "Custom-riveted stainless hardware for tension.",
      },
      {
        icon: Layers,
        title: "Anti-Reflective Coat",
        desc: "99.4% light transmission with zero harsh glare.",
      },
      {
        icon: Eye,
        title: "Bespoke Alignment",
        desc: "Pupillary & pantoscopic tilt calibrated in-store.",
      },
    ],
  },
  {
    eyebrow: "EVERYDAY PROTECTION",
    headingLead: "Built for",
    headingAccent: "Focus.",
    subtitle:
      "Selective spectral filtering keeps digital eye strain away while preserving true color.",
    features: [
      {
        icon: Feather,
        title: "Ultra-Thin Index",
        desc: "1.67 & 1.74 high-index options for strong Rx.",
      },
      {
        icon: ShieldCheck,
        title: "Smudge & Scratch Guard",
        desc: "Hydrophobic & oleophobic molecular sealing.",
      },
      {
        icon: Layers,
        title: "Targeted Blue-Light",
        desc: "Filters harsh 415nm–455nm screen wavelengths.",
      },
      {
        icon: Eye,
        title: "Full UV400 Shield",
        desc: "Complete UVA and UVB protection outdoors.",
      },
    ],
  },
];

const LENS_SECTIONS = [
  {
    id: "lens-anti-glare",
    step: "01",
    eyebrow: "ANTI-GLARE & BLUE-LIGHT",
    titleLead: "Zero Harsh",
    titleAccent: "Reflections.",
    description:
      "Multi-layer anti-reflective coatings eliminate distracting screen glare while selective blue-light filtering keeps eyes relaxed.",
    highlights: ["99.4% Light Clarity", "415nm Blue-Light Filter"],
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
  },
];

const FRAMES_PER_BLOCK = 75;
const TOTAL_FRAMES = 5 * FRAMES_PER_BLOCK;

function getContinuousFrameUrl(globalIdx: number) {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, globalIdx));
  const block = Math.floor(clamped / FRAMES_PER_BLOCK);
  const local = (clamped % FRAMES_PER_BLOCK) + 1;
  const num = String(local).padStart(3, "0");

  if (block === 0) {
    return `${ASSETS.sequence.prefix}${num}${ASSETS.sequence.extension}`;
  }
  return `${ASSETS.lensSections[block - 1]}${num}.jpg`;
}

// Piecewise progress -> continuous frame index with generous dwell plateaus at every chapter
// so the page pauses comfortably on each lens diagram before moving to the next.
function mapProgressToFrame(p: number): number {
  if (p <= 0.04) return 0; // Hero hold
  if (p < 0.16) return ((p - 0.04) / 0.12) * 74; // Hero -> Difference
  if (p <= 0.24) return 74; // Difference dwell plateau
  if (p < 0.34) return 75 + ((p - 0.24) / 0.10) * 74; // sec1 scrub
  if (p <= 0.42) return 149; // 01 Anti-Glare dwell plateau
  if (p < 0.51) return 150 + ((p - 0.42) / 0.09) * 74; // sec2 scrub
  if (p <= 0.59) return 224; // 02 Progressive dwell plateau
  if (p < 0.68) return 225 + ((p - 0.59) / 0.09) * 74; // sec3 scrub
  if (p <= 0.76) return 299; // 03 High-Index dwell plateau
  if (p < 0.85) return 300 + ((p - 0.76) / 0.09) * 74; // sec4 scrub
  return 374; // 04 UV400 dwell plateau -> Portal Zoom (0.92..1.00)
}

function drawSingleCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  alpha: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;
  let drawW = canvasWidth;
  let drawH = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawW = canvasWidth;
    drawH = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawH) / 2;
  } else {
    drawH = canvasHeight;
    drawW = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawW) / 2;
  }

  ctx.globalAlpha = alpha;
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

function drawBlendedFrames(
  ctx: CanvasRenderingContext2D,
  imgs: (HTMLImageElement | null)[],
  frameFloat: number,
  canvasWidth: number,
  canvasHeight: number
) {
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const nearest = Math.round(frameFloat);
  const distToNearest = Math.abs(frameFloat - nearest);

  // Snap to exact integer frame when resting or very close so edges & labels stay razor-sharp
  if (distToNearest < 0.08) {
    const exactImg = imgs[Math.max(0, Math.min(TOTAL_FRAMES - 1, nearest))];
    if (!exactImg || !exactImg.complete || exactImg.naturalWidth === 0) return false;
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    drawSingleCover(ctx, exactImg, canvasWidth, canvasHeight, 1);
    return true;
  }

  const baseIdx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.floor(frameFloat)));
  const nextIdx = Math.min(TOTAL_FRAMES - 1, baseIdx + 1);
  const frac = frameFloat - baseIdx;

  const baseImg = imgs[baseIdx];
  if (!baseImg || !baseImg.complete || baseImg.naturalWidth === 0) return false;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  drawSingleCover(ctx, baseImg, canvasWidth, canvasHeight, 1);

  if (frac > 0.01 && nextIdx !== baseIdx) {
    const nextImg = imgs[nextIdx];
    if (nextImg && nextImg.complete && nextImg.naturalWidth > 0) {
      drawSingleCover(ctx, nextImg, canvasWidth, canvasHeight, frac);
    }
  }

  ctx.globalAlpha = 1;
  return true;
}

export function HeroToDifferenceStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnFloatRef = useRef(-1);

  const shouldReduceMotion = useReducedMotion();
  const [lensIdx, setLensIdx] = useState(0);
  const [phase, setPhase] = useState<"hero" | "difference" | "lens">("hero");

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // Hero UI fades out cleanly (0.00 -> 0.08)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.03, 0.09], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.09], [0, -24]);
  const heroEyewearScale = useTransform(scrollYProgress, [0, 0.09], [1, 1.03]);

  // Difference UI is visible during its plateau (0.14 -> 0.27)
  const diffOpacity = useTransform(
    scrollYProgress,
    [0.12, 0.16, 0.24, 0.28],
    [0, 1, 1, 0]
  );
  const diffY = useTransform(
    scrollYProgress,
    [0.12, 0.16, 0.24, 0.28],
    [18, 0, 0, -18]
  );
  const diffBackdropOpacity = useTransform(
    scrollYProgress,
    [0.11, 0.16, 0.24, 0.28],
    [0, 1, 1, 0]
  );

  // Lens Technology left card appears from 0.29 -> 0.92, then fades out for the Portal Zoom
  const lensCardOpacity = useTransform(
    scrollYProgress,
    [0.28, 0.33, 0.90, 0.94],
    [0, 1, 1, 0]
  );
  const lensBackdropOpacity = useTransform(
    scrollYProgress,
    [0.27, 0.33, 0.90, 0.94],
    [0, 1, 1, 0]
  );

  // "Through-the-Lens" Portal Zoom after UV400 dwell plateau (0.92 -> 1.00)
  const portalScale = useTransform(scrollYProgress, [0.92, 1], [1, 1.38]);
  const portalVeilOpacity = useTransform(scrollYProgress, [0.93, 0.99], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.10) {
      setPhase("hero");
    } else if (latest < 0.28) {
      setPhase("difference");
    } else {
      setPhase("lens");
      if (latest < 0.43) {
        setLensIdx(0);
      } else if (latest < 0.60) {
        setLensIdx(1);
      } else if (latest < 0.77) {
        setLensIdx(2);
      } else {
        setLensIdx(3);
      }
    }

    targetFrameRef.current = mapProgressToFrame(latest);
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imgs = imagesRef.current;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      lastDrawnFloatRef.current = -1;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const loadFrame = (idx: number) => {
      if (imgs[idx]) return;
      const img = new window.Image();
      img.src = getContinuousFrameUrl(idx);
      img.onload = () => {
        img.decode?.().catch(() => {});
        imgs[idx] = img;
        if (idx === 0 && lastDrawnFloatRef.current === -1) {
          drawBlendedFrames(ctx, imgs, 0, canvas.width, canvas.height);
          lastDrawnFloatRef.current = 0;
        }
      };
    };

    // Load Hero->Difference frames immediately, then preload lens sections progressively
    for (let i = 0; i < 75; i++) {
      loadFrame(i);
    }
    const timer = setTimeout(() => {
      for (let i = 75; i < TOTAL_FRAMES; i++) {
        loadFrame(i);
      }
    }, 300);

    if (shouldReduceMotion) {
      return () => {
        clearTimeout(timer);
        window.removeEventListener("resize", resizeCanvas);
      };
    }

    let rafId = 0;
    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.008) {
        currentFrameRef.current += diff * 0.28;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      if (Math.abs(currentFrameRef.current - lastDrawnFloatRef.current) > 0.004) {
        const drew = drawBlendedFrames(
          ctx,
          imgs,
          currentFrameRef.current,
          canvas.width,
          canvas.height
        );
        if (drew) {
          lastDrawnFloatRef.current = currentFrameRef.current;
        }
      }

      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [shouldReduceMotion]);

  const activeSlide = DIFFERENCE_SLIDES[0];
  const activeLens = LENS_SECTIONS[lensIdx];

  return (
    <div
      ref={stageRef}
      id="home"
      className="relative z-10 h-[1000vh] bg-[#FAF7F4]"
    >
      {/* Navigation Anchors */}
      <div
        id="difference"
        className="absolute top-[23%] left-0 pointer-events-none"
        aria-hidden="true"
      />
      <div
        id="lens-technology"
        className="absolute top-[28%] left-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Single Continuous Sticky 100vh Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#FAF7F4]">
        {/* Zoomable Canvas Wrapper for "Through-the-Lens" Portal Exit */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { scale: portalScale, transformOrigin: "68% 52%" }
          }
          className="absolute inset-0 will-change-transform pointer-events-none"
        >
          {/* Fallback Frame 001 underneath canvas */}
          <img
            src={getContinuousFrameUrl(0)}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />

          {/* Sub-frame Alpha-Blended 375-frame Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          />
        </motion.div>

        {/* Warm Cream Luminous Bloom for Portal Crossfade into Collections (#FCF1EB / #FEF3EF) */}
        <motion.div
          style={shouldReduceMotion ? { opacity: 0 } : { opacity: portalVeilOpacity }}
          aria-hidden="true"
          className="absolute inset-0 z-15 bg-[radial-gradient(circle_at_68%_52%,rgba(254,243,239,0.96)_0%,#FCF1EB_68%)] pointer-events-none"
        />

        {/* Top subtle cream gradient for navbar legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#FAF7F4]/85 via-[#FAF7F4]/30 to-transparent pointer-events-none z-10"
        />

        {/* 1. HERO OVERLAY (Locked to Frame 001) */}
        <div
          className={`absolute inset-0 z-20 pt-24 sm:pt-28 pb-10 sm:pb-14 flex flex-col items-center justify-between ${
            phase === "hero" ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: heroOpacity, y: heroY }}
            className="max-w-3xl mx-auto px-5 text-center mt-1 sm:mt-3"
          >
            <h1 className="text-4xl sm:text-6xl md:text-[72px] leading-[1.05] tracking-[-0.03em] text-[#101C32]">
              <span className="font-light">See</span>{" "}
              <span className="font-bold">Beyond</span>
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#4E5663] max-w-xl mx-auto leading-relaxed font-normal">
              Experience a clearer, sharper and wider world with the right eyewear.
            </p>
          </motion.div>

          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { opacity: heroOpacity, y: heroY, scale: heroEyewearScale }
            }
            className="relative w-full my-auto flex items-center justify-center pointer-events-none"
          >
            <div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden"
              style={{ filter: "blur(1.6px)" }}
            >
              <TickerTrack magnified={false} />
            </div>

            <div className="relative w-[88vw] max-w-[740px] aspect-[1024/375] mx-auto select-none">
              <svg className="absolute w-0 h-0" aria-hidden="true">
                <defs>
                  <clipPath id="hero-seq-left-lens" clipPathUnits="objectBoundingBox">
                    <path d="M 0.106 0.340 C 0.115 0.175, 0.185 0.138, 0.265 0.140 C 0.355 0.142, 0.415 0.215, 0.421 0.380 C 0.425 0.620, 0.375 0.905, 0.255 0.907 C 0.145 0.909, 0.100 0.650, 0.106 0.340 Z" />
                  </clipPath>
                  <clipPath id="hero-seq-right-lens" clipPathUnits="objectBoundingBox">
                    <path d="M 0.579 0.380 C 0.585 0.215, 0.645 0.142, 0.735 0.140 C 0.815 0.138, 0.885 0.175, 0.894 0.340 C 0.900 0.650, 0.855 0.909, 0.745 0.907 C 0.625 0.905, 0.575 0.620, 0.579 0.380 Z" />
                  </clipPath>
                </defs>
              </svg>

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: "url(#hero-seq-left-lens)" }}
              >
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

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: "url(#hero-seq-right-lens)" }}
              >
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

              <img
                src={ASSETS.hero.customFrameImage ?? "/assets/products/hero-frame.png"}
                alt="Vistara Opticals signature eyewear frame"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(16,28,50,0.24)]"
              />
            </div>
          </motion.div>

          <motion.div style={shouldReduceMotion ? undefined : { opacity: heroOpacity }}>
            <a
              href="#collections"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-sm font-medium shadow-[0_10px_28px_rgba(16,28,50,0.18)] hover:bg-[#192A48] hover:shadow-[0_14px_34px_rgba(16,28,50,0.24)] transition-all duration-300"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>

        {/* 2. VISTARA DIFFERENCE BACKDROP & OVERLAY (Locked to Frame 74) */}
        <motion.div
          style={shouldReduceMotion ? { opacity: 0 } : { opacity: diffBackdropOpacity }}
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-transparent via-[#FAF7F4]/55 to-[#FAF7F4]/92 pointer-events-none"
        />

        <motion.div
          style={shouldReduceMotion ? { opacity: 0 } : { opacity: diffOpacity, y: diffY }}
          className={`absolute inset-0 z-20 flex items-center px-5 sm:px-8 lg:px-12 pt-16 ${
            phase === "difference" ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end lg:items-center">
            <div className="lg:col-span-5 hidden lg:block min-h-[440px]" />

            <div className="lg:col-span-7 lg:pl-6 lg:pr-10 bg-[#FAF7F4]/85 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 sm:p-8 lg:p-0 rounded-3xl">
              <motion.div
                key={activeSlide.eyebrow}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs uppercase tracking-[0.22em] text-[#4E5663] font-medium">
                    {activeSlide.eyebrow}
                  </span>
                  <span className="w-12 h-[1px] bg-[#101C32]/25" />
                </div>

                <h2 className="mt-3 text-3xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-[-0.02em] text-[#101C32]">
                  <span className="font-bold">{activeSlide.headingLead}</span>{" "}
                  <span className="font-serif italic font-normal underline decoration-[#101C32]/20 underline-offset-8">
                    {activeSlide.headingAccent}
                  </span>
                </h2>

                <p className="mt-4 text-sm sm:text-base text-[#4E5663] leading-relaxed max-w-lg">
                  {activeSlide.subtitle}
                </p>

                <div className="mt-7 sm:mt-9 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 sm:gap-y-7">
                  {activeSlide.features.map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#F3EFEB] border border-[#101C32]/8 flex items-center justify-center text-[#101C32] shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={1.6} />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-[#101C32]">
                          {title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#4E5663] leading-relaxed">
                          {desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 sm:mt-10">
                  <a
                    href="#showcase"
                    className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-sm font-medium shadow-[0_10px_28px_rgba(16,28,50,0.14)] hover:bg-[#192A48] transition-all duration-300"
                  >
                    <span>Explore Our Frames</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* 3. LENS TECHNOLOGY SECTIONS (01..04) BACKDROP & OVERLAY (Frames 75..374) */}
        <motion.div
          style={shouldReduceMotion ? { opacity: 0 } : { opacity: lensBackdropOpacity }}
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-[#FAF7F4]/95 via-[#FAF7F4]/78 to-transparent pointer-events-none z-10"
        />

        <motion.div
          style={shouldReduceMotion ? { opacity: 0 } : { opacity: lensCardOpacity }}
          className={`absolute inset-0 z-20 flex items-end lg:items-center px-5 sm:px-8 lg:px-12 pb-8 lg:pb-0 ${
            phase === "lens" ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="w-full lg:max-w-[360px] xl:max-w-[390px] bg-[#FAF7F4]/90 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none p-5 sm:p-7 lg:p-0 rounded-3xl border border-[#101C32]/8 lg:border-none shadow-lg lg:shadow-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLens.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#4E5663]">
                    <span className="uppercase truncate">
                      {activeLens.eyebrow}
                    </span>
                    <span className="w-10 h-[1px] bg-[#101C32]/25 shrink-0" />
                  </div>

                  <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[40px] leading-[1.1] tracking-[-0.02em] text-[#101C32]">
                    <span className="font-bold">{activeLens.titleLead}</span>{" "}
                    <span className="font-serif italic font-normal">
                      {activeLens.titleAccent}
                    </span>
                  </h2>

                  <p className="mt-3 text-xs sm:text-sm text-[#4E5663] leading-relaxed">
                    {activeLens.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeLens.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#F3EFEB] border border-[#101C32]/10 text-[11px] font-medium text-[#101C32]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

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
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === lensIdx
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
        </motion.div>
      </div>
    </div>
  );
}
