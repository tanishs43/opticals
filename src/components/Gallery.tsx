"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, Expand } from "lucide-react";

export interface GalleryItem {
  id: string;
  title: string;
  category: "Showroom" | "Frames" | "Lookbook" | "Eye Care";
  imageUrl: string;
  createdAt: string;
}

const GALLERY_CATEGORIES = ["All", "Showroom", "Frames", "Lookbook", "Eye Care"] as const;

export function Gallery() {
  const shouldReduceMotion = useReducedMotion();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [filter, setFilter] = useState<(typeof GALLERY_CATEGORIES)[number]>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.items)) {
          setItems(data.items);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const visibleItems = useMemo(() => {
    if (filter === "All") return items;
    return items.filter((item) => item.category === filter);
  }, [items, filter]);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#FAF7F4]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#4E5663] font-medium">
              Visual Journal
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-light tracking-[-0.02em] text-[#101C32]">
              The Vistara <span className="font-semibold">Gallery</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#101C32] text-[#FAF7F4]"
                      : "bg-[#F3EFEB] text-[#4E5663] hover:text-[#101C32] border border-[#101C32]/8"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group relative text-left rounded-3xl overflow-hidden bg-[#F3EFEB] border border-[#101C32]/8 shadow-[0_8px_28px_rgba(16,28,50,0.03)] hover:shadow-[0_18px_40px_rgba(16,28,50,0.09)] transition-all duration-400 cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFEAE2]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-105"
                />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#FAF7F4]/85 backdrop-blur-sm flex items-center justify-center text-[#101C32] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="p-5">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#4E5663]">
                  {item.category}
                </span>
                <h3 className="mt-1 text-base font-semibold text-[#101C32] truncate">
                  {item.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#101C32]/45 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl bg-[#FAF7F4] border border-[#101C32]/10 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FAF7F4]/90 text-[#101C32] flex items-center justify-center shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="bg-[#F3EFEB] max-h-[70vh] flex items-center justify-center overflow-hidden">
                <img
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  className="w-full h-full max-h-[70vh] object-contain"
                />
              </div>
              <div className="p-5 sm:p-6 flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#4E5663]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="text-lg font-semibold text-[#101C32]">
                    {lightboxItem.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
