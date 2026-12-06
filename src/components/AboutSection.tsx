"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, BadgeCheck, Eye, Glasses } from "lucide-react";
import { ASSETS } from "@/config/assets";

const ABOUT_PILLARS = [
  {
    icon: Eye,
    label: "Expert",
    sublabel: "Eye Care",
  },
  {
    icon: BadgeCheck,
    label: "Genuine",
    sublabel: "Lenses",
  },
  {
    icon: Glasses,
    label: "Curated",
    sublabel: "Eyewear",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0%", "0%"] : ["-5%", "5%"]
  );
  const bgScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [1, 1, 1] : [1.06, 1.01, 1.05]
  );
  const leftY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [36, 0, -28]
  );
  const mainPhotoY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [48, 0, -32]
  );
  const phoropterY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [75, 0, -52]
  );
  const fittingY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [95, 0, -68]
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden bg-[#FAF7F4]"
    >
      {/* Parallax Studio Background with Botanical Leaves & Soft Curves */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none will-change-transform"
      >
        <img
          src={ASSETS.backgrounds.collectionsBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-90"
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column: Editorial Story & 3 Feature Tiles */}
        <motion.div
          style={{ y: leftY }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 will-change-transform"
        >
          <div className="inline-flex items-center gap-4 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#4E5663] font-medium">
            <span>About Vistara Opticals</span>
            <span className="w-12 h-[1px] bg-[#101C32]/30" />
          </div>

          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-[-0.02em] text-[#101C32]">
            <span className="font-serif font-semibold block">
              Clearer Vision,
            </span>
            <span className="font-serif italic font-normal text-[#34622B] block mt-1">
              A Better You.
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#4E5663] leading-relaxed max-w-md">
            At Vistara Opticals, we&apos;re more than just an eyewear store. We
            combine expert eye care, high-quality lenses and curated frame
            collections to help you see, look and feel your best every day.
          </p>

          {/* 3 Compact Feature Badges with Staggered Hover Lift */}
          <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
            {ABOUT_PILLARS.map(({ icon: Icon, label, sublabel }, idx) => (
              <motion.div
                key={label}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#F3EFEB] border border-[#101C32]/8 flex items-center justify-center text-[#34622B] shadow-[0_6px_18px_rgba(16,28,50,0.04)] group-hover:shadow-[0_12px_26px_rgba(16,28,50,0.09)] group-hover:bg-white transition-all duration-300">
                  <Icon className="w-6 h-6" strokeWidth={1.6} />
                </div>
                <p className="mt-2.5 text-xs sm:text-sm font-semibold text-[#101C32] leading-tight">
                  {label}
                  <span className="block font-medium text-[#4E5663]">
                    {sublabel}
                  </span>
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-9">
            <a
              href="#showroom"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-sm font-medium shadow-[0_12px_28px_rgba(16,28,50,0.16)] hover:bg-[#192A48] hover:shadow-[0_16px_36px_rgba(16,28,50,0.22)] transition-all duration-300"
            >
              <span>Our Story</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Layered Parallax Showroom Collage + 2 Floating Inset Photos */}
        <div className="lg:col-span-7 relative pb-4 sm:pb-16">
          {/* Main Organic Rounded Showroom Frame */}
          <motion.div
            style={{ y: mainPhotoY }}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl sm:rounded-tl-[4rem] sm:rounded-tr-[2.5rem] sm:rounded-bl-[2.5rem] sm:rounded-br-[4rem] border-4 border-[#FAF7F4] shadow-[0_20px_50px_rgba(16,28,50,0.12)] bg-[#F3EFEB] max-lg:!transform-none group"
          >
            <img
              src={ASSETS.showroom.aboutMain}
              alt="Vistara Opticals flagship showroom interior"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>

          {/* Two Overlapping Inset Photos with Independent Parallax Depth */}
          <div className="relative sm:absolute sm:right-4 sm:bottom-0 -mt-8 sm:mt-0 px-3 sm:px-0 flex items-end justify-end gap-3 sm:gap-4 z-20">
            <motion.div
              style={{ y: phoropterY }}
              whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="w-32 sm:w-48 aspect-[4/3] rounded-2xl sm:rounded-[1.5rem] overflow-hidden border-4 border-[#FAF7F4] shadow-[0_14px_34px_rgba(16,28,50,0.16)] bg-[#F3EFEB] max-lg:!transform-none"
            >
              <img
                src={ASSETS.showroom.aboutPhoropter}
                alt="Precision optometry eye exam instrument"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              style={{ y: fittingY }}
              whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="w-40 sm:w-56 aspect-[16/10] rounded-2xl sm:rounded-[1.5rem] overflow-hidden border-4 border-[#FAF7F4] shadow-[0_14px_34px_rgba(16,28,50,0.16)] bg-[#F3EFEB] max-lg:!transform-none"
            >
              <img
                src={ASSETS.showroom.aboutFitting}
                alt="Handcrafted emerald eyewear fitting"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
