"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ASSETS } from "@/config/assets";
import { EYE_CARE_PILLARS } from "@/data/catalog";

export function EyeCare() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="eyecare"
      className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#FAF7F4]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Editorial Lens Visual */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl overflow-hidden bg-[#F3EFEB] border border-[#101C32]/8 shadow-[0_16px_44px_rgba(16,28,50,0.06)] aspect-[4/3] lg:aspect-[4/4.6]">
            <img
              src={ASSETS.banners.eyeCare}
              alt="Precision optical lens engineering"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#FAF7F4]/90 backdrop-blur-md border border-[#101C32]/8">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#4E5663]">
                Optical Engineering
              </p>
              <p className="text-sm font-medium text-[#101C32] mt-0.5">
                Every lens is individually surfaced for edge-to-edge clarity.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Typography & 4 Eye Care Pillars */}
        <div className="lg:col-span-7">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#4E5663] font-medium">
              Lenses &amp; Eye Care
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-light tracking-[-0.02em] text-[#101C32]">
              Clarity Engineered for{" "}
              <span className="font-semibold">Everyday Life</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4E5663] leading-relaxed max-w-2xl">
              Great frames deserve uncompromising optics. From custom
              prescription surfacing to targeted blue-light protection, our
              lenses are built for effortless focus from dawn to dusk.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {EYE_CARE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-[#F3EFEB] border border-[#101C32]/6"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-semibold text-[#101C32] tracking-tight">
                    {pillar.metric}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-[#4E5663]">
                    {pillar.metricLabel}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-[#101C32]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4E5663] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
