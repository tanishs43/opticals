"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { MapPin, Clock, Phone, ArrowRight, Check, X } from "lucide-react";
import { ASSETS } from "@/config/assets";

export function Showroom() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState(false);
  const [error, setError] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Comprehensive Eye Exam");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("11:30 AM");
  const [notes, setNotes] = useState("");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  // Smooth zoom-in effect on the shop photograph as user scrolls to the end section
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 1.18]
  );
  const cardY = useTransform(
    scrollYProgress,
    [0, 0.7, 1],
    shouldReduceMotion ? [0, 0, 0] : [36, 0, 0]
  );
  const cardOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.55, 1],
    shouldReduceMotion ? [1, 1, 1] : [0.4, 1, 1]
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          email,
          service,
          preferredDate,
          preferredTime,
          notes,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Could not submit booking.");
      }
      setBooked(true);
      setCustomerName("");
      setPhone("");
      setEmail("");
      setNotes("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      ref={sectionRef}
      id="showroom"
      className="relative z-20 lg:h-[130vh] bg-[#FAF7F4]"
    >
      {/* Sticky Full-Viewport Shop Showcase on Desktop, Clean Stacked Card on Mobile */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden flex flex-col lg:flex-row lg:items-center py-12 sm:py-16 lg:py-0 px-5 sm:px-8 lg:px-12 gap-6 lg:gap-0">
        {/* Mobile Store Photo Card (visible cleanly above text on phones) */}
        <div className="lg:hidden w-full max-w-xl mx-auto rounded-3xl overflow-hidden aspect-[16/10] border border-[#101C32]/10 shadow-md">
          <img
            src={ASSETS.showroom.main}
            alt="Vistara Opticals Flagship Store Interior"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Desktop Zooming Store Photograph */}
        <motion.div
          style={{ scale: imageScale }}
          className="hidden lg:block absolute inset-0 z-0 pointer-events-none will-change-transform"
        >
          <img
            src={ASSETS.showroom.main}
            alt="Vistara Opticals Flagship Store Interior"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F4]/92 via-[#FAF7F4]/55 to-transparent" />
        </motion.div>

        {/* Visit Our Shop Editorial Card */}
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            style={{ y: cardY, opacity: cardOpacity }}
            className="w-full max-w-lg mx-auto lg:mx-0 rounded-3xl bg-[#FAF7F4]/95 lg:bg-[#FAF7F4]/92 backdrop-blur-md border border-[#101C32]/10 p-6 sm:p-10 shadow-[0_16px_44px_rgba(16,28,50,0.1)] max-lg:!transform-none max-lg:!opacity-100"
          >
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#4E5663] font-medium">
              <span>Visit Our Shop</span>
              <span className="w-10 h-[1px] bg-[#101C32]/25" />
            </div>

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-[-0.02em] text-[#101C32]">
              <span className="font-serif font-semibold">Experience</span>{" "}
              <span className="font-serif italic font-normal text-[#34622B]">
                Vistara
              </span>{" "}
              <span className="font-serif font-semibold">In Person.</span>
            </h2>

            <p className="mt-3.5 text-sm sm:text-base text-[#4E5663] leading-relaxed">
              Step into our sunlit optical boutique for digital eye testing,
              curated frame styling, and custom prescription fittings tailored
              to you.
            </p>

            <div className="mt-6 pt-5 border-t border-[#101C32]/10 space-y-2.5 text-xs sm:text-sm text-[#4E5663]">
              <div className="flex items-center gap-2.5 text-[#101C32] font-medium">
                <MapPin className="w-4 h-4 shrink-0 text-[#34622B]" />
                <span>420 Heritage Arcade, Design District, Suite 12</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 shrink-0 text-[#101C32]" />
                <span>Mon – Sat · 10:00 AM – 8:00 PM</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#101C32]" />
                <span>+1 (555) 234-8910</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setBooked(false);
                  setError("");
                  setModalOpen(true);
                }}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-xs sm:text-sm font-medium hover:bg-[#192A48] transition-colors cursor-pointer"
              >
                <span>Book Eye Exam</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href="#footer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#F3EFEB] border border-[#101C32]/12 text-xs sm:text-sm font-medium text-[#101C32] hover:bg-[#101C32]/6 transition-colors"
              >
                Store Details
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Book Eye Exam Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#101C32]/35 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#FAF7F4] rounded-3xl border border-[#101C32]/10 shadow-2xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#4E5663]">
                    Showroom Appointment
                  </p>
                  <h3 className="text-2xl font-semibold text-[#101C32] mt-1">
                    Book an Eye Exam
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close booking modal"
                  className="p-1.5 rounded-full hover:bg-[#101C32]/6 text-[#4E5663] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {booked ? (
                <div className="py-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#101C32] text-[#FAF7F4] flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-semibold text-[#101C32]">
                    Appointment Requested
                  </h4>
                  <p className="text-sm text-[#4E5663] mt-2">
                    Your booking has been sent to our Vistara Opticals team.
                    We will confirm your slot shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="mt-6 px-6 py-2.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-sm font-medium cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#4E5663] mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Aarav Patel"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3EFEB] border border-[#101C32]/12 text-sm text-[#101C32] focus:outline-none focus:border-[#101C32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#4E5663] mb-1">
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 234-5678"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3EFEB] border border-[#101C32]/12 text-sm text-[#101C32] focus:outline-none focus:border-[#101C32]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#4E5663] mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3EFEB] border border-[#101C32]/12 text-sm text-[#101C32] focus:outline-none focus:border-[#101C32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#4E5663] mb-1">
                        Service
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3EFEB] border border-[#101C32]/12 text-sm text-[#101C32] focus:outline-none focus:border-[#101C32]"
                      >
                        <option>Comprehensive Eye Exam</option>
                        <option>Bespoke Frame Styling</option>
                        <option>Prescription Lens Consultation</option>
                        <option>Blue-Light &amp; Digital Strain Check</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#4E5663] mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3EFEB] border border-[#101C32]/12 text-sm text-[#101C32] focus:outline-none focus:border-[#101C32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#4E5663] mb-1">
                        Preferred Time
                      </label>
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3EFEB] border border-[#101C32]/12 text-sm text-[#101C32] focus:outline-none focus:border-[#101C32]"
                      >
                        <option>10:30 AM</option>
                        <option>11:30 AM</option>
                        <option>02:00 PM</option>
                        <option>04:00 PM</option>
                        <option>06:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4E5663] mb-1">
                      Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Current prescription, frame preferences..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3EFEB] border border-[#101C32]/12 text-sm text-[#101C32] focus:outline-none focus:border-[#101C32]"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-red-700 font-medium">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-full bg-[#101C32] text-[#FAF7F4] text-sm font-medium hover:bg-[#192A48] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? "Sending Request..." : "Confirm Appointment Request"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
