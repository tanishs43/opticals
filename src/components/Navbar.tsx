"use client";

import React, { useEffect, useState } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_LINKS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("Home");
  const shouldReduceMotion = useReducedMotion();
  const { totalItems, setIsBagOpen, setIsSearchOpen } = useStore();

  useEffect(() => {
    const updateOnScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      // Scroll-spy: pick the last section whose top has passed 35% of viewport height
      const triggerY = y + window.innerHeight * 0.35;
      let current: string = NAV_LINKS[0].label;

      for (const link of NAV_LINKS) {
        const id = link.href.replace("#", "");
        let el = document.getElementById(id);
        if (el && el.offsetParent === null && id === "lens-technology") {
          el = document.getElementById("lens-technology-mobile");
        }
        if (!el || el.offsetParent === null) continue;
        const elTop = el.getBoundingClientRect().top + window.scrollY;
        if (triggerY >= elTop) {
          current = link.label;
        }
      }

      // If near very bottom of page, highlight Contact
      if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 40
      ) {
        current = "Contact";
      }

      setActiveNav(current);
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateOnScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)] pointer-events-none">
      <div
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-auto ${
          scrolled
            ? "pt-3 max-w-5xl px-4 sm:px-6"
            : "pt-2 sm:pt-0 max-w-7xl px-5 sm:px-8 lg:px-12"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "rounded-full bg-[#FAF7F4]/86 backdrop-blur-xl border border-[#101C32]/10 shadow-[0_12px_36px_rgba(16,28,50,0.08)] px-5 sm:px-7 py-2.5"
              : "rounded-none bg-transparent border border-transparent py-5"
          }`}
        >
          {/* Left: Brand Wordmark */}
          <a
            href="#home"
            onClick={() => setActiveNav("Home")}
            className="text-base sm:text-lg tracking-tight text-[#101C32] outline-none focus:outline-none focus-visible:outline-none shrink-0"
          >
            <span className="font-bold">Vistara</span>{" "}
            <span className="font-normal text-[#101C32]/85">Opticals</span>
          </a>

          {/* Center: Desktop Links with Scroll-Spy Sliding Pill */}
          <ul className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <li key={item.label} className="relative">
                  <a
                    href={item.href}
                    onClick={() => setActiveNav(item.label)}
                    className={`relative z-10 block px-3.5 py-1.5 text-xs lg:text-sm rounded-full transition-colors duration-200 ${
                      isActive
                        ? "text-[#FAF7F4] font-medium"
                        : "text-[#4E5663] hover:text-[#101C32]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="vistara-nav-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-[#101C32] -z-10 shadow-sm"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Search, Shopping Bag, Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search eyewear"
              className="p-2 rounded-full text-[#101C32] hover:bg-[#101C32]/6 transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Shopping bag with ${totalItems} items`}
              className="relative p-2 rounded-full text-[#101C32] hover:bg-[#101C32]/6 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#101C32] text-[#FAF7F4] text-[10px] font-semibold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-full text-[#101C32] hover:bg-[#101C32]/6 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="md:hidden mt-2 rounded-3xl overflow-hidden bg-[#FAF7F4]/96 backdrop-blur-xl border border-[#101C32]/10 shadow-xl"
            >
              <ul className="px-5 py-4 flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive = activeNav === item.label;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveNav(item.label);
                          setMobileOpen(false);
                        }}
                        className={`block px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-[#101C32] text-[#FAF7F4]"
                            : "text-[#101C32]/85 hover:bg-[#F3EFEB]"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
