import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export interface BookingRecord {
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

const DATA_DIR = path.join(process.cwd(), "data");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");

const SEED_BOOKINGS: BookingRecord[] = [
  {
    id: "BK-1042",
    customerName: "Ananya Sharma",
    phone: "+1 (555) 392-1840",
    email: "ananya.s@example.com",
    service: "Comprehensive Eye Exam",
    preferredDate: "2026-12-07",
    preferredTime: "11:30 AM",
    notes: "Interested in progressive blue-light lenses.",
    status: "Pending",
    createdAt: "2026-12-05T13:10:00.000Z",
  },
  {
    id: "BK-1041",
    customerName: "Rohan Mehta",
    phone: "+1 (555) 814-2291",
    email: "rohan.m@example.com",
    service: "Bespoke Frame Styling",
    preferredDate: "2026-12-06",
    preferredTime: "04:00 PM",
    notes: "Looking at Aarav Wayfarer & Kabir Horizon.",
    status: "Confirmed",
    createdAt: "2026-12-05T10:45:00.000Z",
  },
];

async function readBookings(): Promise<BookingRecord[]> {
  try {
    const raw = await fs.readFile(BOOKINGS_FILE, "utf-8");
    return JSON.parse(raw) as BookingRecord[];
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(BOOKINGS_FILE, JSON.stringify(SEED_BOOKINGS, null, 2));
    return SEED_BOOKINGS;
  }
}

async function writeBookings(items: BookingRecord[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(BOOKINGS_FILE, JSON.stringify(items, null, 2));
}

export async function GET() {
  const bookings = await readBookings();
  return NextResponse.json({ bookings });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const customerName = String(body.customerName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    if (!customerName || !phone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const bookings = await readBookings();
    const newBooking: BookingRecord = {
      id: `BK-${Math.floor(1050 + Math.random() * 8900)}`,
      customerName,
      phone,
      email: String(body.email ?? "").trim(),
      service: String(body.service ?? "Comprehensive Eye Exam"),
      preferredDate: String(body.preferredDate ?? ""),
      preferredTime: String(body.preferredTime ?? ""),
      notes: String(body.notes ?? "").trim(),
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    const updated = [newBooking, ...bookings];
    await writeBookings(updated);
    return NextResponse.json({ booking: newBooking }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const id = String(body.id ?? "");
    const status = body.status as BookingRecord["status"];
    if (!id || !["Pending", "Confirmed", "Completed", "Cancelled"].includes(status)) {
      return NextResponse.json({ error: "Invalid booking update." }, { status: 400 });
    }

    const bookings = await readBookings();
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    await writeBookings(updated);
    return NextResponse.json({ bookings: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update booking." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing booking id." }, { status: 400 });
  }
  const bookings = await readBookings();
  const updated = bookings.filter((b) => b.id !== id);
  await writeBookings(updated);
  return NextResponse.json({ bookings: updated });
}
