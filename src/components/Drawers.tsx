"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Search, Minus, Plus, Trash2, Check, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { EYEWEAR_PRODUCTS } from "@/data/catalog";

const LENS_OPTIONS = [
  "Clear Anti-Reflective",
  "Blue-Light Protection (+$35)",
  "High-Index Prescription (+$65)",
];

export function Drawers() {
  const {
    bag,
    subtotal,
    isBagOpen,
    setIsBagOpen,
    updateQuantity,
    removeFromBag,
    clearBag,
    isSearchOpen,
    setIsSearchOpen,
    activeProduct,
    setActiveProduct,
    addToBag,
  } = useStore();

  const [query, setQuery] = useState("");
  const [selectedLens, setSelectedLens] = useState(LENS_OPTIONS[0]);
  const [checkoutDone, setCheckoutDone] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EYEWEAR_PRODUCTS;
    return EYEWEAR_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.frameStyle.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#101C32]/30 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#FAF7F4] border border-[#101C32]/12 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[#101C32]/10">
                <Search className="w-5 h-5 text-[#4E5663]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search frames, styles, materials (e.g., Wayfarer, Titanium)..."
                  className="w-full bg-transparent text-[#101C32] placeholder:text-[#4E5663]/60 text-sm sm:text-base focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 rounded-full hover:bg-[#101C32]/6 text-[#4E5663] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto p-4 divide-y divide-[#101C32]/6">
                {filteredProducts.length === 0 ? (
                  <p className="py-10 text-center text-sm text-[#4E5663]">
                    No frames found matching &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  filteredProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setIsSearchOpen(false);
                        setActiveProduct(product);
                      }}
                      className="w-full flex items-center gap-4 py-3 px-2 rounded-xl hover:bg-[#F3EFEB] transition-colors text-left cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-12 object-contain rounded-lg bg-[#F3EFEB] p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#101C32] truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#4E5663]">
                          {product.category} · {product.frameStyle}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-[#101C32]">
                        {product.priceFormatted}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Details Modal */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#101C32]/35 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#FAF7F4] rounded-3xl shadow-2xl border border-[#101C32]/10 overflow-hidden grid grid-cols-1 md:grid-cols-2"
            >
              <div className="bg-[#F3EFEB] p-8 flex items-center justify-center relative">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  className="w-full max-w-xs h-52 object-contain"
                />
                <span className="absolute top-5 left-5 text-[11px] uppercase tracking-widest text-[#4E5663] font-medium">
                  {activeProduct.category}
                </span>
              </div>

              <div className="p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-[#101C32]">
                        {activeProduct.name}
                      </h3>
                      <p className="text-sm text-[#4E5663] mt-0.5">
                        {activeProduct.frameStyle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveProduct(null)}
                      aria-label="Close details"
                      className="p-1.5 rounded-full hover:bg-[#101C32]/6 text-[#4E5663] cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-xl font-semibold text-[#101C32] mt-4">
                    {activeProduct.priceFormatted}
                  </p>
                  <p className="text-sm text-[#4E5663] leading-relaxed mt-3">
                    {activeProduct.description}
                  </p>

                  <div className="mt-5 space-y-2 text-xs text-[#4E5663] border-t border-[#101C32]/10 pt-4">
                    <div className="flex justify-between">
                      <span>Material</span>
                      <span className="text-[#101C32] font-medium">{activeProduct.material}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dimensions</span>
                      <span className="text-[#101C32] font-medium">{activeProduct.dimensions}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Finish</span>
                      <span className="inline-flex items-center gap-1.5 text-[#101C32] font-medium">
                        <span
                          className="w-3 h-3 rounded-full border border-[#101C32]/20"
                          style={{ backgroundColor: activeProduct.colorHex }}
                        />
                        {activeProduct.colorName}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#4E5663] mb-2">
                      Select Lens Configuration
                    </label>
                    <div className="space-y-1.5">
                      {LENS_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedLens(opt)}
                          className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            selectedLens === opt
                              ? "border-[#101C32] bg-[#101C32]/5 text-[#101C32]"
                              : "border-[#101C32]/12 text-[#4E5663] hover:border-[#101C32]/30"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToBag(activeProduct, selectedLens);
                    setActiveProduct(null);
                  }}
                  className="mt-6 w-full py-3.5 px-6 rounded-full bg-[#101C32] text-[#FAF7F4] text-sm font-medium hover:bg-[#192A48] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Add to Bag
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shopping Bag Drawer */}
      <AnimatePresence>
        {isBagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#101C32]/30 backdrop-blur-sm flex justify-end"
            onClick={() => setIsBagOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FAF7F4] h-full shadow-2xl border-l border-[#101C32]/10 flex flex-col"
            >
              <div className="px-6 py-5 border-b border-[#101C32]/10 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#101C32]">
                  Your Optical Bag
                </h2>
                <button
                  type="button"
                  onClick={() => setIsBagOpen(false)}
                  aria-label="Close shopping bag"
                  className="p-1.5 rounded-full hover:bg-[#101C32]/6 text-[#4E5663] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {checkoutDone ? (
                  <div className="h-full flex flex-col items-center justify-center text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-[#101C32] text-[#FAF7F4] flex items-center justify-center mb-4">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#101C32]">
                      Reservation Confirmed
                    </h3>
                    <p className="text-sm text-[#4E5663] mt-2 leading-relaxed">
                      Our opticians will prepare your frames for fitting or
                      prescription verification.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCheckoutDone(false);
                        setIsBagOpen(false);
                      }}
                      className="mt-6 px-6 py-2.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-sm font-medium cursor-pointer"
                    >
                      Continue Browsing
                    </button>
                  </div>
                ) : bag.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-[#4E5663]">
                    <p className="text-base font-medium text-[#101C32]">
                      Your bag is currently empty
                    </p>
                    <p className="text-sm mt-1">
                      Explore our curated frames to find your fit.
                    </p>
                  </div>
                ) : (
                  bag.map((item) => (
                    <div
                      key={`${item.product.id}-${item.lensOption}`}
                      className="flex gap-4 p-4 rounded-2xl bg-[#F3EFEB] border border-[#101C32]/6"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-16 object-contain rounded-xl bg-[#FAF7F4] p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-[#101C32] truncate">
                            {item.product.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromBag(item.product.id, item.lensOption)
                            }
                            aria-label="Remove item"
                            className="text-[#4E5663] hover:text-[#101C32] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#4E5663] mt-0.5">
                          {item.lensOption}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center gap-2 bg-[#FAF7F4] rounded-full px-2.5 py-1 border border-[#101C32]/10">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, item.lensOption, -1)
                              }
                              aria-label="Decrease quantity"
                              className="text-[#101C32] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-medium w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.id, item.lensOption, 1)
                              }
                              aria-label="Increase quantity"
                              className="text-[#101C32] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#101C32]">
                            ${item.product.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {bag.length > 0 && !checkoutDone && (
                <div className="p-6 border-t border-[#101C32]/10 bg-[#FAF7F4]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-[#4E5663]">Subtotal</span>
                    <span className="text-lg font-semibold text-[#101C32]">
                      ${subtotal}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      clearBag();
                      setCheckoutDone(true);
                    }}
                    className="w-full py-3.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-sm font-medium hover:bg-[#192A48] transition-colors cursor-pointer"
                  >
                    Reserve &amp; Checkout
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
