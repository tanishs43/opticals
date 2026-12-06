"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  ImagePlus,
  LayoutDashboard,
  Phone,
  RefreshCw,
  Trash2,
  Upload,
  XCircle,
} from "lucide-react";

interface BookingRecord {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  createdAt: string;
}

interface GalleryItem {
  id: string;
  title: string;
  category: "Showroom" | "Frames" | "Lookbook" | "Eye Care";
  imageUrl: string;
  createdAt: string;
}

type AdminTab = "bookings" | "gallery" | "overview";

export default function MobileAdminPage() {
  const [tab, setTab] = useState<AdminTab>("bookings");
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [bookingFilter, setBookingFilter] = useState<"All" | BookingRecord["status"]>("All");
  const [refreshing, setRefreshing] = useState(false);

  // Upload state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState<GalleryItem["category"]>("Lookbook");
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  const fetchData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [bRes, gRes] = await Promise.all([
        fetch("/api/bookings", { cache: "no-store" }),
        fetch("/api/gallery", { cache: "no-store" }),
      ]);
      if (bRes.ok) {
        const bData = await bRes.json();
        setBookings(bData.bookings ?? []);
      }
      if (gRes.ok) {
        const gData = await gRes.json();
        setGallery(gData.items ?? []);
      }
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 6000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const pendingCount = useMemo(
    () => bookings.filter((b) => b.status === "Pending").length,
    [bookings]
  );

  const confirmedCount = useMemo(
    () => bookings.filter((b) => b.status === "Confirmed").length,
    [bookings]
  );

  const filteredBookings = useMemo(() => {
    if (bookingFilter === "All") return bookings;
    return bookings.filter((b) => b.status === bookingFilter);
  }, [bookings, bookingFilter]);

  async function updateBookingStatus(id: string, status: BookingRecord["status"]) {
    const res = await fetch("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setBookings(data.bookings ?? []);
    }
  }

  async function deleteBooking(id: string) {
    const res = await fetch(`/api/bookings?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const data = await res.json();
      setBookings(data.bookings ?? []);
    }
  }

  function handleFilePick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
    setUploadMessage("");
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      if (!uploadTitle) {
        setUploadTitle(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "));
      }
    } else {
      setPreviewUrl(null);
    }
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedFile) return;
    setUploading(true);
    setUploadMessage("");
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("title", uploadTitle || "Vistara Curated");
      formData.append("category", uploadCategory);

      const res = await fetch("/api/gallery", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Upload failed");
      }
      const data = await res.json();
      setGallery(data.items ?? []);
      setSelectedFile(null);
      setPreviewUrl(null);
      setUploadTitle("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      setUploadMessage("Uploaded! Live on website gallery.");
    } catch (err) {
      setUploadMessage(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleDeleteGallery(id: string) {
    const res = await fetch(`/api/gallery?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const data = await res.json();
      setGallery(data.items ?? []);
    }
  }

  return (
    <div className="min-h-screen bg-[#EDE7DF] flex items-center justify-center sm:py-6 sm:px-4">
      {/* Mobile App Frame */}
      <div className="w-full sm:max-w-[430px] min-h-screen sm:min-h-[820px] sm:max-h-[880px] bg-[#FAF7F4] text-[#101C32] sm:rounded-[2.5rem] sm:border sm:border-[#101C32]/12 sm:shadow-[0_28px_70px_rgba(16,28,50,0.18)] flex flex-col overflow-hidden relative">
        {/* Top Mobile Header */}
        <header className="sticky top-0 z-20 bg-[#FAF7F4]/95 backdrop-blur-md border-b border-[#101C32]/10 px-5 pt-5 pb-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-[#101C32]">
                Vistara
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#101C32] text-[#FAF7F4] font-medium">
                Admin
              </span>
            </div>
            <p className="text-[11px] text-[#4E5663] mt-0.5">
              Mobile Store &amp; Booking Console
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchData}
              aria-label="Refresh data"
              className="p-2 rounded-full bg-[#F3EFEB] text-[#101C32] hover:bg-[#101C32]/8 transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
              />
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F3EFEB] border border-[#101C32]/10 text-xs font-medium text-[#101C32] hover:bg-[#101C32] hover:text-[#FAF7F4] transition-colors"
            >
              <span>Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </header>

        {/* Scrollable Mobile Body */}
        <main className="flex-1 overflow-y-auto px-4 py-5 pb-24 space-y-5">
          {/* TAB 1: BOOKINGS INBOX */}
          {tab === "bookings" && (
            <>
              <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold text-[#101C32]">
                  Incoming Bookings
                </h1>
                {pendingCount > 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-[#101C32] text-[#FAF7F4] text-[11px] font-semibold">
                    {pendingCount} New
                  </span>
                )}
              </div>

              {/* Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {(["All", "Pending", "Confirmed", "Completed"] as const).map(
                  (status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setBookingFilter(status)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        bookingFilter === status
                          ? "bg-[#101C32] text-[#FAF7F4]"
                          : "bg-[#F3EFEB] text-[#4E5663] border border-[#101C32]/8"
                      }`}
                    >
                      {status}
                    </button>
                  )
                )}
              </div>

              {/* Booking Cards */}
              <div className="space-y-3.5">
                {filteredBookings.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-[#F3EFEB] text-center text-sm text-[#4E5663]">
                    No bookings in this view.
                  </div>
                ) : (
                  filteredBookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 rounded-2xl bg-[#F3EFEB] border border-[#101C32]/8 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h2 className="text-sm font-semibold text-[#101C32]">
                              {b.customerName}
                            </h2>
                            <span className="text-[10px] font-mono text-[#4E5663]">
                              {b.id}
                            </span>
                          </div>
                          <p className="text-xs text-[#4E5663] mt-0.5">
                            {b.service}
                          </p>
                        </div>

                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                            b.status === "Pending"
                              ? "bg-[#101C32] text-[#FAF7F4]"
                              : b.status === "Confirmed"
                              ? "bg-emerald-900/12 text-emerald-900"
                              : b.status === "Completed"
                              ? "bg-[#101C32]/10 text-[#101C32]"
                              : "bg-red-900/10 text-red-800"
                          }`}
                        >
                          {b.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs text-[#4E5663] bg-[#FAF7F4] p-2.5 rounded-xl border border-[#101C32]/6">
                        <div className="flex items-center gap-1.5 truncate">
                          <Phone className="w-3.5 h-3.5 text-[#101C32] shrink-0" />
                          <span className="truncate">{b.phone}</span>
                        </div>
                        <div className="flex items-center gap-1.5 truncate">
                          <Clock className="w-3.5 h-3.5 text-[#101C32] shrink-0" />
                          <span className="truncate">
                            {b.preferredDate || "Flexible"} ·{" "}
                            {b.preferredTime || "Anytime"}
                          </span>
                        </div>
                      </div>

                      {b.notes && (
                        <p className="text-xs text-[#4E5663] italic">
                          &ldquo;{b.notes}&rdquo;
                        </p>
                      )}

                      {/* Quick Mobile Action Buttons */}
                      <div className="flex items-center gap-2 pt-1">
                        {b.status === "Pending" && (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, "Confirmed")}
                            className="flex-1 py-2 rounded-xl bg-[#101C32] text-[#FAF7F4] text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Confirm</span>
                          </button>
                        )}
                        {b.status === "Confirmed" && (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, "Completed")}
                            className="flex-1 py-2 rounded-xl bg-[#101C32] text-[#FAF7F4] text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Mark Done</span>
                          </button>
                        )}
                        {b.status !== "Cancelled" && b.status !== "Completed" && (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, "Cancelled")}
                            className="px-3 py-2 rounded-xl bg-[#FAF7F4] border border-[#101C32]/12 text-xs font-medium text-[#4E5663] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Cancel</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteBooking(b.id)}
                          aria-label="Delete booking"
                          className="p-2 rounded-xl bg-[#FAF7F4] border border-[#101C32]/12 text-[#4E5663] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* TAB 2: UPLOAD IMAGES TO WEBSITE GALLERY */}
          {tab === "gallery" && (
            <>
              <div>
                <h1 className="text-lg font-semibold text-[#101C32]">
                  Upload to Website Gallery
                </h1>
                <p className="text-xs text-[#4E5663] mt-0.5">
                  Photos uploaded here appear immediately on the live website.
                </p>
              </div>

              <form
                onSubmit={handleUpload}
                className="p-4 rounded-2xl bg-[#F3EFEB] border border-[#101C32]/8 space-y-3.5"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFilePick}
                  className="hidden"
                  id="admin-gallery-upload"
                />
                <label
                  htmlFor="admin-gallery-upload"
                  className="block rounded-2xl border-2 border-dashed border-[#101C32]/20 bg-[#FAF7F4] p-5 text-center cursor-pointer hover:border-[#101C32]/45 transition-colors"
                >
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full h-40 object-contain rounded-xl mx-auto"
                    />
                  ) : (
                    <div className="py-3 flex flex-col items-center">
                      <div className="w-11 h-11 rounded-full bg-[#F3EFEB] flex items-center justify-center text-[#101C32] mb-2">
                        <Upload className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-semibold text-[#101C32]">
                        Tap to select photo
                      </p>
                      <p className="text-[11px] text-[#4E5663] mt-0.5">
                        JPG, PNG, WebP or SVG
                      </p>
                    </div>
                  )}
                </label>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#4E5663] font-medium mb-1">
                    Caption / Title
                  </label>
                  <input
                    type="text"
                    required
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder="e.g., Sunset Acetate Lookbook"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#101C32]/12 text-sm text-[#101C32] focus:outline-none focus:border-[#101C32]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#4E5663] font-medium mb-1">
                    Category
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["Showroom", "Frames", "Lookbook", "Eye Care"] as const).map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setUploadCategory(cat)}
                          className={`py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            uploadCategory === cat
                              ? "bg-[#101C32] text-[#FAF7F4] border-[#101C32]"
                              : "bg-[#FAF7F4] text-[#4E5663] border-[#101C32]/10"
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {uploadMessage && (
                  <p className="text-xs font-medium text-[#101C32]">
                    {uploadMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!selectedFile || uploading}
                  className="w-full py-3 rounded-full bg-[#101C32] text-[#FAF7F4] text-xs font-semibold disabled:opacity-50 cursor-pointer"
                >
                  {uploading ? "Uploading..." : "Publish to Website Gallery"}
                </button>
              </form>

              {/* Current Gallery Grid */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-[#101C32]">
                    Live Gallery ({gallery.length})
                  </h2>
                  <Link
                    href="/#gallery"
                    className="text-xs font-medium text-[#101C32] underline underline-offset-4"
                  >
                    View on Site
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {gallery.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#F3EFEB] border border-[#101C32]/8 overflow-hidden relative group"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-24 object-cover bg-[#EFEAE2]"
                      />
                      <button
                        type="button"
                        onClick={() => handleDeleteGallery(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#FAF7F4]/90 text-[#101C32] flex items-center justify-center shadow cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <div className="p-2.5">
                        <p className="text-[10px] uppercase tracking-wider text-[#4E5663]">
                          {item.category}
                        </p>
                        <p className="text-xs font-semibold text-[#101C32] truncate">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB 3: OVERVIEW */}
          {tab === "overview" && (
            <>
              <h1 className="text-lg font-semibold text-[#101C32]">
                Showroom Snapshot
              </h1>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-[#F3EFEB] border border-[#101C32]/8">
                  <p className="text-xs text-[#4E5663]">Pending Requests</p>
                  <p className="text-2xl font-bold text-[#101C32] mt-1">
                    {pendingCount}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F3EFEB] border border-[#101C32]/8">
                  <p className="text-xs text-[#4E5663]">Confirmed Visits</p>
                  <p className="text-2xl font-bold text-[#101C32] mt-1">
                    {confirmedCount}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F3EFEB] border border-[#101C32]/8">
                  <p className="text-xs text-[#4E5663]">Total Bookings</p>
                  <p className="text-2xl font-bold text-[#101C32] mt-1">
                    {bookings.length}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F3EFEB] border border-[#101C32]/8">
                  <p className="text-xs text-[#4E5663]">Gallery Photos</p>
                  <p className="text-2xl font-bold text-[#101C32] mt-1">
                    {gallery.length}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#101C32] text-[#FAF7F4] space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#FAF7F4]/70">
                  Live Sync Active
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  New eye exam bookings from the website automatically appear in
                  your Bookings tab, and uploaded images publish straight to the
                  website Gallery.
                </p>
              </div>
            </>
          )}
        </main>

        {/* Bottom Mobile Tab Bar */}
        <nav
          aria-label="Admin navigation"
          className="sticky bottom-0 z-20 bg-[#FAF7F4]/95 backdrop-blur-md border-t border-[#101C32]/10 px-4 py-2.5 grid grid-cols-3 gap-2"
        >
          <button
            type="button"
            onClick={() => setTab("bookings")}
            className={`relative flex flex-col items-center gap-1 py-1.5 rounded-2xl text-[11px] font-medium transition-colors cursor-pointer ${
              tab === "bookings"
                ? "bg-[#101C32] text-[#FAF7F4]"
                : "text-[#4E5663] hover:text-[#101C32]"
            }`}
          >
            <CalendarClock className="w-4 h-4" />
            <span>Bookings</span>
            {pendingCount > 0 && (
              <span className="absolute top-1 right-4 min-w-[16px] h-[16px] px-1 rounded-full bg-[#D97706] text-white text-[9px] font-bold flex items-center justify-center">
                {pendingCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setTab("gallery")}
            className={`flex flex-col items-center gap-1 py-1.5 rounded-2xl text-[11px] font-medium transition-colors cursor-pointer ${
              tab === "gallery"
                ? "bg-[#101C32] text-[#FAF7F4]"
                : "text-[#4E5663] hover:text-[#101C32]"
            }`}
          >
            <ImagePlus className="w-4 h-4" />
            <span>Upload</span>
          </button>

          <button
            type="button"
            onClick={() => setTab("overview")}
            className={`flex flex-col items-center gap-1 py-1.5 rounded-2xl text-[11px] font-medium transition-colors cursor-pointer ${
              tab === "overview"
                ? "bg-[#101C32] text-[#FAF7F4]"
                : "text-[#4E5663] hover:text-[#101C32]"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
