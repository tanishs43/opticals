"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EYEWEAR_PRODUCTS, FrameCategory } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const CATEGORIES: (FrameCategory | "All")[] = [
  "All",
  "Men's",
  "Women's",
  "Sunglasses",
  "Premium",
];

export function EyewearShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const { selectedCategory, setSelectedCategory, setActiveProduct } = useStore();

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "All") return EYEWEAR_PRODUCTS;
    return EYEWEAR_PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="showcase"
      className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#F3EFEB]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#4E5663] font-medium">
              Eyewear Showcase
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-light tracking-[-0.02em] text-[#101C32]">
              Signature <span className="font-semibold">Optical Frames</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter eyewear by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#101C32] text-[#FAF7F4] shadow-sm"
                      : "bg-[#FAF7F4] text-[#4E5663] hover:text-[#101C32] border border-[#101C32]/10"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProducts.map((product, idx) => (
            <motion.article
              key={product.id}
              layout
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-3xl bg-[#FAF7F4] border border-[#101C32]/7 overflow-hidden shadow-[0_6px_26px_rgba(16,28,50,0.03)] hover:shadow-[0_18px_40px_rgba(16,28,50,0.08)] transition-all duration-400 flex flex-col"
            >
              {/* Consistent Product Image Container */}
              <div className="relative aspect-[16/10] w-full bg-[#EFEAE2]/65 overflow-hidden flex items-center justify-center p-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-5 text-[11px] uppercase tracking-[0.14em] text-[#4E5663] font-medium">
                  {product.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#101C32] tracking-tight">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#4E5663] mt-0.5">
                      {product.frameStyle}
                    </p>
                  </div>
                  <span className="text-base font-semibold text-[#101C32]">
                    {product.priceFormatted}
                  </span>
                </div>

                <div className="mt-6 pt-4 border-t border-[#101C32]/8 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full border border-[#101C32]/20"
                      style={{ backgroundColor: product.colorHex }}
                    />
                    <span className="text-xs text-[#4E5663]">
                      {product.colorName}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C32] hover:gap-2.5 transition-all cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
